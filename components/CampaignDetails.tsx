import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { VettingDetailsPage } from './VettingDetailsPage';
import { PrintingPaymentPage } from './PrintingPaymentPage';
import { PrintingDetailsPage } from './PrintingDetailsPage';
import { InteractiveMediaMap } from './InteractiveMediaMap';
import { MediaDetailsAnalytics } from './MediaDetailsAnalytics';
import { PremiumAnalyticsPanel } from './PremiumAnalyticsPanel';
import { RealTimeImpressionTracker } from './RealTimeImpressionTracker';
import { useSharedData, Campaign } from '../hooks/useSharedData';
import { toast } from 'sonner@2.0.3';
import { 
  ChevronLeft, 
  Calendar, 
  Eye, 
  CheckCircle, 
  Clock, 
  Download,
  Edit,
  Trash2,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  AlertCircle,
  Rocket,
  MapPinIcon,
  DollarSign,
  Users,
  Star,
  TrendingUp,
  Activity,
  Target,
  BarChart3,
  Bookmark,
  Share,
  Filter,
  Play,
  Printer,
  Wrench,
  Upload,
  FileText,
  CheckCircle2,
  Truck,
  ExternalLink,
  Monitor,
  Settings,
  Zap,
  AlertTriangle,
  Timer,
  User
} from 'lucide-react';
import teslaCreativeImage from 'figma:asset/fdb45faec1324dc7140fa089a107fd04eb661168.png';
import highwayDigitalBillboard from 'figma:asset/3c8ee456433e71b3c765e2065b0c0864f667f487.png';

interface CampaignDetailsProps {
  campaign: any; // Legacy prop for backward compatibility
  onBack: () => void;
  onCampaignUpdate?: (campaign: any) => void;
  onViewVettingDetails?: () => void;
  onViewPrintingDetails?: () => void;
  onViewInstallationDetails?: () => void;
}

export function CampaignDetails({
  campaign: legacyCampaign,
  onBack,
  onCampaignUpdate,
  onViewVettingDetails,
  onViewPrintingDetails,
  onViewInstallationDetails
}: CampaignDetailsProps) {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [description, setDescription] = useState('');
  const [showVettingDetails, setShowVettingDetails] = useState(false);
  const [showPrintingPayment, setShowPrintingPayment] = useState(false);
  const [showPrintingDetails, setShowPrintingDetails] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<any>(null);

  // Use shared data context to get real campaign data
  const { campaigns, getCampaignsByBuyer } = useSharedData();
  
  // Find the real campaign data if we have a campaign ID
  const realCampaign: Campaign | null = campaigns.find(c => c.id === legacyCampaign?.id) || null;
  
  // Use real campaign data if available, otherwise fall back to legacy data
  const currentCampaign = realCampaign || legacyCampaign;

  useEffect(() => {
    if (currentCampaign) {
      setDescription(currentCampaign.description || 'No description available.');
    }
  }, [currentCampaign]);

  const handleSaveDescription = () => {
    if (onCampaignUpdate && currentCampaign) {
      onCampaignUpdate({
        ...currentCampaign,
        description
      });
      setIsEditingDescription(false);
      toast.success('Campaign description updated successfully!');
    }
  };

  // Calculate progress based on real campaign status
  const getProgressPercentage = (status: Campaign['status']) => {
    const progressMap = {
      'created': 10,
      'approved': 20,
      'printing': 40,
      'printed': 60,
      'installing': 80,
      'installed': 90,
      'active': 100,
      'completed': 100,
      'paused': 85,
      'cancelled': 0
    };
    
    return progressMap[status] || 0;
  };

  // Get stage completion status
  const getStageStatus = (stage: string, campaign: Campaign) => {
    switch (stage) {
      case 'vetted':
        return campaign.creative.vettingStatus === 'approved';
      case 'printing':
        return campaign.production.printingStatus === 'completed' || 
               !campaign.production.printingRequired;
      case 'installing':
        return campaign.production.installationStatus === 'completed';
      case 'live':
        return ['active', 'completed'].includes(campaign.status);
      default:
        return false;
    }
  };

  // Get stage current status
  const getStageCurrentStatus = (stage: string, campaign: Campaign) => {
    switch (stage) {
      case 'printing':
        if (!campaign.production.printingRequired) return 'not-required';
        return campaign.production.printingStatus;
      case 'installing':
        return campaign.production.installationStatus;
      case 'live':
        return campaign.status === 'active' ? 'active' : 
               campaign.status === 'completed' ? 'completed' : 'pending';
      default:
        return 'completed';
    }
  };

  // Get production timeline details
  const getProductionTimeline = () => {
    if (!realCampaign) return [];

    const timeline = [];

    // Vetting stage
    timeline.push({
      stage: 'Creative Approved',
      status: 'completed',
      date: realCampaign.creative.vettingDetails?.approvedDate,
      details: `Approved by ${realCampaign.creative.vettingDetails?.approvedBy}`,
      icon: CheckCircle2,
      color: 'text-green-600'
    });

    // Printing stage
    if (realCampaign.production.printingRequired) {
      const printingStatus = realCampaign.production.printingStatus;
      timeline.push({
        stage: 'Printing Process',
        status: printingStatus,
        date: printingStatus !== 'not-started' ? realCampaign.production.startedAt : null,
        details: `Operator: ${realCampaign.production.printingOperator || 'Not assigned'}`,
        icon: Printer,
        color: printingStatus === 'completed' ? 'text-green-600' : 
               printingStatus === 'in-progress' ? 'text-orange-600' : 'text-gray-400'
      });
    }

    // Installation/Setup stage
    const installationStatus = realCampaign.production.installationStatus;
    const isDigital = realCampaign.mediaSpace.type.includes('Digital');
    
    timeline.push({
      stage: isDigital ? 'Digital Setup' : 'Installation',
      status: installationStatus,
      date: installationStatus !== 'not-started' ? realCampaign.production.startedAt : null,
      details: `Operator: ${realCampaign.production.installationOperator || 'Not assigned'}`,
      icon: isDigital ? Monitor : Truck,
      color: installationStatus === 'completed' ? 'text-green-600' : 
             installationStatus === 'in-progress' ? 'text-blue-600' : 'text-gray-400'
    });

    // Live stage
    timeline.push({
      stage: 'Campaign Live',
      status: realCampaign.status === 'active' || realCampaign.status === 'completed' ? 'active' : 'pending',
      date: realCampaign.status === 'active' ? realCampaign.production.completedAt : null,
      details: realCampaign.status === 'active' ? 'Campaign is now running' : 'Waiting for setup completion',
      icon: Zap,
      color: realCampaign.status === 'active' || realCampaign.status === 'completed' ? 'text-green-600' : 'text-gray-400'
    });

    return timeline;
  };

  // Legacy support - create campaign-like object if we don't have real data
  const campaignData = realCampaign || {
    id: legacyCampaign?.id || 'legacy-campaign',
    name: legacyCampaign?.name || 'Legacy Campaign',
    status: legacyCampaign?.status || 'draft',
    budget: legacyCampaign?.budget || 0,
    spent: legacyCampaign?.spent || 0,
    impressions: legacyCampaign?.impressions || 0,
    mediaSpace: {
      title: legacyCampaign?.board || 'Media Space',
      type: legacyCampaign?.type === 'digital' ? 'Digital Billboard' : 'Static Billboard',
      owner: {
        company: 'Media Owner Company'
      }
    },
    creative: {
      vettingStatus: 'approved',
      vettingDetails: {
        approvedBy: 'APCON Nigeria',
        approvedDate: new Date().toISOString()
      }
    },
    production: {
      printingRequired: legacyCampaign?.type !== 'digital',
      installationRequired: true,
      printingStatus: 'not-started',
      installationStatus: 'not-started',
      printingOperator: 'Not assigned',
      installationOperator: 'Not assigned'
    },
    schedule: {
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  };

  const getStatusText = (status: string) => {
    const statusMap = {
      'created': 'Created',
      'approved': 'Approved',
      'printing': 'Printing',
      'printed': 'Printed',
      'installing': 'Installing',
      'installed': 'Installed', 
      'active': 'Live',
      'completed': 'Completed',
      'paused': 'Paused',
      'cancelled': 'Cancelled',
      'draft': 'Draft'
    };
    
    return statusMap[status as keyof typeof statusMap] || status;
  };

  const progressPercentage = realCampaign ? getProgressPercentage(realCampaign.status) : 
                           legacyCampaign?.status === 'draft' ? 25 : 
                           legacyCampaign?.status === 'printing' ? 50 : 
                           ['printed', 'installing'].includes(legacyCampaign?.status) ? 75 : 100;

  // Mock data for legacy support
  const campaignMediaData = {
    mediaSpaceCount: 1,
    performanceScore: 8.5
  };

  if (showVettingDetails) {
    return (
      <VettingDetailsPage
        onBack={() => setShowVettingDetails(false)}
        campaignData={currentCampaign}
      />
    );
  }

  if (showPrintingPayment) {
    return (
      <PrintingPaymentPage
        onBack={() => setShowPrintingPayment(false)}
        campaignData={currentCampaign}
      />
    );
  }

  if (showPrintingDetails) {
    return (
      <PrintingDetailsPage
        onBack={() => setShowPrintingDetails(false)}
        campaignData={currentCampaign}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-background border-b z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack} className="p-2">
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-semibold">{campaignData.name}</h1>
                <div className="flex items-center space-x-4 mt-1">
                  <Badge variant={campaignData.status === 'active' ? 'default' : 'secondary'}>
                    {getStatusText(campaignData.status)}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Campaign ID: #{campaignData.id}
                  </span>
                  {realCampaign && (
                    <span className="text-sm text-muted-foreground">
                      Running on {realCampaign.mediaSpace.owner.company}'s media
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="media">Media Spaces</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Campaign Progress Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Activity className="w-5 h-5" />
                      <span>Campaign Progress</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Progress Overview */}
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-blue-900">Overall Progress</h4>
                        <span className="text-sm font-medium text-blue-700">{progressPercentage}% Complete</span>
                      </div>
                      <Progress value={progressPercentage} className="h-2 mb-3" />
                      
                      {realCampaign && (
                        <div className="text-sm text-blue-800">
                          {realCampaign.status === 'printing' && (
                            <div className="flex items-center space-x-2">
                              <Timer className="w-4 h-4" />
                              <span>Production in progress by {realCampaign.mediaSpace.owner.company}</span>
                            </div>
                          )}
                          {realCampaign.status === 'printed' && (
                            <div className="flex items-center space-x-2">
                              <Wrench className="w-4 h-4" />
                              <span>Ready for installation - waiting for {realCampaign.mediaSpace.owner.company}</span>
                            </div>
                          )}
                          {realCampaign.status === 'installing' && (
                            <div className="flex items-center space-x-2">
                              <Settings className="w-4 h-4" />
                              <span>Installation in progress by {realCampaign.mediaSpace.owner.company}</span>
                            </div>
                          )}
                          {realCampaign.status === 'active' && (
                            <div className="flex items-center space-x-2">
                              <Zap className="w-4 h-4" />
                              <span>Campaign is now live and running!</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Production Timeline */}
                    {realCampaign && (
                      <div>
                        <h4 className="font-medium mb-4">Production Timeline</h4>
                        <div className="space-y-4">
                          {getProductionTimeline().map((item, index) => {
                            const IconComponent = item.icon;
                            return (
                              <div key={index} className="flex items-start space-x-4 p-4 rounded-lg border">
                                <div className={`p-2 rounded-full ${
                                  item.status === 'completed' || item.status === 'active' ? 'bg-green-100' :
                                  item.status === 'in-progress' ? 'bg-orange-100' :
                                  'bg-gray-100'
                                }`}>
                                  <IconComponent className={`w-4 h-4 ${item.color}`} />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <h5 className="font-medium">{item.stage}</h5>
                                    <Badge 
                                      variant={
                                        item.status === 'completed' || item.status === 'active' ? 'default' :
                                        item.status === 'in-progress' ? 'secondary' :
                                        'outline'
                                      }
                                      className="text-xs"
                                    >
                                      {item.status === 'not-started' ? 'Pending' :
                                       item.status === 'in-progress' ? 'In Progress' :
                                       item.status === 'completed' ? 'Completed' :
                                       item.status === 'active' ? 'Live' :
                                       item.status === 'not-required' ? 'Not Required' :
                                       item.status}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground mt-1">{item.details}</p>
                                  {item.date && (
                                    <p className="text-xs text-muted-foreground mt-1">
                                      {new Date(item.date).toLocaleString()}
                                    </p>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Legacy Progress Steps for non-real campaigns */}
                    {!realCampaign && (
                      <div>
                        <h3 className="text-base font-medium mb-4">Campaign Progress</h3>
                        <div className="space-y-6">
                          {/* Progress Bar */}
                          <div className="relative">
                            <div className="flex justify-between text-sm text-muted-foreground mb-2">
                              <span>Vetted</span>
                              <span>Printing</span>
                              <span>Installing</span>
                              <span>Live</span>
                            </div>
                            <div className="relative bg-gray-200 rounded-full h-2">
                              <div 
                                className="absolute top-0 left-0 h-2 bg-blue-600 rounded-full transition-all duration-300"
                                style={{ width: `${progressPercentage}%` }}
                              />
                            </div>
                          </div>
                          
                          {/* Progress Steps with Actions */}
                          <div className="grid grid-cols-4 gap-4">
                            {/* Vetted Stage */}
                            <div className="flex flex-col items-center space-y-3">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                                ['draft', 'printing', 'printed', 'installing', 'installed', 'completed'].includes(currentCampaign.status) 
                                  ? 'bg-blue-600 border-blue-600 text-white' 
                                  : 'bg-white border-gray-300 text-gray-400'
                              }`}>
                                <CheckCircle2 className="w-6 h-6" />
                              </div>
                              <span className="text-sm text-center font-medium">Vetted</span>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="text-xs px-2 py-1 h-7"
                                onClick={() => setShowVettingDetails(true)}
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                View Details
                              </Button>
                            </div>
                            
                            {/* Printing Stage */}
                            <div className="flex flex-col items-center space-y-3">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                                ['printing', 'printed', 'installing', 'installed', 'completed'].includes(currentCampaign.status)
                                  ? 'bg-blue-600 border-blue-600 text-white' 
                                  : currentCampaign.status === 'draft'
                                  ? 'bg-blue-100 border-blue-300 text-blue-600'
                                  : 'bg-white border-gray-300 text-gray-400'
                              }`}>
                                <Printer className="w-6 h-6" />
                              </div>
                              <span className="text-sm text-center font-medium">Printing</span>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="text-xs px-2 py-1 h-7"
                                onClick={() => {
                                  if (currentCampaign.status === 'draft') {
                                    setShowPrintingPayment(true);
                                  } else {
                                    setShowPrintingDetails(true);
                                  }
                                }}
                                disabled={!['draft', 'printing', 'printed', 'installing', 'installed', 'completed'].includes(currentCampaign.status)}
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                {currentCampaign.status === 'draft' ? 'Start Process' : 'View Details'}
                              </Button>
                            </div>
                            
                            {/* Installing Stage */}
                            <div className="flex flex-col items-center space-y-3">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                                ['installing', 'installed', 'completed'].includes(currentCampaign.status)
                                  ? 'bg-blue-600 border-blue-600 text-white' 
                                  : ['printing', 'printed'].includes(currentCampaign.status)
                                  ? 'bg-blue-100 border-blue-300 text-blue-600'
                                  : 'bg-white border-gray-300 text-gray-400'
                              }`}>
                                <Truck className="w-6 h-6" />
                              </div>
                              <span className="text-sm text-center font-medium">Installing</span>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="text-xs px-2 py-1 h-7"
                                onClick={() => {
                                  if (onViewInstallationDetails) {
                                    onViewInstallationDetails();
                                  } else {
                                    toast.info('Installation details will be available during installation phase');
                                  }
                                }}
                                disabled={!['installing', 'installed', 'completed'].includes(currentCampaign.status)}
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                View Details
                              </Button>
                            </div>
                            
                            {/* Live Stage */}
                            <div className="flex flex-col items-center space-y-3">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                                currentCampaign.status === 'completed'
                                  ? 'bg-green-600 border-green-600 text-white' 
                                  : ['installing', 'installed'].includes(currentCampaign.status)
                                  ? 'bg-blue-100 border-blue-300 text-blue-600'
                                  : 'bg-white border-gray-300 text-gray-400'
                              }`}>
                                <CheckCircle className="w-6 h-6" />
                              </div>
                              <span className="text-sm text-center font-medium">Live</span>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="text-xs px-2 py-1 h-7"
                                disabled={currentCampaign.status !== 'completed'}
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
                        <div className="flex items-center justify-center mb-2">
                          <DollarSign className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="text-2xl text-blue-900">
                          ₦{(campaignData.budget || 0).toLocaleString()}
                        </div>
                        <div className="text-sm text-blue-600">Total Budget</div>
                      </div>
                      
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-100">
                        <div className="flex items-center justify-center mb-2">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="text-2xl text-green-900">
                          ₦{(campaignData.spent || 0).toLocaleString()}
                        </div>
                        <div className="text-sm text-green-600">Amount Spent</div>
                      </div>
                      
                      <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-100">
                        <div className="flex items-center justify-center mb-2">
                          <Eye className="w-5 h-5 text-purple-600" />
                        </div>
                        <div className="text-2xl text-purple-900">
                          {(realCampaign?.performance.impressions || campaignData.impressions || 0).toLocaleString()}
                        </div>
                        <div className="text-sm text-purple-600">Impressions</div>
                      </div>
                      
                      <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-100">
                        <div className="flex items-center justify-center mb-2">
                          <Target className="w-5 h-5 text-orange-600" />
                        </div>
                        <div className="text-2xl text-orange-900">
                          {Math.round(((campaignData.spent || 0) / (campaignData.budget || 1)) * 100)}%
                        </div>
                        <div className="text-sm text-orange-600">Budget Used</div>
                      </div>
                    </div>

                    {/* Campaign Efficiency */}
                    <div>
                      <h3 className="text-base font-medium mb-4">Campaign Efficiency</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">Budget Utilization</span>
                            <span className="text-sm">
                              {Math.round(((campaignData.spent || 0) / (campaignData.budget || 1)) * 100)}%
                            </span>
                          </div>
                          <Progress 
                            value={Math.round(((campaignData.spent || 0) / (campaignData.budget || 1)) * 100)} 
                            className="h-2"
                          />
                        </Card>
                        
                        <Card className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">Campaign Progress</span>
                            <span className="text-sm">{progressPercentage}%</span>
                          </div>
                          <Progress 
                            value={progressPercentage} 
                            className="h-2"
                          />
                        </Card>
                      </div>
                    </div>

                    {/* Campaign Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-medium mb-3">Campaign Information</h4>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Campaign ID:</span>
                            <span className="font-medium">#{campaignData.id}</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Status:</span>
                            <Badge variant={campaignData.status === 'active' || campaignData.status === 'completed' ? 'default' : 'secondary'}>
                              {getStatusText(campaignData.status)}
                            </Badge>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Start Date:</span>
                            <span>
                              {realCampaign ? 
                                new Date(realCampaign.schedule.startDate).toLocaleDateString() : 
                                (campaignData.flightDate || 'N/A')
                              }
                            </span>
                          </div>
                          <div className="flex justify-between py-2">
                            <span className="text-muted-foreground">End Date:</span>
                            <span>
                              {realCampaign ? 
                                new Date(realCampaign.schedule.endDate).toLocaleDateString() : 
                                (campaignData.expiringDate || 'N/A')
                              }
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-medium mb-3">Media Information</h4>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Media Space:</span>
                            <span className="font-medium">
                              {realCampaign ? realCampaign.mediaSpace.title : (campaignData.board || 'N/A')}
                            </span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Type:</span>
                            <span className="capitalize">
                              {realCampaign ? realCampaign.mediaSpace.type : (campaignData.type || 'N/A')}
                            </span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-muted-foreground">Media Owner:</span>
                            <span>
                              {realCampaign ? realCampaign.mediaSpace.owner.company : 'N/A'}
                            </span>
                          </div>
                          <div className="flex justify-between py-2">
                            <span className="text-muted-foreground">Performance:</span>
                            <span className="text-green-600 font-medium">{campaignMediaData.performanceScore}/10</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium">Campaign Description</h4>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setIsEditingDescription(!isEditingDescription)}
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                      </div>
                      {isEditingDescription ? (
                        <div className="space-y-2">
                          <Textarea 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="min-h-20"
                          />
                          <div className="flex space-x-2">
                            <Button size="sm" onClick={handleSaveDescription}>Save</Button>
                            <Button size="sm" variant="outline" onClick={() => setIsEditingDescription(false)}>Cancel</Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          {description}
                        </p>
                      )}
                    </div>

                    {/* Campaign Features */}
                    {realCampaign && realCampaign.tags.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium mb-2">Campaign Tags</h4>
                        <div className="flex flex-wrap gap-2">
                          {realCampaign.tags.map((tag: string) => (
                            <Badge key={tag} variant="secondary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Creative Preview */}
                {realCampaign && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Campaign Creative</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <ImageWithFallback
                          src={realCampaign.creative.url}
                          alt={realCampaign.creative.name}
                          className="w-full h-32 object-cover rounded"
                        />
                        <div>
                          <h4 className="font-medium text-sm">{realCampaign.creative.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {realCampaign.creative.specifications.format} • 
                            {realCampaign.creative.specifications.width}×{realCampaign.creative.specifications.height}px
                          </p>
                          <Badge className="bg-green-100 text-green-800 text-xs mt-2">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            APCON Approved
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Media Owner Contact */}
                {realCampaign && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Media Owner</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-sm">{realCampaign.mediaSpace.owner.company}</h4>
                            <p className="text-xs text-muted-foreground">{realCampaign.mediaSpace.owner.name}</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Button variant="outline" size="sm" className="w-full text-xs">
                            <Phone className="w-3 h-3 mr-2" />
                            Contact Owner
                          </Button>
                          <Button variant="outline" size="sm" className="w-full text-xs">
                            <Mail className="w-3 h-3 mr-2" />
                            Send Message
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full text-xs justify-start">
                        <Download className="w-3 h-3 mr-2" />
                        Download Report
                      </Button>
                      <Button variant="outline" size="sm" className="w-full text-xs justify-start">
                        <FileText className="w-3 h-3 mr-2" />
                        View Contract
                      </Button>
                      <Button variant="outline" size="sm" className="w-full text-xs justify-start">
                        <BarChart3 className="w-3 h-3 mr-2" />
                        View Analytics
                      </Button>
                      {realCampaign?.status === 'active' && (
                        <Button variant="outline" size="sm" className="w-full text-xs justify-start">
                          <Pause className="w-3 h-3 mr-2" />
                          Pause Campaign
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="media" className="mt-6">
            <InteractiveMediaMap 
              selectedMedia={selectedMedia}
              onMediaSelect={setSelectedMedia}
            />
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            {realCampaign ? (
              <div className="space-y-6">
                <RealTimeImpressionTracker campaignId={realCampaign.id} />
                <PremiumAnalyticsPanel campaignData={realCampaign} />
              </div>
            ) : (
              <div className="text-center py-12">
                <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Analytics Not Available</h3>
                <p className="text-muted-foreground">
                  Analytics will be available once your campaign goes live.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <div className="max-w-2xl">
              <Card>
                <CardHeader>
                  <CardTitle>Campaign Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="text-sm font-medium mb-3">General Settings</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium">Campaign Name</label>
                        <Input value={campaignData.name} readOnly className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Priority</label>
                        <Select value={realCampaign?.priority || 'medium'}>
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low Priority</SelectItem>
                            <SelectItem value="medium">Medium Priority</SelectItem>
                            <SelectItem value="high">High Priority</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-3">Danger Zone</h4>
                    <div className="p-4 border border-red-200 rounded-lg">
                      <Button variant="destructive" size="sm">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete Campaign
                      </Button>
                      <p className="text-xs text-muted-foreground mt-2">
                        This action cannot be undone. This will permanently delete the campaign.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}