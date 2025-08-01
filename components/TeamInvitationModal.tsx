import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import { X, Plus, Trash2, Mail, Copy } from 'lucide-react';

interface TeamInvitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  onInvitationsSent: (invitations: TeamInvitation[]) => void;
}

interface TeamInvitation {
  id: string;
  email: string;
  role: 'admin' | 'member';
  status: 'pending' | 'sent' | 'accepted';
}

export function TeamInvitationModal({ 
  isOpen, 
  onClose, 
  projectName, 
  onInvitationsSent 
}: TeamInvitationModalProps) {
  const [invitations, setInvitations] = useState<TeamInvitation[]>([
    { id: '1', email: '', role: 'member', status: 'pending' }
  ]);
  const [isInviting, setIsInviting] = useState(false);
  const [inviteLink] = useState(`https://flashboard.com/invite/${projectName.toLowerCase().replace(/\s+/g, '-')}`);

  const addInvitation = () => {
    const newInvitation: TeamInvitation = {
      id: Date.now().toString(),
      email: '',
      role: 'member',
      status: 'pending'
    };
    setInvitations([...invitations, newInvitation]);
  };

  const removeInvitation = (id: string) => {
    setInvitations(invitations.filter(inv => inv.id !== id));
  };

  const updateInvitation = (id: string, field: keyof TeamInvitation, value: string) => {
    setInvitations(invitations.map(inv => 
      inv.id === id ? { ...inv, [field]: value } : inv
    ));
  };

  const handleSendInvitations = async () => {
    const validInvitations = invitations.filter(inv => 
      inv.email.trim() && inv.email.includes('@')
    );

    if (validInvitations.length === 0) {
      toast.error('Please enter at least one valid email address');
      return;
    }

    setIsInviting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const sentInvitations = validInvitations.map(inv => ({
        ...inv,
        status: 'sent' as const
      }));

      onInvitationsSent(sentInvitations);
      toast.success(`Invitations sent to ${validInvitations.length} team member(s)`);
      onClose();
      
    } catch (error) {
      toast.error('Failed to send invitations. Please try again.');
    } finally {
      setIsInviting(false);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  const copyInviteLink = () => {
    navigator.clipboard.writeText(inviteLink);
    toast.success('Invite link copied to clipboard');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div>
            <DialogTitle>Add your team members</DialogTitle>
            <DialogDescription>
              Invite team members to collaborate on your advertising project
            </DialogDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Project Context */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Invite team members to collaborate on <span className="font-medium">{projectName}</span>
            </p>
          </div>

          {/* Invitation List */}
          <div className="space-y-4">
            <Label>Team Members</Label>
            
            {invitations.map((invitation, index) => (
              <div key={invitation.id} className="flex items-center space-x-3">
                <div className="flex-1">
                  <Input
                    placeholder="Enter email address"
                    value={invitation.email}
                    onChange={(e) => updateInvitation(invitation.id, 'email', e.target.value)}
                    type="email"
                  />
                </div>
                
                <div className="w-32">
                  <Select 
                    value={invitation.role} 
                    onValueChange={(value) => updateInvitation(invitation.id, 'role', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="member">Member</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {invitations.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeInvitation(invitation.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                )}
              </div>
            ))}
            
            <Button
              variant="outline"
              onClick={addInvitation}
              className="w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add another member
            </Button>
          </div>

          {/* Invite Link */}
          <div className="space-y-2">
            <Label>Shareable Link</Label>
            <div className="flex items-center space-x-2">
              <Input
                value={inviteLink}
                readOnly
                className="flex-1"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={copyInviteLink}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Share this link with anyone you want to invite to the project
            </p>
          </div>

          {/* Role Explanations */}
          <div className="space-y-2">
            <Label>Role Permissions</Label>
            <div className="text-sm space-y-1">
              <div className="flex items-center space-x-2">
                <Badge variant="secondary">Admin</Badge>
                <span className="text-muted-foreground">Can manage project settings and invite members</span>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="outline">Member</Badge>
                <span className="text-muted-foreground">Can view and edit campaign content</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={handleSkip}
              className="flex-1"
            >
              Skip for now
            </Button>
            <Button
              onClick={handleSendInvitations}
              disabled={isInviting}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {isInviting ? (
                <>
                  <Mail className="w-4 h-4 mr-2" />
                  Sending...
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 mr-2" />
                  Send Invitations
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}