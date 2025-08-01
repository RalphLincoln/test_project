import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { X } from 'lucide-react';
import { Project } from './CreateProjectModal';

interface SwitchProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProject: Project;
  projects: Project[];
  onProjectChange: (project: Project) => void;
}

export function SwitchProjectModal({ 
  isOpen, 
  onClose, 
  currentProject,
  projects,
  onProjectChange 
}: SwitchProjectModalProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Mock shared projects
  const sharedProjects: Project[] = [
    {
      id: 'shared-1',
      name: 'Outgroup Campaign',
      icon: '👥',
      description: 'Shared Project',
      createdAt: new Date(),
      members: []
    },
    {
      id: 'shared-2',
      name: 'Pepsi Campaign',
      icon: '🥤',
      description: 'Shared Project',
      createdAt: new Date(),
      members: []
    },
    {
      id: 'shared-3',
      name: 'Paystack Campaign',
      icon: '💳',
      description: 'Shared Project',
      createdAt: new Date(),
      members: []
    },
    {
      id: 'shared-4',
      name: 'Indomie Campaign',
      icon: '🍜',
      description: 'Shared Project',
      createdAt: new Date(),
      members: []
    },
    {
      id: 'shared-5',
      name: 'Manifold Campaign',
      icon: '🌟',
      description: 'Shared Project',
      createdAt: new Date(),
      members: []
    },
    {
      id: 'shared-6',
      name: 'Sudbury Campaign',
      icon: '🏢',
      description: 'Shared Project',
      createdAt: new Date(),
      members: []
    }
  ];

  const handleProjectSelect = (project: Project) => {
    onProjectChange(project);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col items-center w-full">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <div className="w-6 h-6 bg-blue-600 rounded-sm flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-sm"></div>
                </div>
              </div>
              <DialogTitle className="text-center">Switch to another Project</DialogTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute right-4 top-4 h-auto p-1"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Your Projects */}
          <div>
            <h3 className="text-sm text-gray-500 mb-3">Your Projects</h3>
            <div className="space-y-2">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleProjectSelect(project)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg border transition-colors ${
                    currentProject.id === project.id
                      ? 'bg-blue-50 border-blue-200'
                      : 'hover:bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm">{project.icon}</span>
                  </div>
                  <span className="text-sm">{project.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Shared Projects */}
          <div>
            <h3 className="text-sm text-gray-500 mb-3">Shared Projects</h3>
            <div className="space-y-2">
              {sharedProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleProjectSelect(project)}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm">{project.icon}</span>
                  </div>
                  <span className="text-sm">{project.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}