import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { CampaignCreation } from './CampaignCreation';
import { CampaignDetails } from './CampaignDetails';
import { CampaignLaunchModal } from './CampaignLaunchModal';
import { CampaignCreationWizard } from './CampaignCreationWizard';
import { useSharedData, Campaign } from '../hooks/useSharedData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import exampleImage from 'figma:asset/59f978c944077cfcbe4fc3a4778058de98640c3b.png';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal,
  Eye,
  Edit3,
  Trash2,
  Play,
  Pause,
  Calendar,
  MapPin,
  Monitor,
  Image as ImageIcon,
  Target,
  Activity,
  DollarSign,
  Users,
  TrendingUp,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';

interface CampaignDashboardProps {
  userRole?: 'media-buyer' | 'media-owner' | 'vetting-panel';
  currentUser?: {
    id: string;
    name: string;
    email: string;
    company: string;
    role: string;
  };
}

export function CampaignDashboard({ userRole = 'media-buyer', currentUser }: CampaignDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [showCreation, setShowCreation] = useState(false);
  const [showCreationWizard, setShowCreationWizard] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showLaunchModal, setShowLaunchModal] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [selectedMediaSpace, setSelectedMediaSpace] = useState<any>(null);
  const [isQuickLaunching, setIsQuickLaunching] = useState(false);

  const { 
    getCampaignsByBuyer, 
    getCampaignsByMediaOwner, 
    getAvailableMediaSpaces,
    updateCampaign,
    getPaidOrdersByBuyer,
    getOrdersByBuyer
  } = useSharedData();

  // Default user if not provided
  const user = currentUser || {
    id: 'BUYER-001',
    name: 'John Smith',
    email: 'john.smith@adagency.com',
    company: 'Premium Ad Agency',
    role: 'media-buyer'
  };

  // Get purchased media spaces count for display
  const getPurchasedMediaCount = () => {
    if (userRole !== 'media-buyer') return 0;
    
    const userPaidOrders = getPaidOrdersByBuyer(user.id);
    const userOrders = getOrdersByBuyer(user.id);
    const purchasedSpaces = new Set();
    
    userPaidOrders.forEach(paidOrder => {
      if (paidOrder.items) {
        paidOrder.items.forEach(item => {
          if (item.space) {
            purchasedSpaces.add(item.space.id);
          }
        });
      }
    });
    
    userOrders.forEach(order => {
      if (order.paymentStatus === 'paid' && order.mediaSpace) {
        purchasedSpaces.add(order.mediaSpace.id);
      }
    });
    
    return purchasedSpaces.size;
  };

  const purchasedMediaCount = getPurchasedMediaCount();

  // Get campaigns based on user role
  const campaigns = userRole === 'media-buyer' 
    ? getCampaignsByBuyer(user.id)
    : getCampaignsByMediaOwner(user.id);

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString()}`;
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`;
    }
    return num.toString();
  };

  const getStatusColor = (status: Campaign['status']) => {
    const statusConfig = {
      'created': 'bg-gray-100 text-gray-800',
      'approved': 'bg-green-100 text-green-800',
      'printing': 'bg-orange-100 text-orange-800',
      'printed': 'bg-blue-100 text-blue-800',
      'installing': 'bg-purple-100 text-purple-800',
      'installed': 'bg-green-100 text-green-800',
      'active': 'bg-green-100 text-green-800',
      'completed': 'bg-gray-100 text-gray-800',
      'paused': 'bg-yellow-100 text-yellow-800',
      'cancelled': 'bg-red-100 text-red-800'
    };
    
    return statusConfig[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusLabel = (status: Campaign['status']) => {
    const statusLabels = {
      'created': 'Created',
      'approved': 'Approved',
      'printing': 'Printing',
      'printed': 'Printed',
      'installing': 'Installing',
      'installed': 'Installed',
      'active': 'Live',
      'completed': 'Completed',
      'paused': 'Paused',
      'cancelled': 'Cancelled'
    };
    
    return statusLabels[status] || status;
  };

  const handleCampaignClick = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setShowDetails(true);
  };

  const handleQuickLaunch = async () => {
    setIsQuickLaunching(true);
    
    // Add a small delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));
    
    try {
      // Check if user has purchased media spaces first
      if (userRole === 'media-buyer') {
        const userPaidOrders = getPaidOrdersByBuyer(user.id);
        const userOrders = getOrdersByBuyer(user.id);
        
        // Get purchased media spaces
        const purchasedSpaces = new Map();
        
        // From paid orders
        userPaidOrders.forEach(paidOrder => {
          if (paidOrder.items) {
            paidOrder.items.forEach(item => {
              if (item.space && !purchasedSpaces.has(item.space.id)) {
                purchasedSpaces.set(item.space.id, {
                  ...item.space,
                  purchaseInfo: {
                    orderId: paidOrder.orderId,
                    purchaseDate: paidOrder.paymentDate,
                    duration: item.duration,
                    totalPrice: item.totalPrice,
                    paymentMethod: paidOrder.paymentMethod,
                    source: 'payment-system'
                  }
                });
              }
            });
          }
        });
        
        // From regular paid orders
        userOrders.forEach(order => {
          if (order.paymentStatus === 'paid' && order.mediaSpace && !purchasedSpaces.has(order.mediaSpace.id)) {
            purchasedSpaces.set(order.mediaSpace.id, {
              ...order.mediaSpace,
              purchaseInfo: {
                orderId: order.id,
                purchaseDate: order.updatedAt,
                duration: order.pricing.duration,
                totalPrice: order.pricing.total,
                paymentMethod: order.paymentMethod,
                source: 'order-system'
              }
            });
          }
        });
        
        const purchasedMediaSpaces = Array.from(purchasedSpaces.values());
        
        if (purchasedMediaSpaces.length === 0) {
          toast.info('Purchase media spaces first', {
            description: 'You need to purchase media spaces before creating campaigns. Visit the Location page to browse and purchase media spaces.'
          });
          return;
        }
        
        // Launch campaign wizard directly with purchased media
        toast.success('Quick Launch activated! 🚀', {
          description: `Found ${purchasedMediaSpaces.length} purchased media space${purchasedMediaSpaces.length > 1 ? 's' : ''} ready for campaigns.`
        });
        setShowCreationWizard(true);
        return;
      }
      
      // For media owners, use regular flow with available spaces
      const availableSpaces = getAvailableMediaSpaces();
      if (availableSpaces.length > 0) {
        setSelectedMediaSpace(availableSpaces[0]);
        setShowLaunchModal(true);
        toast.success('Quick Launch ready!', {
          description: 'Opening campaign launch modal with available media spaces.'
        });
      } else {
        toast.info('No available media spaces', {
          description: 'Add media spaces to your inventory to enable quick launch.'
        });
      }
    } catch (error) {
      console.error('Quick Launch error:', error);
      toast.error('Quick Launch failed', {
        description: 'Please try again or use the regular campaign creation flow.'
      });
    } finally {
      setIsQuickLaunching(false);
    }
  };

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         campaign.mediaSpace.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesTab = true;
    if (selectedTab === 'active') {
      matchesTab = ['active', 'approved', 'installed'].includes(campaign.status);
    } else if (selectedTab === 'production') {
      matchesTab = ['printing', 'printed', 'installing'].includes(campaign.status);
    } else if (selectedTab === 'completed') {
      matchesTab = campaign.status === 'completed';
    } else if (selectedTab === 'paused') {
      matchesTab = campaign.status === 'paused';
    } else if (selectedTab !== 'all') {
      matchesTab = campaign.status === selectedTab;
    }
    
    return matchesSearch && matchesTab;
  });

  const tabs = [
    { id: 'all', label: 'All Campaigns', count: campaigns.length },
    { id: 'active', label: 'Active', count: campaigns.filter(c => ['active', 'approved', 'installed'].includes(c.status)).length },
    { id: 'production', label: 'In Production', count: campaigns.filter(c => ['printing', 'printed', 'installing'].includes(c.status)).length },
    { id: 'completed', label: 'Completed', count: campaigns.filter(c => c.status === 'completed').length },
    { id: 'paused', label: 'Paused', count: campaigns.filter(c => c.status === 'paused').length }
  ];

  // Calculate summary statistics
  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);
  const totalImpressions = campaigns.reduce((sum, c) => sum + c.performance.impressions, 0);
  const activeCampaigns = campaigns.filter(c => ['active', 'approved', 'installed'].includes(c.status)).length;

  if (showDetails && selectedCampaign) {
    return (
      <CampaignDetails
        campaign={selectedCampaign}
        onBack={() => {
          setShowDetails(false);
          setSelectedCampaign(null);
        }}
        onCampaignUpdate={(updatedCampaign: any) => {
          updateCampaign(selectedCampaign.id, updatedCampaign);
        }}
      />
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">
            {userRole === 'media-buyer' ? 'My Campaigns' : 'Campaign Management'}
          </h1>
          <p className="text-muted-foreground">
            {userRole === 'media-buyer' 
              ? 'Manage and track your advertising campaigns'
              : 'Monitor campaigns running on your media spaces'
            }
          </p>
        </div>
        {userRole === 'media-buyer' && (
          <div className="flex items-center space-x-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="outline"
                    onClick={handleQuickLaunch}
                    disabled={isQuickLaunching || (userRole === 'media-buyer' && purchasedMediaCount === 0)}
                    className={`flex items-center space-x-2 relative ${
                      userRole === 'media-buyer' && purchasedMediaCount === 0
                        ? 'bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-200 hover:from-orange-100 hover:to-red-100 text-orange-700'
                    }`}
                  >
                    {isQuickLaunching ? (
                      <>
                        <div className="w-4 h-4 border-2 border-orange-600 border-t-transparent rounded-full animate-spin" />
                        <span>Launching...</span>
                      </>
                    ) : (
                      <>
                        <Target className="w-4 h-4" />
                        <span>Quick Launch</span>
                        {userRole === 'media-buyer' && purchasedMediaCount > 0 && (
                          <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 p-0 flex items-center justify-center">
                            {purchasedMediaCount}
                          </Badge>
                        )}
                      </>
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    {userRole === 'media-buyer' 
                      ? purchasedMediaCount > 0
                        ? `Quickly create a campaign using your ${purchasedMediaCount} purchased media space${purchasedMediaCount > 1 ? 's' : ''}`
                        : 'Purchase media spaces first to enable quick launch'
                      : 'Launch a campaign with available media inventory'
                    }
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <Button 
              className="bg-blue-600 hover:bg-blue-700 flex items-center space-x-2"
              onClick={() => setShowCreationWizard(true)}
            >
              <Plus className="w-4 h-4" />
              <span>Create Campaign</span>
            </Button>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Campaigns</p>
              <p className="text-2xl font-semibold">{campaigns.length}</p>
            </div>
            <Target className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-600">
              {activeCampaigns} active
            </span>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Budget</p>
              <p className="text-2xl font-semibold">{formatCurrency(totalBudget)}</p>
            </div>
            <DollarSign className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-muted-foreground">
              {formatCurrency(totalSpent)} spent
            </span>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Impressions</p>
              <p className="text-2xl font-semibold">{formatNumber(totalImpressions)}</p>
            </div>
            <Eye className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="mt-4 flex items-center text-sm">
            <Activity className="w-4 h-4 text-blue-500 mr-1" />
            <span className="text-blue-600">
              {campaigns.filter(c => c.performance.impressions > 0).length} performing
            </span>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Rate</p>
              <p className="text-2xl font-semibold">
                {campaigns.length > 0 ? Math.round((activeCampaigns / campaigns.length) * 100) : 0}%
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-muted-foreground">
              Campaign success rate
            </span>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search campaigns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id)}
            className={`px-4 py-2 rounded-md text-sm transition-colors whitespace-nowrap ${
              selectedTab === tab.id
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Campaign List */}
      <div className="space-y-4">
        {filteredCampaigns.map((campaign) => (
          <Card 
            key={campaign.id} 
            className="p-6 cursor-pointer hover:shadow-md transition-all"
            onClick={() => handleCampaignClick(campaign)}
          >
            <div className="flex items-center space-x-4">
              {/* Campaign Creative */}
              <div className="w-20 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                <ImageWithFallback
                  src={campaign.creative.url}
                  alt={campaign.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Campaign Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-lg">{campaign.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      <MapPin className="w-3 h-3 inline mr-1" />
                      {campaign.mediaSpace.title}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(campaign.status)}>
                      {getStatusLabel(campaign.status)}
                    </Badge>
                    <Badge variant="outline">
                      {campaign.mediaSpace.type.includes('Digital') ? 'Digital' : 'Static'}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 mt-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Budget</p>
                    <p className="font-medium">{formatCurrency(campaign.budget)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Duration</p>
                    <p className="font-medium">
                      {Math.ceil(
                        (new Date(campaign.schedule.endDate).getTime() - 
                         new Date(campaign.schedule.startDate).getTime()) / 
                        (1000 * 60 * 60 * 24)
                      )} days
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Impressions</p>
                    <p className="font-medium">{formatNumber(campaign.performance.impressions)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Priority</p>
                    <div className="flex items-center space-x-1">
                      <div className={`w-2 h-2 rounded-full ${
                        campaign.priority === 'high' ? 'bg-red-500' :
                        campaign.priority === 'medium' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`} />
                      <span className="font-medium capitalize">{campaign.priority}</span>
                    </div>
                  </div>
                </div>

                {/* Production Status for Media Buyers */}
                {userRole === 'media-buyer' && ['printing', 'printed', 'installing'].includes(campaign.status) && (
                  <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-900">
                        Production in Progress
                      </span>
                      <span className="text-sm text-blue-700">
                        {campaign.mediaSpace.owner.company} is handling{' '}
                        {campaign.status === 'printing' ? 'printing' :
                         campaign.status === 'printed' ? 'installation setup' :
                         'final installation'}
                      </span>
                    </div>
                  </div>
                )}

                {/* Tags */}
                {campaign.tags.length > 0 && (
                  <div className="flex items-center space-x-2 mt-3">
                    {campaign.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {campaign.tags.length > 3 && (
                      <span className="text-xs text-muted-foreground">
                        +{campaign.tags.length - 3} more
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredCampaigns.length === 0 && (
        <Card className="p-12 text-center">
          <Target className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg mb-2">No campaigns found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery 
              ? 'Try adjusting your search terms or filters'
              : userRole === 'media-buyer'
              ? 'Get started by creating your first campaign'
              : 'Campaigns will appear here when media buyers book your spaces'
            }
          </p>
          {userRole === 'media-buyer' && !searchQuery && (
            <Button 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => setShowCreationWizard(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Campaign
            </Button>
          )}
        </Card>
      )}

      {/* Campaign Creation Wizard */}
      <CampaignCreationWizard
        isOpen={showCreationWizard}
        onClose={() => setShowCreationWizard(false)}
        currentUser={user}
      />

      {/* Legacy Campaign Creation Modal */}
      {showCreation && (
        <CampaignCreation
          onClose={() => setShowCreation(false)}
          onCampaignSaved={(campaign: any) => {
            console.log('Campaign saved:', campaign);
            setShowCreation(false);
          }}
        />
      )}

      {/* Campaign Launch Modal */}
      {showLaunchModal && selectedMediaSpace && (
        <CampaignLaunchModal
          isOpen={showLaunchModal}
          onClose={() => {
            setShowLaunchModal(false);
            setSelectedMediaSpace(null);
          }}
          mediaSpace={selectedMediaSpace}
          currentUser={user}
        />
      )}
    </div>
  );
}