import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { IconSelectionModal } from './IconSelectionModal';
import { toast } from 'sonner@2.0.3';
import { X, Plus } from 'lucide-react';

export interface Project {
  id: string;
  name: string;
  icon: string;
  description: string;
  createdAt: Date;
  members: ProjectMember[];
}

export interface ProjectMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  avatar: string;
}

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProjectCreated: (project: Project) => void;
  onJoinProject?: () => void;
}

export function CreateProjectModal({ 
  isOpen, 
  onClose, 
  onProjectCreated, 
  onJoinProject 
}: CreateProjectModalProps) {
  const [projectName, setProjectName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('🚀');
  const [showIconSelection, setShowIconSelection] = useState(false);

  const handleCreateProject = () => {
    if (!projectName.trim()) {
      toast.error('Please enter a project name');
      return;
    }

    const newProject: Project = {
      id: Date.now().toString(),
      name: projectName.trim(),
      icon: selectedIcon,
      description: 'Campaign Project',
      createdAt: new Date(),
      members: [
        {
          id: 'current-user',
          name: 'Current User',
          email: 'user@example.com',
          role: 'owner',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
        }
      ]
    };

    onProjectCreated(newProject);
    toast.success('Project created successfully!');
    
    // Reset form
    setProjectName('');
    setSelectedIcon('🚀');
    onClose();
  };

  const handleJoinProject = () => {
    onClose();
    if (onJoinProject) {
      onJoinProject();
    }
  };

  const handleClose = () => {
    // Reset form when closing
    setProjectName('');
    setSelectedIcon('🚀');
    onClose();
  };

  const handleIconSelect = (icon: string) => {
    setSelectedIcon(icon);
    setShowIconSelection(false);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="max-w-md">
          <DialogHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col items-center w-full">
                <div className="relative mb-4">
                  <div 
                    className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center cursor-pointer hover:bg-blue-200 transition-colors"
                    onClick={() => setShowIconSelection(true)}
                  >
                    <span className="text-2xl">{selectedIcon}</span>
                  </div>
                  <Button
                    variant="link"
                    size="sm"
                    onClick={() => setShowIconSelection(true)}
                    className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-blue-600 p-0 h-auto"
                  >
                    Change Icon
                  </Button>
                </div>
                <div className="mt-2">
                  <DialogTitle className="text-center">Create a project</DialogTitle>
                  <DialogDescription className="text-center mt-1">
                    Start a new project for your advertising campaign
                  </DialogDescription>
                </div>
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
            <div>
              <Label htmlFor="project-name" className="text-sm">
                Project Name
              </Label>
              <Input
                id="project-name"
                placeholder="Add a name"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="mt-1"
              />
            </div>

            <p className="text-sm text-muted-foreground">
              After creating a project, you can invite others to join.
            </p>

            <Button 
              onClick={handleCreateProject}
              disabled={!projectName.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Create project
            </Button>

            <div className="text-center">
              <Button 
                variant="link" 
                className="text-blue-600 p-0"
                onClick={handleJoinProject}
              >
                <Plus className="w-3 h-3 mr-1" />
                Join a project
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <IconSelectionModal
        isOpen={showIconSelection}
        onClose={() => setShowIconSelection(false)}
        onIconSelect={handleIconSelect}
        selectedIcon={selectedIcon}
      />
    </>
  );
}