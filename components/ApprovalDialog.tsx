import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Creative } from './CreativesDashboard';

interface ApprovalDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (reason?: string) => void;
  action: 'approve' | 'reject';
  creative: Creative | null;
}

const rejectionReasons = [
  'Inappropriate content',
  'Misleading information',
  'Copyright violation',
  'Poor image quality',
  'Incorrect category',
  'Violates advertising standards',
  'Other'
];

export function ApprovalDialog({ open, onClose, onSubmit, action, creative }: ApprovalDialogProps) {
  const [selectedReason, setSelectedReason] = useState('');
  const [customReason, setCustomReason] = useState('');

  const handleSubmit = () => {
    if (action === 'approve') {
      onSubmit();
    } else {
      const reason = selectedReason === 'Other' ? customReason : selectedReason;
      onSubmit(reason);
    }
    setSelectedReason('');
    setCustomReason('');
  };

  const isValid = action === 'approve' || selectedReason !== '' && (selectedReason !== 'Other' || customReason.trim() !== '');

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {action === 'approve' ? 'Approve Creative' : 'Reject Creative'}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {creative && (
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm">
                <strong>Creative ID:</strong> {creative.id}
              </p>
              <p className="text-sm">
                <strong>Category:</strong> {creative.category}
              </p>
              <p className="text-sm">
                <strong>File:</strong> {creative.fileName}
              </p>
            </div>
          )}

          {action === 'approve' ? (
            <p>Are you sure you want to approve this creative? It will be marked as approved and can be used for advertising.</p>
          ) : (
            <div className="space-y-4">
              <Label>Select reason for rejection:</Label>
              <RadioGroup value={selectedReason} onValueChange={setSelectedReason}>
                {rejectionReasons.map((reason) => (
                  <div key={reason} className="flex items-center space-x-2">
                    <RadioGroupItem value={reason} id={reason} />
                    <Label htmlFor={reason} className="text-sm">
                      {reason}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              {selectedReason === 'Other' && (
                <div className="space-y-2">
                  <Label htmlFor="custom-reason">Specify reason:</Label>
                  <Textarea
                    id="custom-reason"
                    placeholder="Please provide a detailed reason for rejection..."
                    value={customReason}
                    onChange={(e) => setCustomReason(e.target.value)}
                    rows={3}
                  />
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={!isValid}
              variant={action === 'approve' ? 'default' : 'destructive'}
            >
              {action === 'approve' ? 'Approve' : 'Reject'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}