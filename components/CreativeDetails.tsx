import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { VettingApplicationModal } from './VettingApplicationModal';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  ChevronLeft,
  Download,
  Share,
  Eye,
  Edit,
  MoreHorizontal,
  Calendar,
  User,
  FileText,
  Image as ImageIcon,
  Video,
  Clock,
  CheckCircle,
  AlertTriangle,
  Shield,
  Globe,
  Target,
  BarChart3,
  Settings,
  Trash2
} from 'lucide-react';

interface CreativeDetailsProps {
  onBack?: () => void;
}

interface CreativeFile {
  id: string;
  name: string;
  type: 'image' | 'video' | 'document';
  size: string;
  format: string;
  dimensions?: string;
  duration?: string;
  uploadDate: string;
  url: string;
}

interface VettingStatus {
  id: string;
  regulatoryBody: string;
  country: string;
  status: 'not-applied' | 'pending' | 'approved' | 'rejected' | 'expired';
  applicationDate?: string;
  approvalDate?: string;
  expiryDate?: string;
  certificateId?: string;
  notes?: string;
}

export function CreativeDetails({ onBack }: CreativeDetailsProps) {
  const [showVettingModal, setShowVettingModal] = useState(false);
  
  // Mock creative data
  const creative = {
    id: 'CRV-001',
    title: 'Tesla Model 3 Launch Campaign',
    description: 'Premium electric vehicle campaign targeting urban professionals with dynamic visuals showcasing sustainability and innovation.',
    status: 'active',
    category: 'Automotive',
    tags: ['Electric Vehicle', 'Luxury', 'Sustainability', 'Innovation'],
    createdDate: '2024-07-15',
    lastModified: '2024-07-20',
    createdBy: 'Sarah Johnson',
    approvedBy: 'Michael Chen',
    thumbnail: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop',
    campaignId: 'CAMP-001',
    campaignName: 'Tesla Q3 Launch'
  };

  const files: CreativeFile[] = [
    {
      id: 'file-1',
      name: 'tesla-billboard-primary.jpg',
      type: 'image',
      size: '2.4 MB',
      format: 'JPEG',
      dimensions: '3000×2000',
      uploadDate: '2024-07-15',
      url: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop'
    },
    {
      id: 'file-2',
      name: 'tesla-commercial-30s.mp4',
      type: 'video',
      size: '45.2 MB',
      format: 'MP4',
      dimensions: '1920×1080',
      duration: '30s',
      uploadDate: '2024-07-15',
      url: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop'
    },
    {
      id: 'file-3',
      name: 'tesla-brand-guidelines.pdf',
      type: 'document',
      size: '1.8 MB',
      format: 'PDF',
      uploadDate: '2024-07-15',
      url: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop'
    },
    {
      id: 'file-4',
      name: 'tesla-billboard-variant.jpg',
      type: 'image',
      size: '2.1 MB',
      format: 'JPEG',
      dimensions: '3000×2000',
      uploadDate: '2024-07-16',
      url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop'
    }
  ];

  const vettingStatuses: VettingStatus[] = [
    {
      id: 'vetting-1',
      regulatoryBody: 'APCON',
      country: 'Nigeria',
      status: 'approved',
      applicationDate: '2024-07-16',
      approvalDate: '2024-07-18',
      expiryDate: '2025-07-18',
      certificateId: 'CERT-APCON-2024-078',
      notes: 'Approved for outdoor advertising across Nigeria'
    },
    {
      id: 'vetting-2',
      regulatoryBody: 'ARB',
      country: 'South Africa',
      status: 'pending',
      applicationDate: '2024-07-17',
      notes: 'Under review - additional documentation requested'
    },
    {
      id: 'vetting-3',
      regulatoryBody: 'AGG',
      country: 'Ghana',
      status: 'not-applied'
    }
  ];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-4 h-4" />;
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'document':
        return <FileText className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getFileTypeColor = (type: string) => {
    switch (type) {
      case 'image':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'video':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'document':
        return 'text-orange-600 bg-orange-50 border-orange-200';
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

  const getVettingStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'pending':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'rejected':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'expired':
        return 'text-gray-600 bg-gray-50 border-gray-200';
      case 'not-applied':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getVettingStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'rejected':
        return <AlertTriangle className="w-4 h-4" />;
      case 'expired':
        return <AlertTriangle className="w-4 h-4" />;
      case 'not-applied':
        return <Shield className="w-4 h-4" />;
      default:
        return <Shield className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">{creative.title}</h1>
            <p className="text-sm text-muted-foreground">
              Creative ID: {creative.id} • Campaign: {creative.campaignName}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Badge className={getStatusColor(creative.status)}>
            {creative.status.charAt(0).toUpperCase() + creative.status.slice(1)}
          </Badge>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download All
          </Button>
          <Button variant="outline" size="sm">
            <Share className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button size="sm">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Creative Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="w-4 h-4" />
                <span>Creative Preview</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={creative.thumbnail}
                  alt={creative.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                {creative.description}
              </p>
            </CardContent>
          </Card>

          {/* Files */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-4 h-4" />
                  <span>Creative Files ({files.length})</span>
                </CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                    <div className={`p-2 rounded border ${getFileTypeColor(file.type)}`}>
                      {getFileIcon(file.type)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{file.name}</h4>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                        <span>{file.format} • {file.size}</span>
                        {file.dimensions && <span>{file.dimensions}</span>}
                        {file.duration && <span>{file.duration}</span>}
                        <span>Uploaded {file.uploadDate}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Vetting Status */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-4 h-4" />
                  <span>Regulatory Vetting Status</span>
                </CardTitle>
                <Button 
                  onClick={() => setShowVettingModal(true)}
                  className="bg-blue-600 hover:bg-blue-700"
                  size="sm"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Apply for Vetting
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {vettingStatuses.map((vetting) => (
                  <Card key={vetting.id} className="border-l-4 border-l-blue-500">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className={`p-2 rounded border ${getVettingStatusColor(vetting.status)}`}>
                            {getVettingStatusIcon(vetting.status)}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-medium">{vetting.regulatoryBody}</h4>
                              <Badge variant="outline" className="text-xs">{vetting.country}</Badge>
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Status: <span className="capitalize">{vetting.status.replace('-', ' ')}</span>
                            </div>
                            {vetting.notes && (
                              <p className="text-xs text-muted-foreground mt-1">{vetting.notes}</p>
                            )}
                            
                            {/* Status-specific details */}
                            {vetting.status === 'approved' && (
                              <div className="mt-2 space-y-1 text-xs">
                                <div>Certificate ID: <span className="font-medium">{vetting.certificateId}</span></div>
                                <div>Approved: {vetting.approvalDate}</div>
                                <div>Expires: {vetting.expiryDate}</div>
                              </div>
                            )}
                            
                            {vetting.status === 'pending' && vetting.applicationDate && (
                              <div className="mt-2 text-xs">
                                Applied: {vetting.applicationDate}
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {vetting.status === 'approved' && (
                            <Button variant="outline" size="sm">
                              <Download className="w-3 h-3 mr-1" />
                              Certificate
                            </Button>
                          )}
                          {vetting.status === 'not-applied' && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setShowVettingModal(true)}
                            >
                              Apply Now
                            </Button>
                          )}
                          {vetting.status === 'pending' && (
                            <Button variant="outline" size="sm">
                              Track Status
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Shield className="w-4 h-4 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900">Why Regulatory Vetting?</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      Regulatory vetting ensures your advertisements comply with local advertising standards and laws across African markets. 
                      This is often required before campaigns can go live in many countries.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Creative Information */}
          <Card>
            <CardHeader>
              <CardTitle>Creative Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm text-muted-foreground">Category</Label>
                <p className="font-medium">{creative.category}</p>
              </div>
              
              <div>
                <Label className="text-sm text-muted-foreground">Created</Label>
                <div className="flex items-center space-x-2 mt-1">
                  <Calendar className="w-3 h-3 text-muted-foreground" />
                  <span className="text-sm">{creative.createdDate}</span>
                </div>
              </div>
              
              <div>
                <Label className="text-sm text-muted-foreground">Last Modified</Label>
                <div className="flex items-center space-x-2 mt-1">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-sm">{creative.lastModified}</span>
                </div>
              </div>
              
              <div>
                <Label className="text-sm text-muted-foreground">Created By</Label>
                <div className="flex items-center space-x-2 mt-1">
                  <User className="w-3 h-3 text-muted-foreground" />
                  <span className="text-sm">{creative.createdBy}</span>
                </div>
              </div>
              
              <div>
                <Label className="text-sm text-muted-foreground">Approved By</Label>
                <div className="flex items-center space-x-2 mt-1">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                  <span className="text-sm">{creative.approvedBy}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card>
            <CardHeader>
              <CardTitle>Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {creative.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4" />
                <span>Usage Analytics</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm">Campaigns Used</span>
                <span className="font-medium">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Total Impressions</span>
                <span className="font-medium">2.4M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Downloads</span>
                <span className="font-medium">127</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Shares</span>
                <span className="font-medium">45</span>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Target className="w-4 h-4 mr-2" />
                Use in Campaign
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" />
                Duplicate
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Share className="w-4 h-4 mr-2" />
                Share Link
              </Button>
              <Separator />
              <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Creative
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Vetting Application Modal */}
      <VettingApplicationModal
        isOpen={showVettingModal}
        onClose={() => setShowVettingModal(false)}
        creativeId={creative.id}
        creativeTitle={creative.title}
        creativePreview={creative.thumbnail}
      />
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={className}>{children}</label>;
}