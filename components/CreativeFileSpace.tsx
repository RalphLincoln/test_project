import React from 'react';
import { Card } from './ui/card';
import { FileImage, File, FileVideo } from 'lucide-react';

interface CreativeFileSpaceProps {
  file?: {
    id: string;
    name: string;
    size: number;
    type: string;
    url: string;
    preview?: string;
  };
  placeholder?: boolean;
}

export function CreativeFileSpace({ file, placeholder = false }: CreativeFileSpaceProps) {
  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <FileImage className="w-8 h-8 text-blue-600" />;
    if (type.startsWith('video/')) return <FileVideo className="w-8 h-8 text-purple-600" />;
    return <File className="w-8 h-8 text-gray-600" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(0)) + ' ' + sizes[i];
  };

  if (placeholder) {
    return (
      <Card className="p-6 border-2 border-dashed border-gray-300 bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-3 flex items-center justify-center">
            <FileImage className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-sm text-gray-500">Creative file space</p>
          <p className="text-xs text-gray-400">JPG format recommended</p>
        </div>
      </Card>
    );
  }

  if (!file) {
    return null;
  }

  return (
    <Card className="p-4">
      <div className="flex items-center space-x-4">
        {/* File Preview/Icon */}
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
        <div className="flex-1">
          <h4 className="font-medium text-sm">{file.name}</h4>
          <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
          <p className="text-xs text-gray-400 capitalize">{file.type.split('/')[1]} file</p>
        </div>
      </div>
    </Card>
  );
}