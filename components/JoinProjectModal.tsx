import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';
import { X, Plus, Users, CheckCircle } from 'lucide-react';

interface JoinProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: () => void;
  onProjectJoined?: (project: AvailableProject) => void;
}

interface AvailableProject {
  id: string;
  name: string;
  icon: string;
  description: string;
  memberCount: number;
  isInvited: boolean;
  invitedBy?: string;
  isJoined?: boolean;
}

// Mock data for available projects - can be empty to show "no projects" state
const mockAvailableProjects: AvailableProject[] = [
  {
    id: '1',
    name: 'Dangrous Campaign',
    icon: '🍃',
    description: 'Food & Beverage Campaign',
    memberCount: 5,
    isInvited: true,
    invitedBy: 'John Doe',
    isJoined: false
  },
  {
    id: '2',
    name: 'Pepsi Campaign',
    icon: '🥤',
    description: 'Beverage Marketing Campaign',
    memberCount: 3,
    isInvited: true,
    invitedBy: 'Jane Smith',
    isJoined: false
  },
  {
    id: '3',
    name: 'Paystack Campaign',
    icon: '💳',
    description: 'Fintech Marketing Campaign',
    memberCount: 7,
    isInvited: true,
    invitedBy: 'Mike Johnson',
    isJoined: false
  },
  {
    id: '4',
    name: 'Indome Campaign',
    icon: '🍜',
    description: 'Food Marketing Campaign',
    memberCount: 4,
    isInvited: true,
    invitedBy: 'Sarah Wilson',
    isJoined: false
  }
];

export function JoinProjectModal({ 
  isOpen, 
  onClose, 
  onCreateProject,
  onProjectJoined
}: JoinProjectModalProps) {
  const [availableProjects, setAvailableProjects] = useState(mockAvailableProjects);
  const [joiningProject, setJoiningProject] = useState<string | null>(null);
  const [showEmptyState, setShowEmptyState] = useState(false);

  const handleJoinProject = async (projectId: string) => {
    setJoiningProject(projectId);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update the project to show as joined
      setAvailableProjects(prev => 
        prev.map(project => 
          project.id === projectId 
            ? { ...project, isJoined: true }
            : project
        )
      );
      
      const project = availableProjects.find(p => p.id === projectId);
      if (project && onProjectJoined) {
        onProjectJoined({ ...project, isJoined: true });
      }
      
      toast.success(`Successfully joined ${project?.name}!`);
      
    } catch (error) {
      toast.error('Failed to join project. Please try again.');
    } finally {
      setJoiningProject(null);
    }
  };

  const handleCreateNewProject = () => {
    onClose();
    onCreateProject();
  };

  const handleDone = () => {
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle>Join a project</DialogTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header */}
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-sm text-muted-foreground">
              Have access to a shared advertising campaign project
            </p>
          </div>

          {/* Demo Toggle - for testing purposes */}
          <div className="flex items-center justify-center space-x-2 py-2 border rounded-lg bg-gray-50">
            <span className="text-xs text-muted-foreground">Demo:</span>
            <Button
              variant={showEmptyState ? "outline" : "default"}
              size="sm"
              onClick={() => setShowEmptyState(false)}
              className="text-xs py-1 px-2 h-6"
            >
              With Projects
            </Button>
            <Button
              variant={showEmptyState ? "default" : "outline"}
              size="sm"
              onClick={() => setShowEmptyState(true)}
              className="text-xs py-1 px-2 h-6"
            >
              Empty State
            </Button>
          </div>

          {/* Project List */}
          {availableProjects.length > 0 && !showEmptyState ? (
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {availableProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
                      {project.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{project.name}</h4>
                      <p className="text-xs text-muted-foreground">{project.description}</p>
                      {project.invitedBy && (
                        <p className="text-xs text-blue-600">
                          Invited by {project.invitedBy}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {project.isJoined ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <>
                        <Badge variant="secondary" className="text-xs">
                          {project.memberCount} members
                        </Badge>
                        <Button
                          size="sm"
                          onClick={() => handleJoinProject(project.id)}
                          disabled={joiningProject === project.id}
                          className="text-xs bg-blue-600 hover:bg-blue-700"
                        >
                          {joiningProject === project.id ? 'Joining...' : 'Join'}
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* No Projects Message */
            <div className="text-center py-8">
              <p className="text-muted-foreground">No project has been shared with you yet</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              onClick={handleDone}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Done
            </Button>
            
            <Button 
              variant="ghost" 
              onClick={handleCreateNewProject}
              className="w-full text-blue-600 hover:text-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create a new project
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}