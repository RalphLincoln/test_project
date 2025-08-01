import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { FilePreviewModal } from './FilePreviewModal';
import { 
  X, 
  FileImage, 
  FileVideo, 
  File, 
  Download,
  Eye
} from 'lucide-react';

interface FilePreviewProps {
  file: UploadedFile;
  onRemove: (fileId: string) => void;
  onPreview?: (file: UploadedFile) => void;
}

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  preview?: string;
}

export function FilePreview({ file, onRemove, onPreview }: FilePreviewProps) {
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <FileImage className="w-6 h-6 text-blue-600" />;
    if (type.startsWith('video/')) return <FileVideo className="w-6 h-6 text-purple-600" />;
    return <File className="w-6 h-6 text-gray-600" />;
  };

  const getFileTypeLabel = (type: string) => {
    if (type.startsWith('image/')) return 'Image';
    if (type.startsWith('video/')) return 'Video';
    if (type === 'application/pdf') return 'PDF';
    return 'File';
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card className="p-4">
      <div className="flex items-center space-x-4">
        {/* File Icon/Preview */}
        <div className="flex-shrink-0">
          {file.preview ? (
            <div className="w-16 h-16 rounded-lg overflow-hidden border">
              <img 
                src={file.preview} 
                alt={file.name}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-lg border flex items-center justify-center bg-gray-50">
              {getFileIcon(file.type)}
            </div>
          )}
        </div>

        {/* File Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="font-medium truncate">{file.name}</h4>
            <Badge variant="secondary" className="text-xs">
              {getFileTypeLabel(file.type)}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowPreviewModal(true)}
            className="h-8 w-8 p-0"
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemove(file.id)}
            className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <FilePreviewModal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        file={file}
      />
    </Card>
  );
}