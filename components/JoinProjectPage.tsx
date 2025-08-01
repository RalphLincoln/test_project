import React, { useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Check, X, Plus } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface SharedProject {
  id: string;
  name: string;
  icon: string;
  description: string;
  ownerName: string;
  membersCount: number;
  isJoined?: boolean;
}

interface JoinProjectPageProps {
  onBack: () => void;
  onCreateProject: () => void;
  onProjectJoined: (project: SharedProject) => void;
}

export function JoinProjectPage({ onBack, onCreateProject, onProjectJoined }: JoinProjectPageProps) {
  const [joinedProjects, setJoinedProjects] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(true);
  
  // Mock shared projects data - start with empty to show empty state
  const [sharedProjects, setSharedProjects] = useState<SharedProject[]>([
    {
      id: '1',
      name: 'Outgroup Campaign',
      icon: '👥',
      description: 'Marketing campaign project',
      ownerName: 'Sarah Johnson',
      membersCount: 5
    },
    {
      id: '2',
      name: 'Pepsi Campaign',
      icon: '🥤',
      description: 'Beverage marketing initiative',
      ownerName: 'Michael Chen',
      membersCount: 3
    },
    {
      id: '3',
      name: 'Paystack Campaign',
      icon: '💳',
      description: 'Fintech promotion project',
      ownerName: 'Emma Davis',
      membersCount: 7
    },
    {
      id: '4',
      name: 'Indomie Campaign',
      icon: '🍜',
      description: 'Food product marketing',
      ownerName: 'David Wilson',
      membersCount: 4
    }
  ]);

  const handleJoinProject = (project: SharedProject) => {
    setJoinedProjects(prev => [...prev, project.id]);
    onProjectJoined(project);
    toast.success(`Successfully joined ${project.name}!`);
  };

  const handleDone = () => {
    setShowModal(false);
    onBack();
  };

  const handleCreateProject = () => {
    setShowModal(false);
    onCreateProject();
  };

  const handleClose = () => {
    setShowModal(false);
    onBack();
  };

  return (
    <Dialog open={showModal} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col items-center w-full">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
              <DialogTitle className="text-center">Join a project</DialogTitle>
              <p className="text-sm text-muted-foreground text-center mt-1">
                Have access to a shared advertising campaign project
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="absolute right-4 top-4 h-auto p-1"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {sharedProjects.length === 0 ? (
            /* Empty State */
            <div className="text-center py-8">
              <p className="text-sm text-muted-foreground">
                No project has been shared with you yet
              </p>
            </div>
          ) : (
            /* Projects List */
            <div className="space-y-3">
              {sharedProjects.map((project) => {
                const isJoined = joinedProjects.includes(project.id);
                
                return (
                  <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="text-sm">{project.icon}</span>
                      </div>
                      <span className="text-sm">{project.name}</span>
                    </div>
                    
                    {isJoined ? (
                      <div className="flex items-center space-x-1 text-green-600">
                        <Check className="w-4 h-4" />
                      </div>
                    ) : (
                      <Button 
                        onClick={() => handleJoinProject(project)}
                        size="sm"
                        variant="link"
                        className="text-blue-600 p-0 h-auto"
                      >
                        Join
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3 pt-4">
            <Button 
              onClick={handleDone}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Done
            </Button>
            
            <div className="text-center">
              <Button 
                variant="link" 
                onClick={handleCreateProject}
                className="text-blue-600 p-0"
              >
                <Plus className="w-3 h-3 mr-1" />
                Create a new project
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}