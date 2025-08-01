import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { CreativeUpload } from './CreativeUpload';
import { CreativeDetails } from './CreativeDetails';
import { BatchUploadModal } from './BatchUploadModal';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import {
  Plus,
  Search,
  Filter,
  Grid3X3,
  List,
  Download,
  Share,
  Eye,
  Edit,
  MoreHorizontal,
  Calendar,
  User,
  Tag,
  FileImage,
  Video,
  FileText,
  Palette,
  Target,
  TrendingUp,
  Shield,
  Upload,
  Music,
  File
} from 'lucide-react';

type ViewMode = 'dashboard' | 'upload' | 'details';
type FileType = 'image' | 'document' | 'video' | 'audio';

interface Creative {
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

interface FileSpace {
  id: string;
  name: string;
  description: string;
  allowedTypes: FileType[];
  maxFiles: number;
  currentFiles: number;
  isRequired: boolean;
}

export function CreativesDashboard() {
  const [viewMode, setViewMode] = useState<ViewMode>('dashboard');
  const [selectedCreative, setSelectedCreative] = useState<string | null>(null);
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showBatchUpload, setShowBatchUpload] = useState(false);

  // Initial mock data with some pre-existing creatives
  const [creatives, setCreatives] = useState<Creative[]>([
    {
      id: 'CRV-001',
      title: 'Tesla Model 3 Launch Campaign',
      description: 'Premium electric vehicle campaign targeting urban professionals with dynamic visuals.',
      thumbnail: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop',
      type: 'mixed',
      status: 'active',
      category: 'Automotive',
      tags: ['Electric Vehicle', 'Luxury', 'Sustainability'],
      createdDate: '2024-07-15',
      lastModified: '2024-07-20',
      createdBy: 'Sarah Johnson',
      fileCount: 12,
      size: '89.4 MB',
      campaigns: 3,
      vettingStatus: { total: 3, approved: 1, pending: 2 },
      source: 'manual'
    },
    {
      id: 'CRV-002',
      title: 'Coca-Cola Summer Refresh',
      description: 'Vibrant summer campaign emphasizing refreshment and happiness.',
      thumbnail: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop',
      type: 'image',
      status: 'active',
      category: 'Beverages',
      tags: ['Summer', 'Refreshing', 'Youth'],
      createdDate: '2024-07-10',
      lastModified: '2024-07-18',
      createdBy: 'Michael Chen',
      fileCount: 8,
      size: '45.2 MB',
      campaigns: 2,
      vettingStatus: { total: 4, approved: 3, pending: 1 },
      source: 'manual'
    },
    {
      id: 'CRV-003',
      title: 'Nike Air Max Collection',
      description: 'Athletic footwear campaign showcasing performance and style.',
      thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
      type: 'video',
      status: 'draft',
      category: 'Fashion & Lifestyle',
      tags: ['Sports', 'Performance', 'Innovation'],
      createdDate: '2024-07-12',
      lastModified: '2024-07-19',
      createdBy: 'Emily Rodriguez',
      fileCount: 15,
      size: '156.8 MB',
      campaigns: 1,
      vettingStatus: { total: 2, approved: 0, pending: 1 },
      source: 'manual'
    }
  ]);

  // File spaces configuration for batch upload
  const fileSpaces: FileSpace[] = [
    {
      id: 'print-ads',
      name: 'Print Advertisements',
      description: 'High-resolution images for billboard and print media',
      allowedTypes: ['image'],
      maxFiles: 10,
      currentFiles: 0,
      isRequired: true
    },
    {
      id: 'digital-assets',
      name: 'Digital Assets',
      description: 'Digital versions for online displays and social media',
      allowedTypes: ['image', 'video'],
      maxFiles: 15,
      currentFiles: 0,
      isRequired: false
    },
    {
      id: 'brand-guidelines',
      name: 'Brand Guidelines',
      description: 'Brand standards, color codes, and usage guidelines',
      allowedTypes: ['document', 'image'],
      maxFiles: 5,
      currentFiles: 0,
      isRequired: true
    },
    {
      id: 'audio-video',
      name: 'Audio & Video Content',
      description: 'Commercial spots, jingles, and video advertisements',
      allowedTypes: ['video', 'audio'],
      maxFiles: 8,
      currentFiles: 0,
      isRequired: false
    },
    {
      id: 'legal-docs',
      name: 'Legal & Compliance',
      description: 'Permissions, releases, and legal documentation',
      allowedTypes: ['document'],
      maxFiles: 10,
      currentFiles: 0,
      isRequired: true
    }
  ];

  const generateUniqueId = () => {
    return 'CRV-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2, 3).toUpperCase();
  };

  const getFileTypeFromMimeType = (file: File): FileType => {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('video/')) return 'video';
    if (file.type.startsWith('audio/')) return 'audio';
    return 'document';
  };

  const determineCreativeType = (files: Array<{ type: FileType }>) => {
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
      'legal-docs': 'Compliance'
    };
    
    return categoryMap[spaceName] || 'General';
  };

  const generateThumbnailForFiles = (files: Array<{ type: FileType, url: string }>) => {
    // Find the first image file for thumbnail, or use a placeholder
    const imageFile = files.find(f => f.type === 'image');
    if (imageFile) {
      return imageFile.url;
    }
    
    // Use placeholder based on file types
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

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const generateTags = (category: string, files: Array<{ type: FileType }>) => {
    const baseTags: { [key: string]: string[] } = {
      'Advertising': ['Campaign', 'Marketing', 'Brand'],
      'Digital Marketing': ['Digital', 'Online', 'Social Media'],
      'Brand & Identity': ['Brand', 'Identity', 'Guidelines'],
      'Media Production': ['Media', 'Production', 'Content'],
      'Compliance': ['Legal', 'Compliance', 'Documentation']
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
    
    return tags.slice(0, 3); // Limit to 3 tags
  };

  // Handle creative creation from manual upload
  const handleCreativeCreated = useCallback((newCreative: Creative) => {
    // Add the new creative to the beginning of the list
    setCreatives(prev => [newCreative, ...prev]);
    
    // Switch back to dashboard view
    setViewMode('dashboard');
    
    // Show success message
    toast.success(`Creative "${newCreative.title}" created successfully!`);
  }, []);

  // Handle batch upload completion
  const handleBatchUpload = useCallback((uploadData: { spaceId: string; files: File[] }[]) => {
    const newCreatives: Creative[] = [];
    
    // Group files by space and create creatives
    uploadData.forEach(({ spaceId, files }) => {
      if (files.length === 0) return;
      
      const space = fileSpaces.find(s => s.id === spaceId);
      if (!space) return;
      
      // Convert files to our format
      const processedFiles = files.map(file => ({
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: getFileTypeFromMimeType(file),
        size: file.size,
        url: URL.createObjectURL(file) // In real app, this would be the uploaded URL
      }));
      
      const totalSize = processedFiles.reduce((sum, f) => sum + f.size, 0);
      const category = generateCreativeCategory(spaceId);
      const creativeType = determineCreativeType(processedFiles);
      const thumbnail = generateThumbnailForFiles(processedFiles);
      const tags = generateTags(category, processedFiles);
      
      // Create a new creative entry
      const newCreative: Creative = {
        id: generateUniqueId(),
        title: `${space.name} Assets - ${new Date().toLocaleDateString()}`,
        description: `Batch uploaded files for ${space.name}. Contains ${files.length} files including ${processedFiles.map(f => f.type).join(', ')} content.`,
        thumbnail,
        type: creativeType,
        status: 'draft',
        category,
        tags,
        createdDate: new Date().toISOString().split('T')[0],
        lastModified: new Date().toISOString().split('T')[0],
        createdBy: 'Current User', // In real app, this would be the actual user
        fileCount: files.length,
        size: formatFileSize(totalSize),
        campaigns: 0,
        vettingStatus: { total: 0, approved: 0, pending: 0 },
        files: processedFiles,
        source: 'batch-upload'
      };
      
      newCreatives.push(newCreative);
    });
    
    // Add new creatives to the beginning of the list
    setCreatives(prev => [...newCreatives, ...prev]);
    setShowBatchUpload(false);
    
    // Show success message
    const totalFiles = uploadData.reduce((sum, data) => sum + data.files.length, 0);
    toast.success(`Successfully created ${newCreatives.length} creative${newCreatives.length > 1 ? 's' : ''} from ${totalFiles} files!`);
    
  }, [fileSpaces]);

  const handleViewCreative = (creativeId: string) => {
    setSelectedCreative(creativeId);
    setViewMode('details');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <FileImage className="w-4 h-4" />;
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'mixed':
        return <Palette className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'image':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'video':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'mixed':
        return 'text-purple-600 bg-purple-50 border-purple-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getVettingStatusSummary = (vettingStatus?: { total: number; approved: number; pending: number }) => {
    if (!vettingStatus || vettingStatus.total === 0) {
      return { text: 'No vetting', color: 'text-gray-500' };
    }
    
    if (vettingStatus.approved === vettingStatus.total) {
      return { text: 'All approved', color: 'text-green-600' };
    }
    
    if (vettingStatus.pending > 0) {
      return { text: `${vettingStatus.pending} pending`, color: 'text-yellow-600' };
    }
    
    return { text: `${vettingStatus.approved}/${vettingStatus.total} approved`, color: 'text-blue-600' };
  };

  const getSourceBadge = (source?: string) => {
    switch (source) {
      case 'batch-upload':
        return (
          <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
            <Upload className="w-3 h-3 mr-1" />
            Batch Upload
          </Badge>
        );
      case 'manual':
        return (
          <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
            Manual Upload
          </Badge>
        );
      default:
        return null;
    }
  };

  const filteredCreatives = creatives.filter(creative => {
    const matchesSearch = creative.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         creative.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         creative.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || creative.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || creative.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const totalCreatives = creatives.length;
  const activeCreatives = creatives.filter(c => c.status === 'active').length;
  const totalFiles = creatives.reduce((sum, c) => sum + c.fileCount, 0);
  const batchUploadCreatives = creatives.filter(c => c.source === 'batch-upload').length;

  if (viewMode === 'upload') {
    return (
      <CreativeUpload 
        onBack={() => setViewMode('dashboard')} 
        onCreativeCreated={handleCreativeCreated}
      />
    );
  }

  if (viewMode === 'details') {
    return <CreativeDetails onBack={() => setViewMode('dashboard')} />;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Creative Assets</h1>
          <p className="text-muted-foreground">
            Manage your creative materials and apply for regulatory vetting
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" onClick={() => setShowBatchUpload(true)}>
            <Upload className="w-4 h-4 mr-2" />
            Batch Upload
          </Button>
          <Button onClick={() => setViewMode('upload')}>
            <Plus className="w-4 h-4 mr-2" />
            Upload Creative
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Creatives</CardTitle>
            <Palette className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{totalCreatives}</div>
            <p className="text-xs text-muted-foreground">
              {activeCreatives} active campaigns
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Files</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{totalFiles}</div>
            <p className="text-xs text-muted-foreground">
              Across all creatives
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Batch Uploads</CardTitle>
            <Upload className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{batchUploadCreatives}</div>
            <p className="text-xs text-muted-foreground">
              Created from batch uploads
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vetting Status</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {creatives.reduce((sum, c) => sum + (c.vettingStatus?.approved || 0), 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Approved for publication
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search creatives..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-80"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Advertising">Advertising</SelectItem>
              <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
              <SelectItem value="Brand & Identity">Brand & Identity</SelectItem>
              <SelectItem value="Media Production">Media Production</SelectItem>
              <SelectItem value="Compliance">Compliance</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant={viewType === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewType('grid')}
          >
            <Grid3X3 className="w-4 h-4" />
          </Button>
          <Button
            variant={viewType === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewType('list')}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Creative Grid/List */}
      {viewType === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCreatives.map((creative) => {
            const vettingSummary = getVettingStatusSummary(creative.vettingStatus);
            
            return (
              <Card key={creative.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <ImageWithFallback
                    src={creative.thumbnail}
                    alt={creative.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 right-3 flex items-center space-x-2">
                    <Badge className={getStatusColor(creative.status)}>
                      {creative.status.charAt(0).toUpperCase() + creative.status.slice(1)}
                    </Badge>
                  </div>
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <div className={`p-1 rounded border ${getTypeColor(creative.type)}`}>
                      {getTypeIcon(creative.type)}
                    </div>
                    {getSourceBadge(creative.source)}
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-medium line-clamp-1">{creative.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                        {creative.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{creative.category}</span>
                      <span className="font-medium">{creative.fileCount} files</span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{creative.createdBy}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{creative.createdDate}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Shield className="w-3 h-3" />
                        <span className={`text-xs ${vettingSummary.color}`}>
                          {vettingSummary.text}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Target className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {creative.campaigns} campaigns
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {creative.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {creative.tags.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{creative.tags.length - 2}
                        </Badge>
                      )}
                    </div>

                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleViewCreative(creative.id)}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share className="w-3 h-3" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <MoreHorizontal className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {filteredCreatives.map((creative) => {
                const vettingSummary = getVettingStatusSummary(creative.vettingStatus);
                
                return (
                  <div key={creative.id} className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <ImageWithFallback
                        src={creative.thumbnail}
                        alt={creative.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <h3 className="font-medium">{creative.title}</h3>
                            {getSourceBadge(creative.source)}
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={getStatusColor(creative.status)}>
                              {creative.status.charAt(0).toUpperCase() + creative.status.slice(1)}
                            </Badge>
                            <div className={`p-1 rounded border ${getTypeColor(creative.type)}`}>
                              {getTypeIcon(creative.type)}
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                          {creative.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                            <span>{creative.category}</span>
                            <span>{creative.fileCount} files</span>
                            <span>{creative.size}</span>
                            <span className={vettingSummary.color}>
                              <Shield className="w-3 h-3 inline mr-1" />
                              {vettingSummary.text}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleViewCreative(creative.id)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Share className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {filteredCreatives.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4">
            <Palette className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">No creatives found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery || statusFilter !== 'all' || categoryFilter !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Get started by uploading your first creative'
            }
          </p>
          <div className="flex items-center justify-center space-x-3">
            <Button variant="outline" onClick={() => setShowBatchUpload(true)}>
              <Upload className="w-4 h-4 mr-2" />
              Batch Upload
            </Button>
            <Button onClick={() => setViewMode('upload')}>
              <Plus className="w-4 h-4 mr-2" />
              Upload Creative
            </Button>
          </div>
        </div>
      )}

      {/* Batch Upload Modal */}
      <BatchUploadModal
        isOpen={showBatchUpload}
        onClose={() => setShowBatchUpload(false)}
        fileSpaces={fileSpaces}
        onBatchUpload={handleBatchUpload}
      />
    </div>
  );
}