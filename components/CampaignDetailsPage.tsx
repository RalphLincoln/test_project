import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription } from './ui/alert';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip
} from 'recharts';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Eye, 
  Users, 
  BarChart3, 
  Play, 
  CheckCircle,
  AlertCircle,
  Upload,
  FileText,
  Download,
  Clock,
  DollarSign,
  Target,
  TrendingUp,
  Printer,
  Truck,
  CheckCircle2,
  Image as ImageIcon,
  Phone,
  Mail,
  ExternalLink,
  Plus,
  Camera,
  Activity,
  MousePointer,
  Zap,
  Brain,
  Smartphone,
  Globe,
  ShoppingBag,
  Star,
  Info
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useIsMobile } from './ui/use-mobile';
import teslaCreativeImage from 'figma:asset/fdb45faec1324dc7140fa089a107fd04eb661168.png';
import highwayDigitalBillboard from 'figma:asset/3c8ee456433e71b3c765e2065b0c0864f667f487.png';
import { toast } from 'sonner@2.0.3';
import { 
  getCampaignProgress, 
  getProgressBarWidth, 
  getWorkflowStageStatus, 
  getWorkflowStageState,
  getCampaignProgressText,
  getStatusColor,
  getStatusText,
  type CampaignStatus 
} from '../utils/campaignProgress';

interface CampaignDetailsPageProps {
  campaign: any;
  accountType: 'media-buyer' | 'media-owner';
  onBack: () => void;
  onStartPrinting?: () => void;
  onStartInstallation?: () => void;
  onMarkCompleted?: () => void;
  onProofOfPerformance?: () => void;
  onLaunchPrinting?: () => void;  
  onViewPrintingDetails?: () => void;
  onViewInstallationDetails?: () => void;
  onRequestProof?: (campaignId: string) => void;
}

export function CampaignDetailsPage({ 
  campaign, 
  accountType,
  onBack, 
  onStartPrinting,
  onStartInstallation,
  onMarkCompleted,
  onProofOfPerformance,
  onLaunchPrinting,
  onViewPrintingDetails,
  onViewInstallationDetails,
  onRequestProof
}: CampaignDetailsPageProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [showContactModal, setShowContactModal] = useState(false);
  const [showRequestProofDialog, setShowRequestProofDialog] = useState(false);
  const isMobile = useIsMobile();

  // AI-Insights state
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
  const [activeInsightsTab, setActiveInsightsTab] = useState('gaze-detection');
  const [isPremium, setIsPremium] = useState(true);

  // Mock data for AI insights
  const gazeData = [
    { time: '00:00', totalPass: 120, gazed: 45 },
    { time: '06:00', totalPass: 89, gazed: 38 },
    { time: '12:00', totalPass: 156, gazed: 72 },
    { time: '18:00', totalPass: 203, gazed: 98 },
    { time: '24:00', totalPass: 145, gazed: 61 }
  ];

  const enrichedDemographics = {
    ageGroups: [
      { age: '18-24', percentage: 28, income: '$35K-50K', interests: ['Tech', 'Gaming', 'Fashion'] },
      { age: '25-34', percentage: 35, income: '$50K-75K', interests: ['Cars', 'Travel', 'Fitness'] },
      { age: '35-44', percentage: 22, income: '$75K-100K', interests: ['Business', 'Family', 'Home'] },
      { age: '45-54', percentage: 15, income: '$100K+', interests: ['Investment', 'Luxury', 'Health'] }
    ],
    lifestyleSegments: [
      { segment: 'Urban Professionals', size: 45, engagement: 2.3 },
      { segment: 'Tech Enthusiasts', size: 28, engagement: 3.1 },
      { segment: 'Family Oriented', size: 18, engagement: 1.8 },
      { segment: 'Luxury Consumers', size: 9, engagement: 4.2 }
    ]
  };

  const attributionData = [
    {
      type: 'Website Visits',
      description: 'Direct traffic to campaign landing page',
      lift: 42.5,
      confidence: 95,
      baseline: 1200,
      exposed: 1710
    },
    {
      type: 'Brand Search',
      description: 'Searches for brand terms',
      lift: 28.3,
      confidence: 88,
      baseline: 450,
      exposed: 577
    },
    {
      type: 'Store Visits',
      description: 'Physical store location visits',
      lift: 15.7,
      confidence: 82,
      baseline: 890,
      exposed: 1030
    }
  ];

  const competitiveData = [
    { metric: 'Gaze Rate', ourPerformance: 42.3, marketAverage: 31.5, benchmark: 'Industry Leader' },
    { metric: 'Attention Duration', ourPerformance: 2.8, marketAverage: 2.1, benchmark: 'Above Average' },
    { metric: 'Brand Recall', ourPerformance: 68, marketAverage: 52, benchmark: 'Top Quartile' },
    { metric: 'Purchase Intent', ourPerformance: 34, marketAverage: 28, benchmark: 'Above Average' }
  ];

  // Premium Feature wrapper component
  const PremiumFeature = ({ children, locked = false }: { children: React.ReactNode; locked?: boolean }) => {
    if (locked) {
      return (
        <div className="relative">
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg mx-auto mb-3 flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-medium mb-1">Premium Feature</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Upgrade to access advanced AI analytics
              </p>
              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600">
                Upgrade Now
              </Button>
            </div>
          </div>
          <div className="filter blur-sm">
            {children}
          </div>
        </div>
      );
    }
    return <>{children}</>;
  };

  const handleRequestProof = () => {
    if (onRequestProof && campaign?.id) {
      onRequestProof(campaign.id);
      setShowRequestProofDialog(false);
      toast.success('Proof request sent to media owner');
    }
  };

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

  // Get campaign status as typed value
  const campaignStatus = campaign.status as CampaignStatus;
  const workflowStages = getWorkflowStageStatus(campaignStatus);
  const currentProgress = getCampaignProgress(campaignStatus);

  const getMainActionButtons = () => {
    if (!campaign) return [];
    
    const buttons = [];
    
    if (accountType === 'media-owner') {
      // Media Owner Actions
      switch (campaign.status) {
        case 'draft':
          buttons.push({
            label: 'Start Printing Process',
            action: () => onLaunchPrinting?.(),
            icon: Printer,
            variant: 'default' as const,
            primary: true
          });
          break;
          
        case 'printing':
          buttons.push({
            label: 'Complete Printing',
            action: () => onStartPrinting?.(),
            icon: CheckCircle2,
            variant: 'default' as const,
            primary: true
          });
          break;
          
        case 'printed':
          buttons.push({
            label: 'Start Installation',
            action: () => onStartInstallation?.(),
            icon: Truck,
            variant: 'default' as const,
            primary: true
          });
          break;
          
        case 'installing':
          buttons.push({
            label: 'Complete Installation',
            action: () => onMarkCompleted?.(),
            icon: CheckCircle2,
            variant: 'default' as const,
            primary: true
          });
          break;
          
        case 'installed':
        case 'completed':
        case 'active':
        case 'live':
          // Always show Send Proof button for media owners when campaign is installed or completed
          // Also show if proof has been requested
          if (!campaign.proofSubmitted || campaign.proofRequested) {
            buttons.push({
              label: campaign.proofRequested ? 'Send Requested Proof' : 'Send Proof',
              action: () => onProofOfPerformance?.(),
              icon: Camera,
              variant: 'default' as const,
              primary: true,
              className: campaign.proofRequested ? 'bg-orange-600 hover:bg-orange-700' : ''
            });
          }
          
          if (campaign.proofSubmitted && !campaign.proofRequested) {
            buttons.push({
              label: 'Proof Submitted',
              action: () => {},
              icon: CheckCircle,
              variant: 'outline' as const,
              primary: false,
              disabled: true
            });
          }
          break;
          
        default:
          break;
      }
    } else if (accountType === 'media-buyer') {
      // Media Buyer Actions
      switch (campaign.status) {
        case 'installed':
        case 'completed':
        case 'active':
        case 'live':
          // Media buyers can request proof when campaign is installed or completed
          if (!campaign.proofRequested && !campaign.proofSubmitted) {
            buttons.push({
              label: 'Request Proof',
              action: () => setShowRequestProofDialog(true),
              icon: Upload,
              variant: 'default' as const,
              primary: true,
              className: 'bg-blue-600 hover:bg-blue-700'
            });
          } else if (campaign.proofRequested && !campaign.proofSubmitted) {
            buttons.push({
              label: 'Proof Requested',
              action: () => {},
              icon: Clock,
              variant: 'outline' as const,
              primary: false,
              disabled: true
            });
          } else if (campaign.proofSubmitted) {
            buttons.push({
              label: 'View Proof',
              action: () => {
                // Handle viewing submitted proof
                toast.info('Opening proof viewer...');
              },
              icon: Eye,
              variant: 'outline' as const,
              primary: false
            });
          }
          break;
          
        default:
          // No actions available for other statuses for media buyers
          break;
      }
    }
    
    return buttons;
  };

  // Media Buyer specific overview content
  const renderMediaBuyerOverview = () => (
    <CardContent className="space-y-6">
      {/* Request Proof Section - Show for campaigns that are installed/active */}
      {['installed', 'completed', 'active', 'live'].includes(campaignStatus) && (
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Camera className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-blue-900">Campaign Performance Proof</h3>
                <div className="text-sm text-blue-700 mt-1">
                  {!campaign.proofRequested && !campaign.proofSubmitted && (
                    <p>Request proof of performance from the media owner to verify your campaign is live and performing as expected.</p>
                  )}
                  {campaign.proofRequested && !campaign.proofSubmitted && (
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <p>Proof request sent. Waiting for media owner to submit proof.</p>
                    </div>
                  )}
                  {campaign.proofSubmitted && (
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <p>Proof received from media owner. Campaign verification complete.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex flex-col space-y-2">
              {getMainActionButtons().map((button, index) => {
                const Icon = button.icon;
                return (
                  <Button
                    key={index}
                    variant={button.variant}
                    size="sm"
                    onClick={button.action}
                    disabled={button.disabled}
                    className={button.className}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {button.label}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Campaign Status Tracking */}
      <div>
        <h3 className="text-base font-medium mb-4">Campaign Status</h3>
        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="relative">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Creative Approved</span>
              <span>In Production</span>
              <span>Live</span>
              <span>Completed</span>
            </div>
            <div className="relative bg-gray-200 rounded-full h-2">
              <div 
                className="absolute top-0 left-0 h-2 bg-blue-600 rounded-full transition-all duration-300"
                style={{ width: getProgressBarWidth(campaignStatus) }}
              />
            </div>
          </div>
          
          {/* Status Steps - Read-only for Media Buyers */}
          <div className="grid grid-cols-4 gap-4">
            {/* Creative Approved */}
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                workflowStages.vetted
                  ? 'bg-green-600 border-green-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-400'
              }`}>
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <span className="text-sm text-center">Creative Approved</span>
              <div className="text-xs text-center text-muted-foreground">
                {workflowStages.vetted ? 'Completed' : 'Pending'}
              </div>
            </div>
            
            {/* In Production */}
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                workflowStages.printing
                  ? campaignStatus === 'printing' 
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-green-600 border-green-600 text-white'
                  : workflowStages.vetted
                  ? 'bg-blue-100 border-blue-300 text-blue-600'
                  : 'bg-white border-gray-300 text-gray-400'
              }`}>
                <Activity className="w-6 h-6" />
              </div>
              <span className="text-sm text-center">In Production</span>
              <div className="text-xs text-center text-muted-foreground">
                {workflowStages.printing 
                  ? (campaignStatus === 'printing' ? 'Printing' : 'Completed') 
                  : 'Waiting'}
              </div>
            </div>
            
            {/* Live */}
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                workflowStages.live
                  ? ['active', 'live', 'paused'].includes(campaignStatus)
                    ? 'bg-green-600 border-green-600 text-white'
                    : 'bg-orange-600 border-orange-600 text-white'
                  : workflowStages.installing
                  ? 'bg-blue-100 border-blue-300 text-blue-600'
                  : 'bg-white border-gray-300 text-gray-400'
              }`}>
                <Zap className="w-6 h-6" />
              </div>
              <span className="text-sm text-center">Live</span>
              <div className="text-xs text-center text-muted-foreground">
                {workflowStages.live
                  ? (['active', 'live'].includes(campaignStatus) ? 'Live' : 
                     campaignStatus === 'paused' ? 'Paused' : 'Ready')
                  : 'Pending'}
              </div>
            </div>
            
            {/* Completed */}
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                ['completed', 'expired'].includes(campaignStatus)
                  ? 'bg-green-600 border-green-600 text-white' 
                  : workflowStages.live
                  ? 'bg-blue-100 border-blue-300 text-blue-600'
                  : 'bg-white border-gray-300 text-gray-400'
              }`}>
                <CheckCircle className="w-6 h-6" />
              </div>
              <span className="text-sm text-center">Completed</span>
              <div className="text-xs text-center text-muted-foreground">
                {['completed', 'expired'].includes(campaignStatus) ? 'Finished' : 'In Progress'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Campaign Status Description */}
      <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${getStatusColor(campaignStatus)}`} />
          <div>
            <div className="text-sm font-medium text-blue-900">
              Current Status: {getStatusText(campaignStatus)}
            </div>
            <div className="text-xs text-blue-700 mt-1">
              {getCampaignProgressText(campaignStatus)}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div>
        <h3 className="text-base font-medium mb-4">Campaign Performance</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div className="flex items-center justify-center mb-2">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl text-blue-900">${(campaign.budget || 0).toLocaleString()}</div>
            <div className="text-sm text-blue-600">Total Budget</div>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-100">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-2xl text-green-900">${(campaign.spent || 0).toLocaleString()}</div>
            <div className="text-sm text-green-600">Amount Spent</div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-100">
            <div className="flex items-center justify-center mb-2">
              <Eye className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-2xl text-purple-900">{(campaign.impressions || 0).toLocaleString()}</div>
            <div className="text-sm text-purple-600">Impressions</div>
          </div>
          
          <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-100">
            <div className="flex items-center justify-center mb-2">
              <MousePointer className="w-5 h-5 text-orange-600" />
            </div>
            <div className="text-2xl text-orange-900">
              {campaign.budget ? ((campaign.impressions || 0) / campaign.budget * 1000).toFixed(1) : '0'}
            </div>
            <div className="text-sm text-orange-600">CPM</div>
          </div>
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
                {campaign.budget ? Math.round(((campaign.spent || 0) / campaign.budget) * 100) : 0}%
              </span>
            </div>
            <Progress 
              value={campaign.budget ? ((campaign.spent || 0) / campaign.budget) * 100 : 0} 
              className="h-2"
            />
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Campaign Progress</span>
              <span className="text-sm">{currentProgress}%</span>
            </div>
            <Progress value={currentProgress} className="h-2" />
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
              <span className="font-medium">#{campaign.id}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-muted-foreground">Status:</span>
              <Badge variant={['completed', 'active', 'live'].includes(campaignStatus) ? 'default' : 'secondary'}>
                {getStatusText(campaignStatus)}
              </Badge>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-muted-foreground">Start Date:</span>
              <span>{campaign.flightDate}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-muted-foreground">End Date:</span>
              <span>{campaign.expiringDate}</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-3">Media Information</h4>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-muted-foreground">Media Space:</span>
              <span className="font-medium">{campaign.board}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-muted-foreground">Type:</span>
              <span className="capitalize">{campaign.type || 'Static'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-muted-foreground">Size:</span>
              <span>32ft × 12ft</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-muted-foreground">Location:</span>
              <span>Highway Digital Display</span>
            </div>
          </div>
        </div>
      </div>
    </CardContent>
  );

  // Media Owner specific overview content (original with existing functionality)
  const renderMediaOwnerOverview = () => (
    <CardContent className="space-y-6">
      {/* Progress Tracking */}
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
                style={{ width: getProgressBarWidth(campaignStatus) }}
              />
            </div>
          </div>
          
          {/* Progress Steps with View Details Buttons */}
          <div className="grid grid-cols-4 gap-4">
            {/* Vetted Stage */}
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                workflowStages.vetted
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
                onClick={() => {
                  // Handle vetting details view
                  console.log('View vetting details');
                }}
              >
                <Eye className="w-3 h-3 mr-1" />
                View Details
              </Button>
            </div>
            
            {/* Printing Stage */}
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                workflowStages.printing
                  ? campaignStatus === 'printing'
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-blue-600 border-blue-600 text-white'
                  : workflowStages.vetted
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
                onClick={() => onViewPrintingDetails?.()}
                disabled={!workflowStages.printing}
              >
                <Eye className="w-3 h-3 mr-1" />
                View Details
              </Button>
            </div>
            
            {/* Installing Stage */}
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                workflowStages.installing
                  ? campaignStatus === 'installing'
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-blue-600 border-blue-600 text-white'
                  : workflowStages.printing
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
                onClick={() => onViewInstallationDetails?.()}
                disabled={!workflowStages.installing}
              >
                <Eye className="w-3 h-3 mr-1" />
                View Details
              </Button>
            </div>
            
            {/* Live Stage */}
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                workflowStages.live
                  ? 'bg-green-600 border-green-600 text-white' 
                  : workflowStages.installing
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
                onClick={() => {
                  // Handle campaign performance details
                  console.log('View campaign performance');
                }}
                disabled={!workflowStages.live}
              >
                <Eye className="w-3 h-3 mr-1" />
                View Details
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Campaign Status Description */}
      <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${getStatusColor(campaignStatus)}`} />
          <div>
            <div className="text-sm font-medium text-blue-900">
              Current Status: {getStatusText(campaignStatus)}
            </div>
            <div className="text-xs text-blue-700 mt-1">
              {getCampaignProgressText(campaignStatus)}
            </div>
          </div>
        </div>
      </div>

      {/* Rest of Media Owner overview remains the same but truncated for space */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
          <div className="flex items-center justify-center mb-2">
            <DollarSign className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-2xl text-blue-900">${(campaign.budget || 0).toLocaleString()}</div>
          <div className="text-sm text-blue-600">Campaign Budget</div>
        </div>
        
        <div className="text-center p-4 bg-green-50 rounded-lg border border-green-100">
          <div className="flex items-center justify-center mb-2">
            <Calendar className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-2xl text-green-900">{campaign.duration || '30'}</div>
          <div className="text-sm text-green-600">Days Duration</div>
        </div>
        
        <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-100">
          <div className="flex items-center justify-center mb-2">
            <MapPin className="w-5 h-5 text-purple-600" />
          </div>
          <div className="text-2xl text-purple-900">1</div>
          <div className="text-sm text-purple-600">Media Space</div>
        </div>
        
        <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-100">
          <div className="flex items-center justify-center mb-2">
            <Target className="w-5 h-5 text-orange-600" />
          </div>
          <div className="text-2xl text-orange-900">{currentProgress}%</div>
          <div className="text-sm text-orange-600">Progress</div>
        </div>
      </div>
    </CardContent>
  );

  const contactInfo = {
    name: "Sarah Johnson",
    role: "Campaign Manager",
    phone: "+1 (555) 123-4567",
    email: "sarah.johnson@mediacorp.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=60&h=60&fit=crop&crop=face"
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Campaigns
          </Button>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => setShowContactModal(true)}>
            <Phone className="w-4 h-4 mr-2" />
            Contact
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Campaign Header */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <ImageWithFallback
                src={teslaCreativeImage}
                alt="Tesla Model Y Campaign"
                className="w-16 h-16 rounded-lg object-cover border"
              />
              <div>
                <CardTitle className="text-xl">{campaign.name || 'Tesla Model Y Launch Campaign'}</CardTitle>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{campaign.flightDate} - {campaign.expiringDate}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{campaign.board || 'Highway Digital Display'}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Badge variant={['completed', 'active', 'live'].includes(campaignStatus) ? 'default' : 'secondary'}>
                {getStatusText(campaignStatus)}
              </Badge>
              
              {/* Main Action Buttons */}
              {getMainActionButtons().map((button, index) => {
                const Icon = button.icon;
                return (
                  <Button
                    key={index}
                    variant={button.variant}
                    onClick={button.action}
                    disabled={button.disabled}
                    className={button.className}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {button.label}
                  </Button>
                );
              })}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Request Proof Dialog */}
      <Dialog open={showRequestProofDialog} onOpenChange={setShowRequestProofDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Proof of Performance</DialogTitle>
            <DialogDescription>
              Request the media owner to provide proof that your campaign is live and performing as expected.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                The media owner will be notified to capture and send photo/video proof of your campaign installation and performance.
              </AlertDescription>
            </Alert>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowRequestProofDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleRequestProof}>
                <Upload className="w-4 h-4 mr-2" />
                Send Request
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Contact Modal */}
      <Dialog open={showContactModal} onOpenChange={setShowContactModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Contact Information</DialogTitle>
            <DialogDescription>
              Get in touch with the campaign team
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <ImageWithFallback
                src={contactInfo.avatar}
                alt={contactInfo.name}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <h3 className="font-medium">{contactInfo.name}</h3>
                <p className="text-sm text-muted-foreground">{contactInfo.role}</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{contactInfo.phone}</span>
                <Button variant="outline" size="sm">Call</Button>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{contactInfo.email}</span>
                <Button variant="outline" size="sm">Email</Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="creatives">Creatives</TabsTrigger>
          <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Overview</CardTitle>
            </CardHeader>
            {accountType === 'media-buyer' ? renderMediaBuyerOverview() : renderMediaOwnerOverview()}
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Performance Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Performance analytics coming soon...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="creatives">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Creatives</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Tesla Model Y Creative</h3>
                  <Badge variant="default">Approved</Badge>
                </div>
                <ImageWithFallback
                  src={teslaCreativeImage}
                  alt="Tesla Model Y Creative"
                  className="w-full max-w-md rounded-lg border"
                />
                <div className="text-sm text-muted-foreground">
                  <p>Dimensions: 1920 x 1080 pixels</p>
                  <p>Format: PNG</p>
                  <p>File size: 2.4 MB</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-insights">
          <div className="space-y-6">
            {/* Timeframe Selector */}
            <div className="flex justify-end">
              <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">24 Hours</SelectItem>
                  <SelectItem value="7d">7 Days</SelectItem>
                  <SelectItem value="30d">30 Days</SelectItem>
                  <SelectItem value="90d">90 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* AI Insights Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Gaze Detection Analytics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Eye className="w-5 h-5" />
                    <span>Gaze Detection Analytics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <PremiumFeature locked={!isPremium}>
                    <div className="space-y-4">
                      <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={gazeData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="totalPass" stroke="#8884d8" name="Total Passersby" />
                            <Line type="monotone" dataKey="gazed" stroke="#82ca9d" name="Gazed" />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-semibold text-blue-600">42.3%</div>
                          <div className="text-sm text-muted-foreground">Gaze Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-semibold text-green-600">2.8s</div>
                          <div className="text-sm text-muted-foreground">Avg. Attention</div>
                        </div>
                      </div>
                    </div>
                  </PremiumFeature>
                </CardContent>
              </Card>

              {/* Enriched Demographics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>Enriched Demographics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <PremiumFeature locked={!isPremium}>
                    <div className="space-y-4">
                      {enrichedDemographics.ageGroups.map((group, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>{group.age} ({group.income})</span>
                            <span>{group.percentage}%</span>
                          </div>
                          <Progress value={group.percentage} className="h-2" />
                          <div className="flex gap-1">
                            {group.interests.map((interest, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {interest}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </PremiumFeature>
                </CardContent>
              </Card>

              {/* Attribution Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Attribution Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <PremiumFeature locked={!isPremium}>
                    <div className="space-y-4">
                      {attributionData.map((item, index) => (
                        <div key={index} className="p-4 border rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="font-medium">{item.type}</h4>
                              <p className="text-sm text-muted-foreground">{item.description}</p>
                            </div>
                            <Badge variant="outline">
                              +{item.lift}%
                            </Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <div className="text-muted-foreground">Baseline</div>
                              <div className="font-medium">{item.baseline.toLocaleString()}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Exposed</div>
                              <div className="font-medium">{item.exposed.toLocaleString()}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Confidence</div>
                              <div className="font-medium">{item.confidence}%</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </PremiumFeature>
                </CardContent>
              </Card>

              {/* Competitive Benchmarking */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Star className="w-5 h-5" />
                    <span>Competitive Benchmarking</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <PremiumFeature locked={!isPremium}>
                    <div className="space-y-4">
                      {competitiveData.map((item, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between">
                            <span className="font-medium">{item.metric}</span>
                            <Badge variant="outline">{item.benchmark}</Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-muted-foreground">Your Performance</div>
                              <div className="text-lg font-semibold text-blue-600">
                                {typeof item.ourPerformance === 'number' && item.ourPerformance < 10 
                                  ? item.ourPerformance.toFixed(1) 
                                  : item.ourPerformance}
                                {item.metric.includes('Rate') || item.metric.includes('Recall') || item.metric.includes('Intent') ? '%' : 
                                 item.metric.includes('Duration') ? 's' : ''}
                              </div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Market Average</div>
                              <div className="text-lg font-semibold text-gray-600">
                                {typeof item.marketAverage === 'number' && item.marketAverage < 10 
                                  ? item.marketAverage.toFixed(1) 
                                  : item.marketAverage}
                                {item.metric.includes('Rate') || item.metric.includes('Recall') || item.metric.includes('Intent') ? '%' : 
                                 item.metric.includes('Duration') ? 's' : ''}
                              </div>
                            </div>
                          </div>
                          <Progress 
                            value={typeof item.ourPerformance === 'number' ? Math.min((item.ourPerformance / item.marketAverage) * 50, 100) : 50} 
                            className="h-2" 
                          />
                        </div>
                      ))}
                    </div>
                  </PremiumFeature>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}