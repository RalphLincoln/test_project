import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Clock, 
  Download,
  Upload,
  FileText,
  CheckCircle,
  Truck,
  AlertCircle,
  Camera,
  User,
  Phone,
  Building,
  Package
} from 'lucide-react';
import teslaCreativeImage from 'figma:asset/fdb45faec1324dc7140fa089a107fd04eb661168.png';
import highwayDigitalBillboard from 'figma:asset/3c8ee456433e71b3c765e2065b0c0864f667f487.png';

interface InstallationDetailsPageProps {
  campaign: any;
  onBack: () => void;
  onComplete: () => void;
  onRequestProof?: (campaignId: string) => void;
}

export function InstallationDetailsPage({ 
  campaign, 
  onBack, 
  onComplete,
  onRequestProof 
}: InstallationDetailsPageProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [uploadingProof, setUploadingProof] = useState(false);

  if (!campaign) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="p-6 text-center">
          <h2 className="text-lg mb-2">Campaign Not Found</h2>
          <p className="text-muted-foreground mb-4">The requested campaign could not be loaded.</p>
          <Button onClick={onBack}>Go Back</Button>
        </Card>
      </div>
    );
  }

  // Mock installation details - in real app this would come from campaign data
  const installationDetails = {
    vendor: 'InstallTech Services',
    contact: {
      name: 'Mike Rodriguez',
      phone: '+1 (555) 987-6543',
      email: 'mike.rodriguez@installtech.com'
    },
    cost: 12000,
    scheduledDate: '2024-12-15T08:00:00Z',
    estimatedCompletion: '2024-12-15T16:00:00Z',
    actualStartTime: campaign.status === 'installing' ? '2024-12-15T08:30:00Z' : null,
    status: campaign.status === 'installing' ? 'in-progress' : 
             campaign.status === 'installed' ? 'completed' : 'scheduled',
    equipment: ['Crane Truck', 'Safety Harness', 'Digital Display Unit', 'Mounting Hardware'],
    timeline: [
      { step: 'Site Preparation', time: '08:00 AM', status: 'completed', duration: '30 min' },
      { step: 'Equipment Setup', time: '08:30 AM', status: 'completed', duration: '45 min' },
      { step: 'Display Installation', time: '09:15 AM', status: campaign.status === 'installing' ? 'in-progress' : 'completed', duration: '2 hours' },
      { step: 'Testing & Calibration', time: '11:15 AM', status: campaign.status === 'installing' ? 'pending' : 'completed', duration: '45 min' },
      { step: 'Final Inspection', time: '12:00 PM', status: campaign.status === 'installing' ? 'pending' : 'completed', duration: '30 min' }
    ],
    photos: [
      highwayDigitalBillboard,
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop'
    ],
    documents: [
      'Installation_Plan.pdf',
      'Safety_Checklist.pdf',
      'Equipment_Specs.pdf',
      'Completion_Certificate.pdf'
    ]
  };

  const handleCompleteInstallation = () => {
    onComplete();
    toast.success('Installation marked as completed successfully!');
  };

  const handleUploadProof = () => {
    setUploadingProof(true);
    // Simulate upload delay
    setTimeout(() => {
      setUploadingProof(false);
      toast.success('Proof of installation uploaded successfully!');
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-blue-500';
      case 'pending': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'in-progress': return 'In Progress';
      case 'pending': return 'Pending';
      case 'scheduled': return 'Scheduled';
      default: return status;
    }
  };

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
                <h1 className="text-xl sm:text-2xl">Installation Details</h1>
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(installationDetails.status)}`} />
                    <span className="text-sm text-muted-foreground">{getStatusText(installationDetails.status)}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(installationDetails.scheduledDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {campaign.status === 'installing' && (
                <Button onClick={handleCompleteInstallation} className="bg-green-600 hover:bg-green-700">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark as Completed
                </Button>
              )}
              {campaign.status === 'installed' && (
                <Button 
                  onClick={handleUploadProof}
                  disabled={uploadingProof}
                  variant="outline"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  {uploadingProof ? 'Uploading...' : 'Upload Proof'}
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
              { id: 'overview', label: 'Overview', icon: Truck },
              { id: 'timeline', label: 'Timeline', icon: Clock },
              { id: 'photos', label: 'Photos', icon: Camera },
              { id: 'documents', label: 'Documents', icon: FileText }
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
          <div className="lg:col-span-2 space-y-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <>
                {/* Installation Status */}
                <Card>
                  <CardHeader>
                    <CardTitle>Installation Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Status Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
                        <div className="text-2xl text-blue-900">{getStatusText(installationDetails.status)}</div>
                        <div className="text-sm text-blue-600">Current Status</div>
                      </div>
                      
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-100">
                        <div className="text-2xl text-green-900">
                          {installationDetails.actualStartTime 
                            ? new Date(installationDetails.actualStartTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
                            : new Date(installationDetails.scheduledDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
                          }
                        </div>
                        <div className="text-sm text-green-600">
                          {installationDetails.actualStartTime ? 'Started At' : 'Scheduled Start'}
                        </div>
                      </div>
                      
                      <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-100">
                        <div className="text-2xl text-orange-900">
                          {new Date(installationDetails.estimatedCompletion).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                        <div className="text-sm text-orange-600">Est. Completion</div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-sm text-muted-foreground mb-2">
                        <span>Installation Progress</span>
                        <span>
                          {campaign.status === 'installing' ? '60%' : 
                           campaign.status === 'installed' ? '100%' : '0%'}
                        </span>
                      </div>
                      <Progress 
                        value={campaign.status === 'installing' ? 60 : 
                               campaign.status === 'installed' ? 100 : 0} 
                        className="h-3"
                      />
                    </div>

                    {/* Vendor Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-medium mb-3">Vendor Information</h4>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Company:</span>
                            <span className="font-medium">{installationDetails.vendor}</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Contact:</span>
                            <span>{installationDetails.contact.name}</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Phone:</span>
                            <span>{installationDetails.contact.phone}</span>
                          </div>
                          <div className="flex justify-between py-2">
                            <span className="text-muted-foreground">Email:</span>
                            <span>{installationDetails.contact.email}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-medium mb-3">Installation Details</h4>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Cost:</span>
                            <span className="font-medium">${installationDetails.cost.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Scheduled:</span>
                            <span>{new Date(installationDetails.scheduledDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Location:</span>
                            <span>Highway Digital Billboard</span>
                          </div>
                          <div className="flex justify-between py-2">
                            <span className="text-muted-foreground">Type:</span>
                            <span>Digital LED Display</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Equipment List */}
                    <div>
                      <h4 className="text-sm font-medium mb-3">Equipment & Tools</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {installationDetails.equipment.map((item, index) => (
                          <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                            <Package className="w-4 h-4 text-gray-600" />
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Timeline Tab */}
            {activeTab === 'timeline' && (
              <Card>
                <CardHeader>
                  <CardTitle>Installation Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {installationDetails.timeline.map((item, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                          item.status === 'completed' 
                            ? 'bg-green-600 border-green-600 text-white' 
                            : item.status === 'in-progress'
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-white border-gray-300 text-gray-400'
                        }`}>
                          {item.status === 'completed' ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : item.status === 'in-progress' ? (
                            <Clock className="w-4 h-4" />
                          ) : (
                            <Clock className="w-4 h-4" />
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-sm font-medium">{item.step}</h4>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-muted-foreground">{item.time}</span>
                              <Badge variant={
                                item.status === 'completed' ? 'default' :
                                item.status === 'in-progress' ? 'secondary' : 'outline'
                              }>
                                {getStatusText(item.status)}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Duration: {item.duration}
                          </p>
                          {item.status === 'in-progress' && (
                            <div className="mt-2">
                              <Progress value={45} className="h-2" />
                              <p className="text-xs text-blue-600 mt-1">In progress...</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Photos Tab */}
            {activeTab === 'photos' && (
              <Card>
                <CardHeader>
                  <CardTitle>Installation Photos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {installationDetails.photos.map((photo, index) => (
                      <div key={index} className="space-y-3">
                        <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                          <ImageWithFallback
                            src={photo}
                            alt={`Installation photo ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Photo {index + 1} - {campaign.status === 'installing' ? 'Progress' : 'Completion'} Documentation
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Documents Tab */}
            {activeTab === 'documents' && (
              <Card>
                <CardHeader>
                  <CardTitle>Installation Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {installationDetails.documents.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="w-5 h-5 text-gray-600" />
                          <span className="text-sm font-medium">{doc}</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Campaign Creative */}
            <Card>
              <CardHeader>
                <CardTitle>Campaign Creative</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
                  <ImageWithFallback
                    src={teslaCreativeImage}
                    alt="Campaign Creative"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-sm text-muted-foreground">
                  Tesla_Campaign_Creative.jpg
                </div>
              </CardContent>
            </Card>

            {/* Installation Location */}
            <Card>
              <CardHeader>
                <CardTitle>Installation Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4">
                  <ImageWithFallback
                    src={highwayDigitalBillboard}
                    alt="Installation Location"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Highway Digital Billboard</h4>
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>Highway 101, Digital Display Location</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Installation Team
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MapPin className="w-4 h-4 mr-2" />
                  View Location on Map
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Additional Files
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}