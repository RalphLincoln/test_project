import React, { useState } from 'react';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { CreateProjectModal, Project } from './CreateProjectModal';
import { SwitchProjectModal } from './SwitchProjectModal';
import { ChevronDown, Plus, Users, RefreshCw } from 'lucide-react';

interface ProjectDropdownProps {
  currentProject: Project;
  projects: Project[];
  onProjectChange: (project: Project) => void;
  onProjectCreated: (project: Project) => void;
  onJoinProjectPage: () => void;
}

export function ProjectDropdown({ 
  currentProject, 
  projects, 
  onProjectChange, 
  onProjectCreated,
  onJoinProjectPage 
}: ProjectDropdownProps) {
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [showSwitchProject, setShowSwitchProject] = useState(false);

  return (
    <>
      <div className="p-4 border-b border-border">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-3 h-auto">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-lg">{currentProject.icon}</span>
                </div>
                <div className="text-left">
                  <h3 className="text-sm">{currentProject.name}</h3>
                  <p className="text-xs text-muted-foreground">{currentProject.description}</p>
                </div>
              </div>
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          
          <DropdownMenuContent className="w-56" align="start">
            <DropdownMenuItem onClick={() => console.log('Invite people')}>
              <Users className="w-4 h-4 mr-2" />
              Invite people to join project
            </DropdownMenuItem>
            
            <DropdownMenuItem onClick={() => setShowCreateProject(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add project
            </DropdownMenuItem>
            
            <DropdownMenuItem onClick={() => setShowSwitchProject(true)}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Switch project
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <CreateProjectModal
        isOpen={showCreateProject}
        onClose={() => setShowCreateProject(false)}
        onProjectCreated={onProjectCreated}
        onJoinProject={onJoinProjectPage}
      />

      <SwitchProjectModal
        isOpen={showSwitchProject}
        onClose={() => setShowSwitchProject(false)}
        currentProject={currentProject}
        projects={projects}
        onProjectChange={onProjectChange}
      />
    </>
  );
}