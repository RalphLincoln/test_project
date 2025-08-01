import React, { useState, useCallback, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ScrollArea } from './ui/scroll-area';
import { toast } from 'sonner@2.0.3';
import {
  Upload,
  X,
  FileImage,
  File,
  Video,
  Music,
  FileText,
  AlertTriangle,
  CheckCircle,
  RefreshCw
} from 'lucide-react';

type FileType = 'image' | 'document' | 'video' | 'audio';

interface BatchFile {
  id: string;
  file: File;
  name: string;
  size: number;
  type: FileType;
  preview?: string;
  uploadProgress: number;
  isUploading: boolean;
  isComplete: boolean;
  hasError: boolean;
  errorMessage?: string;
  assignedSpace?: string;
  isSelected: boolean;
}

interface FileSpace {
  id: string;
  name: string;
  description: string;
  allowedTypes: FileType[];
  maxFiles: number;
  currentFiles: number;
  isRequired: boolean;
}

interface BatchUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  fileSpaces: FileSpace[];
  onBatchUpload: (files: { spaceId: string; files: File[] }[]) => void;
}

export function BatchUploadModal({
  isOpen,
  onClose,
  fileSpaces,
  onBatchUpload
}: BatchUploadModalProps) {
  const [files, setFiles] = useState<BatchFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [currentStep, setCurrentStep] = useState<'select' | 'assign' | 'upload' | 'complete'>('select');
  const [autoAssign, setAutoAssign] = useState(true);
  const [selectedSpaceFilter, setSelectedSpaceFilter] = useState<string>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const getFileType = (file: File): FileType => {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('video/')) return 'video';
    if (file.type.startsWith('audio/')) return 'audio';
    return 'document';
  };

  const getFileIcon = (type: FileType) => {
    const iconClass = "w-5 h-5";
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
        return <File className={iconClass} />;
    }
  };

  const getFileTypeColor = (type: FileType) => {
    switch (type) {
      case 'image':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'video':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'audio':
        return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'document':
        return 'text-orange-600 bg-orange-50 border-orange-200';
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

  const autoAssignFiles = useCallback((filesToAssign: BatchFile[]) => {
    return filesToAssign.map(file => {
      // Find the best matching space based on file type and requirements
      const compatibleSpaces = fileSpaces.filter(space => 
        space.allowedTypes.includes(file.type) && 
        space.currentFiles < space.maxFiles
      );

      if (compatibleSpaces.length === 0) {
        return { ...file, hasError: true, errorMessage: 'No compatible space found' };
      }

      // Prioritize required spaces first, then by available capacity
      const bestSpace = compatibleSpaces.sort((a, b) => {
        if (a.isRequired && !b.isRequired) return -1;
        if (!a.isRequired && b.isRequired) return 1;
        return (b.maxFiles - b.currentFiles) - (a.maxFiles - a.currentFiles);
      })[0];

      return { ...file, assignedSpace: bestSpace.id };
    });
  }, [fileSpaces]);

  const handleFileSelection = useCallback((selectedFiles: FileList) => {
    const newFiles: BatchFile[] = Array.from(selectedFiles).map((file, index) => {
      const fileType = getFileType(file);
      const id = `batch-${Date.now()}-${index}`;
      
      // Create preview for images
      let preview: string | undefined;
      if (fileType === 'image') {
        preview = URL.createObjectURL(file);
      }

      return {
        id,
        file,
        name: file.name,
        size: file.size,
        type: fileType,
        preview,
        uploadProgress: 0,
        isUploading: false,
        isComplete: false,
        hasError: false,
        isSelected: true
      };
    });

    // Auto-assign files if enabled
    const processedFiles = autoAssign ? autoAssignFiles(newFiles) : newFiles;
    
    setFiles(prev => [...prev, ...processedFiles]);
    setCurrentStep('assign');
    
    toast.success(`${selectedFiles.length} files added for batch upload`);
  }, [autoAssign, autoAssignFiles]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      handleFileSelection(e.dataTransfer.files);
    }
  }, [handleFileSelection]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const toggleFileSelection = (fileId: string) => {
    setFiles(prev => prev.map(f => 
      f.id === fileId ? { ...f, isSelected: !f.isSelected } : f
    ));
  };

  const selectAllFiles = () => {
    setFiles(prev => prev.map(f => ({ ...f, isSelected: true })));
  };

  const deselectAllFiles = () => {
    setFiles(prev => prev.map(f => ({ ...f, isSelected: false })));
  };

  const assignFileToSpace = (fileId: string, spaceId: string) => {
    setFiles(prev => prev.map(f => 
      f.id === fileId ? { ...f, assignedSpace: spaceId, hasError: false, errorMessage: undefined } : f
    ));
  };

  const getSpaceStats = () => {
    const assignments: Record<string, number> = {};
    files.forEach(file => {
      if (file.assignedSpace && file.isSelected) {
        assignments[file.assignedSpace] = (assignments[file.assignedSpace] || 0) + 1;
      }
    });
    return assignments;
  };

  const validateAssignments = () => {
    const stats = getSpaceStats();
    const errors: string[] = [];

    Object.entries(stats).forEach(([spaceId, count]) => {
      const space = fileSpaces.find(s => s.id === spaceId);
      if (space && space.currentFiles + count > space.maxFiles) {
        errors.push(`${space.name} will exceed maximum files (${space.maxFiles})`);
      }
    });

    return errors;
  };

  const startBatchUpload = async () => {
    const validationErrors = validateAssignments();
    if (validationErrors.length > 0) {
      toast.error(validationErrors[0]);
      return;
    }

    const selectedFiles = files.filter(f => f.isSelected && f.assignedSpace);
    if (selectedFiles.length === 0) {
      toast.error('No files selected for upload');
      return;
    }

    setIsUploading(true);
    setCurrentStep('upload');

    // Simulate upload process
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      
      // Start upload for this file
      setFiles(prev => prev.map(f => 
        f.id === file.id ? { ...f, isUploading: true } : f
      ));

      // Simulate progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 100));
        setFiles(prev => prev.map(f => 
          f.id === file.id ? { ...f, uploadProgress: progress } : f
        ));
      }

      // Complete upload
      setFiles(prev => prev.map(f => 
        f.id === file.id ? { 
          ...f, 
          isUploading: false, 
          isComplete: true, 
          uploadProgress: 100 
        } : f
      ));
    }

    // Organize files by space for callback
    const filesBySpace: Record<string, File[]> = {};
    selectedFiles.forEach(batchFile => {
      if (batchFile.assignedSpace) {
        if (!filesBySpace[batchFile.assignedSpace]) {
          filesBySpace[batchFile.assignedSpace] = [];
        }
        filesBySpace[batchFile.assignedSpace].push(batchFile.file);
      }
    });

    const uploadData = Object.entries(filesBySpace).map(([spaceId, spaceFiles]) => ({
      spaceId,
      files: spaceFiles
    }));

    onBatchUpload(uploadData);
    setIsUploading(false);
    setUploadComplete(true);
    setCurrentStep('complete');
    toast.success(`Successfully uploaded ${selectedFiles.length} files!`);
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 'select':
        return (
          <div className="space-y-6">
            <div
              ref={dropZoneRef}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <p className="text-lg font-medium">Drop files here or click to browse</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Select multiple files to upload them all at once
                  </p>
                </div>
                <div className="flex justify-center space-x-4 text-xs text-muted-foreground">
                  <span>Images</span>
                  <span>Videos</span>
                  <span>Audio</span>
                  <span>Documents</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={autoAssign}
                  onCheckedChange={setAutoAssign}
                  id="auto-assign"
                />
                <label htmlFor="auto-assign" className="text-sm font-medium">
                  Automatically assign files to appropriate spaces
                </label>
              </div>
              <p className="text-xs text-muted-foreground ml-6">
                Files will be intelligently assigned based on type and space requirements
              </p>
            </div>
          </div>
        );

      case 'assign':
        const spaceStats = getSpaceStats();
        const filteredFiles = selectedSpaceFilter === 'all' 
          ? files 
          : files.filter(f => f.assignedSpace === selectedSpaceFilter);

        return (
          <div className="space-y-4">
            {/* File Management Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium">{files.length} files selected</span>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" onClick={selectAllFiles}>
                    Select All
                  </Button>
                  <Button variant="outline" size="sm" onClick={deselectAllFiles}>
                    Deselect All
                  </Button>
                </div>
              </div>
              <Select value={selectedSpaceFilter} onValueChange={setSelectedSpaceFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by space" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Spaces</SelectItem>
                  {fileSpaces.map(space => (
                    <SelectItem key={space.id} value={space.id}>
                      {space.name} ({spaceStats[space.id] || 0})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Space Summary - Compact */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Assignment Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-32">
                  <div className="grid grid-cols-2 gap-2 pr-4">
                    {fileSpaces.map(space => {
                      const assignedCount = spaceStats[space.id] || 0;
                      const willExceed = space.currentFiles + assignedCount > space.maxFiles;
                      
                      return (
                        <div key={space.id} className="flex items-center justify-between p-2 border rounded text-xs">
                          <div>
                            <span className="font-medium">{space.name}</span>
                            {space.isRequired && (
                              <Badge variant="outline" className="ml-1 text-[10px] h-4 px-1">Required</Badge>
                            )}
                          </div>
                          <div className={`text-xs ${willExceed ? 'text-red-600' : 'text-muted-foreground'}`}>
                            {assignedCount} → {space.currentFiles + assignedCount}/{space.maxFiles}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Files List - Optimized Height */}
            <div className="border rounded-lg bg-muted/20 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Files to Upload ({filteredFiles.length})
                </span>
                {filteredFiles.length > 5 && (
                  <span className="text-xs text-muted-foreground">
                    Scroll to see all files
                  </span>
                )}
              </div>
              <ScrollArea className="h-64">
                <div className="space-y-2 pr-4">
                  {filteredFiles.map(file => (
                    <div key={file.id} className={`p-3 border rounded-lg bg-background ${file.hasError ? 'border-red-200 bg-red-50' : 'border-border'}`}>
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          checked={file.isSelected}
                          onCheckedChange={() => toggleFileSelection(file.id)}
                        />
                        
                        {file.preview ? (
                          <img 
                            src={file.preview} 
                            alt={file.name}
                            className="w-8 h-8 object-cover rounded"
                          />
                        ) : (
                          <div className={`w-8 h-8 rounded border flex items-center justify-center ${getFileTypeColor(file.type)}`}>
                            {getFileIcon(file.type)}
                          </div>
                        )}
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium truncate">{file.name}</h4>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFile(file.id)}
                              className="h-6 w-6 p-0"
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                          <div className="flex items-center space-x-3 mt-1">
                            <span className="text-xs text-muted-foreground">
                              {formatFileSize(file.size)}
                            </span>
                            <Badge variant="outline" className="text-[10px] h-4 px-1">
                              {file.type}
                            </Badge>
                          </div>
                          
                          {file.hasError && file.errorMessage && (
                            <div className="flex items-center space-x-1 mt-2 text-xs text-red-600">
                              <AlertTriangle className="w-3 h-3" />
                              <span>{file.errorMessage}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="w-40">
                          <Select
                            value={file.assignedSpace || ''}
                            onValueChange={(value) => assignFileToSpace(file.id, value)}
                          >
                            <SelectTrigger className="text-xs h-8">
                              <SelectValue placeholder="Assign to space" />
                            </SelectTrigger>
                            <SelectContent>
                              {fileSpaces
                                .filter(space => space.allowedTypes.includes(file.type))
                                .map(space => (
                                  <SelectItem key={space.id} value={space.id}>
                                    {space.name} ({space.currentFiles}/{space.maxFiles})
                                  </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filteredFiles.length === 0 && (
                    <div className="text-center py-6 text-muted-foreground">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center mx-auto mb-2">
                        <Upload className="w-5 h-5" />
                      </div>
                      <p className="text-sm">No files match the current filter</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>
        );

      case 'upload':
        const totalFiles = files.filter(f => f.isSelected).length;
        const completedFiles = files.filter(f => f.isComplete).length;
        const overallProgress = totalFiles > 0 ? (completedFiles / totalFiles) * 100 : 0;

        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium">Uploading Files...</h3>
              <p className="text-sm text-muted-foreground">
                {completedFiles} of {totalFiles} files completed
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overall Progress</span>
                <span>{Math.round(overallProgress)}%</span>
              </div>
              <Progress value={overallProgress} className="h-2" />
            </div>

            <div className="border rounded-lg bg-muted/20 p-4">
              <div className="text-sm font-medium text-muted-foreground mb-3">
                Upload Progress ({files.filter(f => f.isSelected).length} files)
              </div>
              <ScrollArea className="h-64">
                <div className="space-y-3 pr-4">
                  {files.filter(f => f.isSelected).map(file => (
                    <div key={file.id} className="flex items-center space-x-4 p-3 border rounded bg-background">
                      <div className={`w-8 h-8 rounded border flex items-center justify-center ${getFileTypeColor(file.type)}`}>
                        {file.isComplete ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : file.isUploading ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          getFileIcon(file.type)
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="text-sm font-medium">{file.name}</div>
                        <div className="mt-1">
                          <Progress value={file.uploadProgress} className="h-1" />
                        </div>
                      </div>
                      
                      <div className="text-xs text-muted-foreground">
                        {file.uploadProgress}%
                      </div>
                    </div>
                  ))}
                  {files.filter(f => f.isSelected).length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                        <Upload className="w-6 h-6" />
                      </div>
                      <p>No files selected for upload</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>
        );

      case 'complete':
        const totalUploaded = files.filter(f => f.isComplete).length;
        const bySpace = files
          .filter(f => f.isComplete && f.assignedSpace)
          .reduce((acc, file) => {
            const spaceName = fileSpaces.find(s => s.id === file.assignedSpace)?.name || 'Unknown';
            acc[spaceName] = (acc[spaceName] || 0) + 1;
            return acc;
          }, {} as Record<string, number>);

        return (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            
            <div>
              <h3 className="text-lg font-medium">Upload Complete!</h3>
              <p className="text-sm text-muted-foreground">
                Successfully uploaded {totalUploaded} files
              </p>
            </div>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Upload Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-48">
                  <div className="space-y-2 pr-4">
                    {Object.entries(bySpace).map(([spaceName, count]) => (
                      <div key={spaceName} className="flex justify-between text-sm">
                        <span>{spaceName}</span>
                        <span className="font-medium">{count} files</span>
                      </div>
                    ))}
                    {Object.entries(bySpace).length === 0 && (
                      <div className="text-center py-4 text-muted-foreground text-sm">
                        No files were uploaded
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const handleClose = () => {
    if (isUploading) {
      toast.error('Cannot close while upload is in progress');
      return;
    }
    
    // Clean up preview URLs
    files.forEach(file => {
      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }
    });
    
    setFiles([]);
    setCurrentStep('select');
    setUploadComplete(false);
    onClose();
  };

  const canProceed = () => {
    switch (currentStep) {
      case 'select':
        return false; // Files are added via file selection
      case 'assign':
        return files.some(f => f.isSelected && f.assignedSpace) && validateAssignments().length === 0;
      case 'upload':
        return false; // Upload happens automatically
      case 'complete':
        return true;
      default:
        return false;
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="max-w-4xl h-[85vh] flex flex-col">
          <DialogHeader className="flex-shrink-0 pb-4 border-b">
            <DialogTitle className="flex items-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Batch Upload</span>
            </DialogTitle>
            <DialogDescription>
              Upload multiple files at once and assign them to appropriate spaces
            </DialogDescription>
          </DialogHeader>

          {/* Scrollable Content Area - Optimized Height */}
          <div className="flex-1 overflow-hidden py-4">
            <ScrollArea className="h-full">
              <div className="pr-4">
                {getStepContent()}
              </div>
            </ScrollArea>
          </div>

          {/* Footer Actions - Always Visible */}
          <div className="flex-shrink-0 flex justify-between items-center pt-4 border-t bg-background">
            <div className="text-sm text-muted-foreground">
              {currentStep === 'assign' && files.length > 0 && (
                <span>{files.filter(f => f.isSelected).length} of {files.length} files selected</span>
              )}
            </div>
            
            <div className="flex space-x-3">
              <Button variant="outline" onClick={handleClose} disabled={isUploading}>
                {uploadComplete ? 'Close' : 'Cancel'}
              </Button>
              
              {currentStep === 'assign' && (
                <Button 
                  onClick={startBatchUpload}
                  disabled={!canProceed() || isUploading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload {files.filter(f => f.isSelected).length} Files
                </Button>
              )}
              
              {currentStep === 'complete' && (
                <Button onClick={handleClose} className="bg-green-600 hover:bg-green-700">
                  Done
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files) {
            handleFileSelection(e.target.files);
          }
        }}
      />
    </>
  );
}