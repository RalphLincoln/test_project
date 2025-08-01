import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  X,
  FileImage,
  Video,
  Music,
  FileText,
  Pause,
  Play,
  RotateCcw
} from 'lucide-react';

interface FileUploadStatus {
  id: string;
  name: string;
  size: number;
  type: 'image' | 'video' | 'audio' | 'document';
  progress: number;
  status: 'waiting' | 'uploading' | 'completed' | 'error' | 'paused';
  errorMessage?: string;
  speed?: number; // bytes per second
  timeRemaining?: number; // seconds
  assignedSpace?: string;
}

interface BatchUploadProgressTrackerProps {
  files: FileUploadStatus[];
  isPaused: boolean;
  onPause: () => void;
  onResume: () => void;
  onCancel: () => void;
  onRetry: (fileId: string) => void;
  onRemoveFile: (fileId: string) => void;
  totalProgress: number;
  uploadSpeed: number;
  timeRemaining: number;
}

export function BatchUploadProgressTracker({
  files,
  isPaused,
  onPause,
  onResume,
  onCancel,
  onRetry,
  onRemoveFile,
  totalProgress,
  uploadSpeed,
  timeRemaining
}: BatchUploadProgressTrackerProps) {
  const getFileIcon = (type: string) => {
    const iconClass = "w-4 h-4";
    switch (type) {
      case 'image':
        return <FileImage className={iconClass} />;
      case 'video':
        return <Video className={iconClass} />;
      case 'audio':
        return <Music className={iconClass} />;
      case 'document':
        return <FileText className={iconClass} />;
      default:
        return <FileText className={iconClass} />;
    }
  };

  const getStatusIcon = (status: string) => {
    const iconClass = "w-4 h-4";
    switch (status) {
      case 'completed':
        return <CheckCircle className={`${iconClass} text-green-600`} />;
      case 'error':
        return <AlertTriangle className={`${iconClass} text-red-600`} />;
      case 'uploading':
        return <RefreshCw className={`${iconClass} text-blue-600 animate-spin`} />;
      case 'paused':
        return <Pause className={`${iconClass} text-yellow-600`} />;
      default:
        return <div className={`${iconClass} bg-gray-300 rounded-full`} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'error':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'uploading':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'paused':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatSpeed = (bytesPerSecond: number) => {
    return `${formatFileSize(bytesPerSecond)}/s`;
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${Math.round(seconds)}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes}m ${remainingSeconds}s`;
  };

  const completedFiles = files.filter(f => f.status === 'completed').length;
  const errorFiles = files.filter(f => f.status === 'error').length;
  const totalFiles = files.length;

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Upload Progress</CardTitle>
          <div className="flex items-center space-x-2">
            {!isPaused ? (
              <Button variant="outline" size="sm" onClick={onPause}>
                <Pause className="w-4 h-4 mr-1" />
                Pause
              </Button>
            ) : (
              <Button variant="outline" size="sm" onClick={onResume}>
                <Play className="w-4 h-4 mr-1" />
                Resume
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={onCancel}>
              <X className="w-4 h-4 mr-1" />
              Cancel
            </Button>
          </div>
        </div>
        
        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Overall Progress</span>
            <span>{Math.round(totalProgress)}%</span>
          </div>
          <Progress value={totalProgress} className="h-2" />
          
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{completedFiles} of {totalFiles} files completed</span>
            {uploadSpeed > 0 && (
              <span>{formatSpeed(uploadSpeed)} • {formatTime(timeRemaining)} remaining</span>
            )}
          </div>
          
          {errorFiles > 0 && (
            <div className="text-xs text-red-600">
              {errorFiles} file{errorFiles > 1 ? 's' : ''} failed
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-3 max-h-80 overflow-y-auto">
        {files.map((file) => (
          <div key={file.id} className={`p-3 border rounded-lg ${getStatusColor(file.status)}`}>
            <div className="flex items-center space-x-3">
              {/* File Icon */}
              <div className="flex-shrink-0">
                {getFileIcon(file.type)}
              </div>
              
              {/* File Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium truncate">{file.name}</h4>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(file.status)}
                    {file.status === 'error' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onRetry(file.id)}
                        className="h-6 px-2"
                      >
                        <RotateCcw className="w-3 h-3" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onRemoveFile(file.id)}
                      className="h-6 px-2"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
                  <span>{formatFileSize(file.size)}</span>
                  {file.assignedSpace && (
                    <Badge variant="outline" className="text-xs">
                      {file.assignedSpace}
                    </Badge>
                  )}
                </div>
                
                {/* Progress Bar */}
                {(file.status === 'uploading' || file.status === 'paused') && (
                  <div className="mt-2">
                    <Progress value={file.progress} className="h-1" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>{Math.round(file.progress)}%</span>
                      {file.speed && file.timeRemaining && (
                        <span>{formatSpeed(file.speed)} • {formatTime(file.timeRemaining)}</span>
                      )}
                    </div>
                  </div>
                )}
                
                {/* Error Message */}
                {file.status === 'error' && file.errorMessage && (
                  <div className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded">
                    {file.errorMessage}
                  </div>
                )}
                
                {/* Completed Status */}
                {file.status === 'completed' && (
                  <div className="mt-1 text-xs text-green-600">
                    Upload completed successfully
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {files.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
              <RefreshCw className="w-6 h-6" />
            </div>
            <p>No files in upload queue</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}