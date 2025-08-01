import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { X, Download } from 'lucide-react';

interface FilePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  file: UploadedFile | null;
}

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  preview?: string;
}

export function FilePreviewModal({ isOpen, onClose, file }: FilePreviewModalProps) {
  if (!file) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderPreview = () => {
    if (file.type.startsWith('image/')) {
      return (
        <div className="max-w-full max-h-96 mx-auto">
          <img 
            src={file.preview || file.url} 
            alt={file.name}
            className="max-w-full max-h-96 object-contain rounded-lg"
          />
        </div>
      );
    }
    
    if (file.type.startsWith('video/')) {
      return (
        <div className="max-w-full max-h-96 mx-auto">
          <video 
            src={file.url} 
            controls
            className="max-w-full max-h-96 rounded-lg"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      );
    }
    
    if (file.type === 'application/pdf') {
      return (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-red-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
            <span className="text-2xl">📄</span>
          </div>
          <p className="text-muted-foreground">PDF Preview not available</p>
          <Button onClick={handleDownload} className="mt-4">
            <Download className="w-4 h-4 mr-2" />
            Download to view
          </Button>
        </div>
      );
    }
    
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
          <span className="text-2xl">📄</span>
        </div>
        <p className="text-muted-foreground">Preview not available for this file type</p>
        <Button onClick={handleDownload} className="mt-4">
          <Download className="w-4 h-4 mr-2" />
          Download file
        </Button>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle className="truncate pr-4">{file.name}</DialogTitle>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="overflow-auto max-h-[70vh]">
          {renderPreview()}
        </div>
        
        <div className="flex justify-between items-center pt-4 border-t text-sm text-muted-foreground">
          <span>File size: {(file.size / (1024 * 1024)).toFixed(2)} MB</span>
          <span>Type: {file.type}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}