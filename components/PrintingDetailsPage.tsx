import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Download, ChevronLeft, ChevronRight, Camera, Video, CheckCircle, Clock, AlertCircle, Upload } from 'lucide-react';
import { useIsMobile } from './ui/use-mobile';
import { toast } from 'sonner@2.0.3';

interface PrintingDetailsPageProps {
  campaign: any;
  onBack: () => void;
  onComplete: () => void;
  onRequestProof?: (campaignId: string) => void;
  onSendProof?: () => void;
  accountType?: 'media-buyer' | 'media-owner';
  isInstallation?: boolean;
}

export function PrintingDetailsPage({ 
  campaign, 
  onBack, 
  onComplete, 
  onRequestProof,
  onSendProof,
  accountType = 'media-owner',
  isInstallation = false 
}: PrintingDetailsPageProps) {
  const [activeTab, setActiveTab] = useState('progress');
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [uploadingFiles, setUploadingFiles] = useState<string[]>([]);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const isMobile = useIsMobile();

  // Enhanced mock data based on workflow step
  const workflowData = {
    vendor: isInstallation ? 'InstallTech Pro Services' : 'PrintCraft Solutions',
    contact: isInstallation ? 'Mike Rodriguez' : 'Sarah Thompson',
    phone: isInstallation ? '+1 (555) 987-6543' : '+1 (555) 234-5678',
    email: isInstallation ? 'mike@installtech.com' : 'sarah@printcraft.com',
    cost: isInstallation ? 12000 : 8500,
    startDate: isInstallation ? '2024-12-15' : '2024-12-10',
    expectedCompletion: isInstallation ? '2024-12-15' : '2024-12-12',
    actualCompletion: isInstallation ? '2024-12-15' : '2024-12-12',
    status: campaign?.status === (isInstallation ? 'installing' : 'printing') ? 'in-progress' : 'completed',
    timeline: isInstallation ? [
      { step: 'Site Preparation', time: '08:00 AM', status: 'completed', details: 'Safety checks and equipment setup' },
      { step: 'Old Display Removal', time: '09:00 AM', status: 'completed', details: 'Careful removal of existing signage' },
      { step: 'New Installation', time: '10:30 AM', status: campaign?.status === 'installing' ? 'in-progress' : 'completed', details: 'Mounting and securing new display' },
      { step: 'Testing & Calibration', time: '02:00 PM', status: campaign?.status === 'installing' ? 'pending' : 'completed', details: 'Color calibration and functionality tests' },
      { step: 'Final Inspection', time: '03:30 PM', status: campaign?.status === 'installing' ? 'pending' : 'completed', details: 'Quality assurance and documentation' }
    ] : [
      { step: 'File Processing', time: '09:00 AM', status: 'completed', details: 'Color profile adjustment and resolution optimization' },
      { step: 'Material Preparation', time: '10:30 AM', status: 'completed', details: 'High-grade vinyl material cut to specifications' },
      { step: 'Printing Process', time: '11:00 AM', status: campaign?.status === 'printing' ? 'in-progress' : 'completed', details: 'Large format digital printing with UV-resistant inks' },
      { step: 'Quality Control', time: '02:00 PM', status: campaign?.status === 'printing' ? 'pending' : 'completed', details: 'Color accuracy check and defect inspection' },
      { step: 'Finishing & Packaging', time: '03:30 PM', status: campaign?.status === 'printing' ? 'pending' : 'completed', details: 'Lamination, trimming, and protective packaging' }
    ],
    images: [
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&h=600&fit=crop'
    ],
    documents: isInstallation ? [
      'Installation_Plan.pdf',
      'Safety_Checklist.pdf', 
      'Equipment_Specifications.pdf',
      'Completion_Certificate.pdf'
    ] : [
      'Print_Specifications.pdf',
      'Color_Profile.pdf',
      'Quality_Report.pdf',
      'Material_Certificate.pdf'
    ]
  };

  const handleFileUpload = (fileName: string) => {
    setUploadingFiles(prev => [...prev, fileName]);
    setUploadProgress(prev => ({ ...prev, [fileName]: 0 }));

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const currentProgress = prev[fileName] || 0;
        if (currentProgress >= 100) {
          clearInterval(interval);
          setUploadingFiles(prevFiles => prevFiles.filter(f => f !== fileName));
          toast.success(`${fileName} uploaded successfully`);
          return prev;
        }
        return { ...prev, [fileName]: currentProgress + 10 };
      });
    }, 200);
  };

  const handleRequestProof = () => {
    if (onRequestProof && campaign?.id) {
      onRequestProof(campaign.id);
      toast.success('Proof request sent to media owner');
    }
  };

  const handleSendProof = () => {
    if (onSendProof) {
      onSendProof();
    } else {
      toast.info('Send proof functionality will open proof submission modal');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'in-progress': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const openModal = (type: string, content?: any) => {
    setModalContent({ type, ...content });
    setShowModal(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % workflowData.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + workflowData.images.length) % workflowData.images.length);
  };

  const renderImageGallery = () => (
    <div className="relative">
      <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
        <ImageWithFallback
          src={workflowData.images[currentImageIndex]}
          alt={`${isInstallation ? 'Installation' : 'Printing'} process ${currentImageIndex + 1}`}
          className="w-full h-full object-cover"
        />
      </div>
      
      {workflowData.images.length > 1 && (
        <>
          <Button
            variant="outline"
            size="sm"
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
            onClick={prevImage}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
            onClick={nextImage}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
          
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {workflowData.images.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Campaign
              </Button>
              <div>
                <h1 className="text-xl sm:text-2xl">
                  {isInstallation ? 'Installation' : 'Printing'} Details
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Track the progress of your {isInstallation ? 'installation' : 'printing'} workflow
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Status-based action buttons */}
              {workflowData.status === 'completed' && (
                <>
                  {accountType === 'media-owner' ? (
                    <Button onClick={handleSendProof} variant="outline">
                      <Camera className="w-4 h-4 mr-2" />
                      Send Proof
                    </Button>
                  ) : (
                    <Button onClick={handleRequestProof} variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Request Proof
                    </Button>
                  )}
                </>
              )}
              
              {workflowData.status === 'in-progress' && (
                <Button onClick={onComplete}>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark as Completed
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'progress', label: 'Progress', icon: Clock },
              { id: 'gallery', label: 'Gallery', icon: Camera },
              { id: 'documents', label: 'Documents', icon: Download }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="text-sm">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'progress' && (
              <div className="space-y-6">
                {/* Status Overview */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium">
                      {isInstallation ? 'Installation' : 'Printing'} Overview
                    </h3>
                    <Badge className={getStatusColor(workflowData.status)}>
                      {workflowData.status === 'in-progress' ? 'In Progress' : 'Completed'}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-medium">{workflowData.vendor}</div>
                      <div className="text-sm text-muted-foreground">Vendor</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-medium">${workflowData.cost.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Total Cost</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-medium">
                        {new Date(workflowData.expectedCompletion).toLocaleDateString()}
                      </div>
                      <div className="text-sm text-muted-foreground">Expected Completion</div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="border-t pt-4">
                    <h4 className="text-sm font-medium mb-3">Contact Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Contact Person</div>
                        <div className="font-medium">{workflowData.contact}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Phone</div>
                        <div className="font-medium">{workflowData.phone}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Email</div>
                        <div className="font-medium">{workflowData.email}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Started</div>
                        <div className="font-medium">{new Date(workflowData.startDate).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Timeline */}
                <Card className="p-6">
                  <h3 className="text-lg font-medium mb-6">
                    {isInstallation ? 'Installation' : 'Printing'} Timeline
                  </h3>
                  <div className="space-y-6">
                    {workflowData.timeline.map((item, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                          item.status === 'completed' 
                            ? 'bg-green-100 border-green-500 text-green-600' 
                            : item.status === 'in-progress'
                            ? 'bg-blue-100 border-blue-500 text-blue-600'
                            : 'bg-gray-100 border-gray-300 text-gray-400'
                        }`}>
                          {item.status === 'completed' ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <Clock className="w-4 h-4" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium">{item.step}</h4>
                            <span className="text-sm text-muted-foreground">{item.time}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.details}</p>
                          {item.status === 'in-progress' && (
                            <div className="mt-2">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                              </div>
                              <p className="text-xs text-blue-600 mt-1">In progress...</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'gallery' && (
              <Card className="p-6">
                <h3 className="text-lg font-medium mb-6">
                  {isInstallation ? 'Installation' : 'Printing'} Gallery
                </h3>
                {renderImageGallery()}
                <div className="mt-4 text-center">
                  <p className="text-sm text-muted-foreground">
                    {currentImageIndex + 1} of {workflowData.images.length} images
                  </p>
                </div>
              </Card>
            )}

            {activeTab === 'documents' && (
              <Card className="p-6">
                <h3 className="text-lg font-medium mb-6">
                  {isInstallation ? 'Installation' : 'Printing'} Documents
                </h3>
                <div className="space-y-3">
                  {workflowData.documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Download className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="font-medium">{doc}</span>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleFileUpload(doc)}
                        disabled={uploadingFiles.includes(doc)}
                      >
                        {uploadingFiles.includes(doc) ? (
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                            <span>{uploadProgress[doc] || 0}%</span>
                          </div>
                        ) : (
                          <Download className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Campaign Info */}
            <Card className="p-6">
              <h3 className="font-medium mb-4">Campaign Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Campaign:</span>
                  <span className="font-medium">{campaign?.name || 'Tesla Model S Launch'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant="secondary">
                    {campaign?.status === (isInstallation ? 'installing' : 'printing') ? 'In Progress' : 'Completed'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Start Date:</span>
                  <span>{campaign?.flightDate || 'Dec 15, 2024'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">End Date:</span>
                  <span>{campaign?.expiringDate || 'Mar 15, 2025'}</span>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="font-medium mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => openModal('contact')}
                >
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Contact {isInstallation ? 'Installation' : 'Printing'} Team
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => openModal('timeline')}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  View Full Timeline
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => openModal('gallery')}
                >
                  <Camera className="w-4 h-4 mr-2" />
                  View All Photos
                </Button>
              </div>
            </Card>

            {/* Status Summary */}
            <Card className="p-6">
              <h3 className="font-medium mb-4">Status Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Progress</span>
                  <span className="text-sm font-medium">
                    {workflowData.status === 'completed' ? '100%' : '60%'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                    style={{ width: workflowData.status === 'completed' ? '100%' : '60%' }}
                  ></div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {workflowData.status === 'completed' 
                    ? `${isInstallation ? 'Installation' : 'Printing'} completed successfully`
                    : `${isInstallation ? 'Installation' : 'Printing'} in progress`
                  }
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {modalContent?.type === 'contact' && `Contact ${isInstallation ? 'Installation' : 'Printing'} Team`}
              {modalContent?.type === 'timeline' && 'Full Timeline'}
              {modalContent?.type === 'gallery' && 'Photo Gallery'}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            {modalContent?.type === 'contact' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Contact Person</label>
                    <p className="text-lg">{workflowData.contact}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Phone</label>
                    <p className="text-lg">{workflowData.phone}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <p className="text-lg">{workflowData.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Company</label>
                    <p className="text-lg">{workflowData.vendor}</p>
                  </div>
                </div>
                <div className="flex space-x-3 pt-4">
                  <Button className="flex-1">Call Now</Button>
                  <Button variant="outline" className="flex-1">Send Email</Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}