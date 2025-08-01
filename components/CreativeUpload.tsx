import React, { useState, useCallback, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { CreativeFileSpace } from './CreativeFileSpace';
import { BatchUploadModal } from './BatchUploadModal';
import { toast } from 'sonner@2.0.3';
import { 
  ChevronLeft, 
  Upload, 
  X, 
  FileImage, 
  File,
  Search,
  CheckCircle,
  Save
} from 'lucide-react';
import { Input } from './ui/input';
import exampleImage1 from 'figma:asset/8026f0e209e9234364529336076e9cfe77e23612.png';
import exampleImage2 from 'figma:asset/1ceed4381802089ec2b410528cc067c91cfb17fa.png';

// Define our file types
type FileType = 'image' | 'document' | 'video' | 'audio';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: FileType;
  url: string;
  uploadProgress: number;
  isUploading?: boolean;
}

interface FileSpace {
  id: string;
  name: string;
  description: string;
  files: UploadedFile[];
  allowedTypes: FileType[];
  maxFiles: number;
  isRequired: boolean;
}

interface CreativeData {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  type: 'image' | 'video' | 'mixed';
  status: 'active' | 'draft' | 'archived';
  category: string;
  tags: string[];
  createdDate: string;
  lastModified: string;
  createdBy: string;
  fileCount: number;
  size: string;
  campaigns: number;
  vettingStatus?: {
    total: number;
    approved: number;
    pending: number;
  };
  files?: Array<{
    id: string;
    name: string;
    type: FileType;
    size: number;
    url: string;
  }>;
  source?: 'batch-upload' | 'manual' | 'imported';
}

interface CreativeUploadProps {
  onBack?: () => void;
  onCreativeCreated?: (creative: CreativeData) => void;
}

export function CreativeUpload({ onBack, onCreativeCreated }: CreativeUploadProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<FileType | 'all'>('all');
  const [isUploading, setIsUploading] = useState(false);
  const [showBatchUpload, setShowBatchUpload] = useState(false);
  const [creativeName, setCreativeName] = useState('');
  const [creativeDescription, setCreativeDescription] = useState('');
  const [creativeCategory, setCreativeCategory] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Define our file spaces with more detailed requirements
  const [fileSpaces, setFileSpaces] = useState<FileSpace[]>([
    {
      id: 'print-ads',
      name: 'Print Advertisements',
      description: 'High-resolution images for billboard and print media (min 300 DPI)',
      files: [
        {
          id: '1',
          name: 'tesla-billboard-main.jpg',
          size: 2400000,
          type: 'image',
          url: exampleImage1,
          uploadProgress: 100
        },
        {
          id: '2',
          name: 'tesla-print-variant.jpg',
          size: 1800000,
          type: 'image',
          url: exampleImage2,
          uploadProgress: 100
        }
      ],
      allowedTypes: ['image'],
      maxFiles: 10,
      isRequired: true
    },
    {
      id: 'digital-assets',
      name: 'Digital Assets',
      description: 'Digital versions for online displays and social media',
      files: [],
      allowedTypes: ['image', 'video'],
      maxFiles: 15,
      isRequired: false
    },
    {
      id: 'brand-guidelines',
      name: 'Brand Guidelines',
      description: 'Brand standards, color codes, and usage guidelines',
      files: [],
      allowedTypes: ['document', 'image'],
      maxFiles: 5,
      isRequired: true
    },
    {
      id: 'audio-video',
      name: 'Audio & Video Content',
      description: 'Commercial spots, jingles, and video advertisements',
      files: [],
      allowedTypes: ['video', 'audio'],
      maxFiles: 8,
      isRequired: false
    },
    {
      id: 'legal-docs',
      name: 'Legal & Compliance',
      description: 'Permissions, releases, and legal documentation',
      files: [],
      allowedTypes: ['document'],
      maxFiles: 10,
      isRequired: true
    },
    {
      id: 'backup-versions',
      name: 'Backup & Versions',
      description: 'Alternative versions and backup files',
      files: [],
      allowedTypes: ['image', 'document', 'video', 'audio'],
      maxFiles: 20,
      isRequired: false
    }
  ]);

  const getFileTypeIcon = (type: FileType) => {
    switch (type) {
      case 'image':
        return <FileImage className="w-4 h-4" />;
      case 'video':
        return <File className="w-4 h-4" />;
      case 'audio':
        return <File className="w-4 h-4" />;
      case 'document':
        return <File className="w-4 h-4" />;
      default:
        return <File className="w-4 h-4" />;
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

  const generateUniqueId = () => {
    return 'CRV-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2, 3).toUpperCase();
  };

  const determineCreativeType = (files: UploadedFile[]) => {
    const hasImage = files.some(f => f.type === 'image');
    const hasVideo = files.some(f => f.type === 'video');
    const hasAudio = files.some(f => f.type === 'audio');
    
    if ((hasImage && (hasVideo || hasAudio)) || (hasVideo && hasAudio)) {
      return 'mixed';
    } else if (hasVideo) {
      return 'video';
    } else {
      return 'image';
    }
  };

  const generateCreativeCategory = (spaceName: string) => {
    const categoryMap: { [key: string]: string } = {
      'print-ads': 'Advertising',
      'digital-assets': 'Digital Marketing',
      'brand-guidelines': 'Brand & Identity',
      'audio-video': 'Media Production',
      'legal-docs': 'Compliance',
      'backup-versions': 'General'
    };
    
    return categoryMap[spaceName] || creativeCategory || 'General';
  };

  const generateThumbnailForFiles = (files: UploadedFile[]) => {
    const imageFile = files.find(f => f.type === 'image');
    if (imageFile) {
      return imageFile.url;
    }
    
    const hasVideo = files.some(f => f.type === 'video');
    const hasAudio = files.some(f => f.type === 'audio');
    
    if (hasVideo) {
      return 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop';
    } else if (hasAudio) {
      return 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop';
    } else {
      return 'https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=400&h=300&fit=crop';
    }
  };

  const generateTags = (category: string, files: UploadedFile[]) => {
    const baseTags: { [key: string]: string[] } = {
      'Advertising': ['Campaign', 'Marketing', 'Brand'],
      'Digital Marketing': ['Digital', 'Online', 'Social Media'],
      'Brand & Identity': ['Brand', 'Identity', 'Guidelines'],
      'Media Production': ['Media', 'Production', 'Content'],
      'Compliance': ['Legal', 'Compliance', 'Documentation'],
      'General': ['Creative', 'Assets', 'Media']
    };
    
    const typeTags: { [key: string]: string } = {
      'image': 'Visual',
      'video': 'Video Content',
      'audio': 'Audio Content',
      'document': 'Documentation'
    };
    
    const tags = [...(baseTags[category] || ['Creative'])];
    const uniqueTypes = [...new Set(files.map(f => f.type))];
    uniqueTypes.forEach(type => {
      if (typeTags[type]) tags.push(typeTags[type]);
    });
    
    return tags.slice(0, 3);
  };

  const handleFileUpload = useCallback((files: FileList | null, spaceId: string) => {
    if (!files) return;

    const space = fileSpaces.find(s => s.id === spaceId);
    if (!space) return;

    Array.from(files).forEach(file => {
      // Determine file type
      let fileType: FileType = 'document';
      if (file.type.startsWith('image/')) fileType = 'image';
      else if (file.type.startsWith('video/')) fileType = 'video';
      else if (file.type.startsWith('audio/')) fileType = 'audio';

      // Check if file type is allowed
      if (!space.allowedTypes.includes(fileType)) {
        toast.error(`File type ${fileType} not allowed in ${space.name}`);
        return;
      }

      // Check file limit
      if (space.files.length >= space.maxFiles) {
        toast.error(`Maximum ${space.maxFiles} files allowed in ${space.name}`);
        return;
      }

      const newFile: UploadedFile = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: fileType,
        url: URL.createObjectURL(file),
        uploadProgress: 0,
        isUploading: true
      };

      // Add file to space
      setFileSpaces(prev => prev.map(s => 
        s.id === spaceId 
          ? { ...s, files: [...s.files, newFile] }
          : s
      ));

      // Simulate upload progress
      const uploadInterval = setInterval(() => {
        setFileSpaces(prev => prev.map(s => 
          s.id === spaceId 
            ? {
                ...s, 
                files: s.files.map(f => 
                  f.id === newFile.id 
                    ? { 
                        ...f, 
                        uploadProgress: Math.min(f.uploadProgress + Math.random() * 30, 100),
                        isUploading: f.uploadProgress < 100
                      }
                    : f
                )
              }
            : s
        ));
      }, 200);

      // Complete upload after 3 seconds
      setTimeout(() => {
        clearInterval(uploadInterval);
        setFileSpaces(prev => prev.map(s => 
          s.id === spaceId 
            ? {
                ...s, 
                files: s.files.map(f => 
                  f.id === newFile.id 
                    ? { ...f, uploadProgress: 100, isUploading: false }
                    : f
                )
              }
            : s
        ));
        toast.success(`${file.name} uploaded successfully`);
      }, 3000);
    });
  }, [fileSpaces]);

  const handleDeleteFile = (spaceId: string, fileId: string) => {
    setFileSpaces(prev => prev.map(space => 
      space.id === spaceId 
        ? { ...space, files: space.files.filter(f => f.id !== fileId) }
        : space
    ));
    toast.success('File removed');
  };

  const getTotalFiles = () => {
    return fileSpaces.reduce((total, space) => total + space.files.length, 0);
  };

  const getRequiredSpacesStatus = () => {
    const requiredSpaces = fileSpaces.filter(space => space.isRequired);
    const completedRequired = requiredSpaces.filter(space => space.files.length > 0);
    return `${completedRequired.length}/${requiredSpaces.length}`;
  };

  const filteredSpaces = fileSpaces.filter(space => {
    const matchesSearch = space.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         space.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         space.files.some(file => file.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = selectedType === 'all' || 
                       space.allowedTypes.includes(selectedType as FileType) ||
                       space.files.some(file => file.type === selectedType);
    
    return matchesSearch && matchesType;
  });

  // Handle batch upload completion
  const handleBatchUpload = useCallback((uploadData: { spaceId: string; files: File[] }[]) => {
    uploadData.forEach(({ spaceId, files }) => {
      // Convert Files to FileList-like object
      const fileList = {
        length: files.length,
        item: (index: number) => files[index],
        [Symbol.iterator]: function* () {
          for (let i = 0; i < files.length; i++) {
            yield files[i];
          }
        }
      } as FileList;

      handleFileUpload(fileList, spaceId);
    });
    
    setShowBatchUpload(false);
    toast.success('Batch upload completed successfully!');
  }, [handleFileUpload]);

  // Handle saving creative and sending back to dashboard
  const handleSaveCreative = useCallback(() => {
    const allFiles = fileSpaces.reduce((acc, space) => [...acc, ...space.files], [] as UploadedFile[]);
    
    if (allFiles.length === 0) {
      toast.error('Please upload at least one file');
      return;
    }

    // Check if required spaces have files
    const requiredSpaces = fileSpaces.filter(space => space.isRequired);
    const incompleteRequired = requiredSpaces.filter(space => space.files.length === 0);
    
    if (incompleteRequired.length > 0) {
      toast.error(`Please upload files to required spaces: ${incompleteRequired.map(s => s.name).join(', ')}`);
      return;
    }

    const totalSize = allFiles.reduce((sum, f) => sum + f.size, 0);
    const creativeType = determineCreativeType(allFiles);
    const thumbnail = generateThumbnailForFiles(allFiles);
    
    // Determine primary category (from space with most files)
    const primarySpace = fileSpaces.reduce((prev, current) => 
      current.files.length > prev.files.length ? current : prev
    );
    const category = generateCreativeCategory(primarySpace.id);
    const tags = generateTags(category, allFiles);

    // Create creative object
    const newCreative: CreativeData = {
      id: generateUniqueId(),
      title: creativeName || `Creative Assets - ${new Date().toLocaleDateString()}`,
      description: creativeDescription || `Creative project with ${allFiles.length} files including ${[...new Set(allFiles.map(f => f.type))].join(', ')} content.`,
      thumbnail,
      type: creativeType,
      status: 'draft',
      category,
      tags,
      createdDate: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0],
      createdBy: 'Current User',
      fileCount: allFiles.length,
      size: formatFileSize(totalSize),
      campaigns: 0,
      vettingStatus: { total: 0, approved: 0, pending: 0 },
      files: allFiles.map(f => ({
        id: f.id,
        name: f.name,
        type: f.type,
        size: f.size,
        url: f.url
      })),
      source: 'manual'
    };

    // Send creative back to dashboard
    if (onCreativeCreated) {
      onCreativeCreated(newCreative);
    }

    toast.success('Creative saved successfully!');
    
    // Go back to dashboard
    if (onBack) {
      onBack();
    }
  }, [fileSpaces, creativeName, creativeDescription, creativeCategory, onCreativeCreated, onBack]);

  // Convert fileSpaces to format expected by BatchUploadModal
  const batchUploadSpaces = fileSpaces.map(space => ({
    id: space.id,
    name: space.name,
    description: space.description,
    allowedTypes: space.allowedTypes,
    maxFiles: space.maxFiles,
    currentFiles: space.files.length,
    isRequired: space.isRequired
  }));

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-semibold">Creative Assets Management</h1>
                <p className="text-sm text-gray-500">Organize and upload your creative materials</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                {getTotalFiles()} files uploaded • Required: {getRequiredSpacesStatus()}
              </div>
              <Button onClick={() => setShowBatchUpload(true)}>
                <Upload className="w-4 h-4 mr-2" />
                Batch Upload
              </Button>
              <Button onClick={handleSaveCreative} className="bg-green-600 hover:bg-green-700">
                <Save className="w-4 h-4 mr-2" />
                Save Creative
              </Button>
            </div>
          </div>
        </div>

        {/* Creative Details Form */}
        <div className="bg-white border-b px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Creative Name</label>
              <Input
                placeholder="Enter creative name..."
                value={creativeName}
                onChange={(e) => setCreativeName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Description</label>
              <Input
                placeholder="Brief description..."
                value={creativeDescription}
                onChange={(e) => setCreativeDescription(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Category</label>
              <Select value={creativeCategory} onValueChange={setCreativeCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Advertising">Advertising</SelectItem>
                  <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
                  <SelectItem value="Brand & Identity">Brand & Identity</SelectItem>
                  <SelectItem value="Media Production">Media Production</SelectItem>
                  <SelectItem value="Compliance">Compliance</SelectItem>
                  <SelectItem value="General">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border-b px-6 py-3">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search file spaces or files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={selectedType} onValueChange={(value) => setSelectedType(value as FileType | 'all')}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="File Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="image">Images</SelectItem>
                <SelectItem value="video">Videos</SelectItem>
                <SelectItem value="audio">Audio</SelectItem>
                <SelectItem value="document">Documents</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* File Spaces Grid */}
        <div className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSpaces.map((space) => (
              <CreativeFileSpace
                key={space.id}
                space={space}
                onFileUpload={(files) => handleFileUpload(files, space.id)}
                onDeleteFile={(fileId) => handleDeleteFile(space.id, fileId)}
                formatFileSize={formatFileSize}
                getFileTypeIcon={getFileTypeIcon}
                getFileTypeColor={getFileTypeColor}
              />
            ))}
          </div>

          {filteredSpaces.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No matching file spaces</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-white border-t px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Changes are automatically saved • {getTotalFiles()} files uploaded
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={onBack}>Cancel</Button>
              <Button onClick={handleSaveCreative} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="w-4 h-4 mr-2" />
                Save & Continue
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          // This would be handled by individual file spaces
        }}
      />

      {/* Batch Upload Modal */}
      <BatchUploadModal
        isOpen={showBatchUpload}
        onClose={() => setShowBatchUpload(false)}
        fileSpaces={batchUploadSpaces}
        onBatchUpload={handleBatchUpload}
      />
    </div>
  );
}