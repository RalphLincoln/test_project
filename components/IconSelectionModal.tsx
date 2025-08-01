import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { X } from 'lucide-react';

interface IconSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onIconSelect: (icon: string) => void;
  selectedIcon: string;
}

const availableIcons = [
  '🚀', '🎯', '💎', '🏆', '🎨',
  '🧑‍🚀', '👨‍💼', '👩‍💼', '🤖', '🥷',
  '👨‍🎨', '👩‍🎨', '🧙‍♂️', '🧙‍♀️', '🦸‍♂️',
  '🦸‍♀️', '🧝‍♂️', '🧝‍♀️', '👷‍♂️', '👷‍♀️'
];

export function IconSelectionModal({ isOpen, onClose, onIconSelect, selectedIcon }: IconSelectionModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader className="pb-4">
          <div className="flex items-center justify-between">
            <DialogTitle>Icons</DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-auto p-1"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-5 gap-3">
          {availableIcons.map((icon) => (
            <button
              key={icon}
              onClick={() => onIconSelect(icon)}
              className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center text-lg transition-colors ${
                selectedIcon === icon 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              {icon}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}