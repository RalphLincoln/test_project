import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Checkbox } from './ui/checkbox';
import { useSharedData, MediaSpace } from '../hooks/useSharedData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { format } from 'date-fns';
import { 
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  MapPin,
  Target,
  FileCheck,
  CheckCircle,
  AlertTriangle,
  Zap,
  Monitor,
  Printer,
  Settings,
  DollarSign,
  Eye,
  Star,
  Filter,
  Search,
  X,
  Palette,
  Image as ImageIcon,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

interface CampaignCreationWizardProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: {
    id: string;
    name: string;
    email: string;
    company: string;
    role: string;
  };
}

interface Creative {
  id: string;
  name: string;
  type: 'image' | 'video' | 'animation';
  url: string;
  specifications: {
    width: number;
    height: number;
    format: string;
    size: number;
  };
  vettingStatus: 'approved' | 'pending' | 'rejected';
  vettingDetails?: {
    approvedBy: string;
    approvedDate: string;
    certificate: string;
    expiryDate: string;
  };
  tags: string[];
  category: string;
}

interface CampaignFormData {
  // Basic Info
  name: string;
  description: string;
  category: string;
  tags: string[];
  priority: 'low' | 'medium' | 'high';
  
  // Creative & Media
  selectedCreative: Creative | null;
  selectedMediaSpaces: MediaSpace[];
  
  // Schedule
  startDate: Date | undefined;
  endDate: Date | undefined;
  flightHours: string;
  rotationDuration: string;
  
  // Budget
  totalBudget: number;
  maxBidPerSpace: number;
  
  // Targeting
  targetAudience: string[];
  geoTargeting: string[];
  
  // Advanced Settings
  autoOptimization: boolean;
  frequencyCapping: number;
  dayParting: string[];
}

// Mock vetted creatives
const mockVettedCreatives: Creative[] = [
  {
    id: 'CRT-001',
    name: 'Tesla Model Y Hero Visual',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&h=600&fit=crop',
    specifications: { width: 1920, height: 1080, format: 'JPEG', size: 2.5 },
    vettingStatus: 'approved',
    vettingDetails: {
      approvedBy: 'APCON Nigeria',
      approvedDate: '2024-07-25T10:00:00Z',
      certificate: 'APCON-2024-001',
      expiryDate: '2024-12-31T23:59:59Z'
    },
    tags: ['automotive', 'premium', 'electric'],
    category: 'Automotive'
  },
  {
    id: 'CRT-002',
    name: 'Nike Air Max Campaign',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&h=600&fit=crop',
    specifications: { width: 2880, height: 840, format: 'TIFF', size: 15.2 },
    vettingStatus: 'approved',
    vettingDetails: {
      approvedBy: 'APCON Nigeria',
      approvedDate: '2024-07-24T14:00:00Z',
      certificate: 'APCON-2024-002',
      expiryDate: '2024-12-31T23:59:59Z'
    },
    tags: ['sports', 'fashion', 'lifestyle'],
    category: 'Fashion & Lifestyle'
  },
  {
    id: 'CRT-003',
    name: 'Coca Cola Summer Refresh',
    type: 'video',
    url: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=1200&h=600&fit=crop',
    specifications: { width: 1920, height: 1080, format: 'MP4', size: 45.8 },
    vettingStatus: 'approved',
    vettingDetails: {
      approvedBy: 'APCON Nigeria',
      approvedDate: '2024-07-23T11:00:00Z',
      certificate: 'APCON-2024-003',
      expiryDate: '2024-12-31T23:59:59Z'
    },
    tags: ['beverage', 'summer', 'refreshing'],
    category: 'Food & Beverage'
  },
  {
    id: 'CRT-004',
    name: 'Samsung Galaxy S24 Launch',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&h=600&fit=crop',
    specifications: { width: 1920, height: 1080, format: 'PNG', size: 3.2 },
    vettingStatus: 'approved',
    vettingDetails: {
      approvedBy: 'APCON Nigeria',
      approvedDate: '2024-07-22T09:00:00Z',
      certificate: 'APCON-2024-004',
      expiryDate: '2024-12-31T23:59:59Z'
    },
    tags: ['technology', 'smartphone', 'innovation'],
    category: 'Technology'
  },
  {
    id: 'CRT-005',
    name: 'MTN 5G Network Campaign',
    type: 'animation',
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop',
    specifications: { width: 1920, height: 1080, format: 'GIF', size: 12.7 },
    vettingStatus: 'approved',
    vettingDetails: {
      approvedBy: 'APCON Nigeria',
      approvedDate: '2024-07-21T16:00:00Z',
      certificate: 'APCON-2024-005',
      expiryDate: '2024-12-31T23:59:59Z'
    },
    tags: ['telecommunications', '5g', 'connectivity'],
    category: 'Telecommunications'
  }
];

export function CampaignCreationWizard({ isOpen, onClose, currentUser }: CampaignCreationWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const { 
    getAvailableMediaSpaces, 
    createCampaign, 
    createOrder, 
    getPaidOrdersByBuyer,
    getOrdersByBuyer 
  } = useSharedData();
  
  // Get purchased media spaces from paid orders and regular orders
  const userPaidOrders = getPaidOrdersByBuyer(currentUser.id);
  const userOrders = getOrdersByBuyer(currentUser.id);
  
  // Extract purchased media spaces
  const purchasedMediaSpaces = React.useMemo(() => {
    const spaces = new Map();
    
    // From paid orders
    userPaidOrders.forEach(paidOrder => {
      if (paidOrder.items) {
        paidOrder.items.forEach(item => {
          if (item.space && !spaces.has(item.space.id)) {
            spaces.set(item.space.id, {
              ...item.space,
              purchaseInfo: {
                orderId: paidOrder.orderId,
                purchaseDate: paidOrder.paymentDate,
                duration: item.duration,
                startDate: item.startDate,
                endDate: item.endDate,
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
      if (order.paymentStatus === 'paid' && order.mediaSpace && !spaces.has(order.mediaSpace.id)) {
        spaces.set(order.mediaSpace.id, {
          ...order.mediaSpace,
          purchaseInfo: {
            orderId: order.id,
            purchaseDate: order.updatedAt,
            duration: order.pricing.duration,
            startDate: order.campaign?.startDate || order.createdAt,
            endDate: order.campaign?.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            totalPrice: order.pricing.total,
            paymentMethod: order.paymentMethod,
            source: 'order-system'
          }
        });
      }
    });
    
    return Array.from(spaces.values());
  }, [userPaidOrders, userOrders]);
  
  const availableMediaSpaces = getAvailableMediaSpaces();

  const [formData, setFormData] = useState<CampaignFormData>({
    name: '',
    description: '',
    category: '',
    tags: [],
    priority: 'medium',
    selectedCreative: null,
    selectedMediaSpaces: [],
    startDate: undefined,
    endDate: undefined,
    flightHours: '06:00 - 22:00',
    rotationDuration: '15',
    totalBudget: 0,
    maxBidPerSpace: 0,
    targetAudience: [],
    geoTargeting: [],
    autoOptimization: true,
    frequencyCapping: 3,
    dayParting: []
  });

  const steps = [
    { id: 1, title: 'Creative Selection', description: 'Choose your approved creative' },
    { id: 2, title: 'Purchased Media', description: 'Select your purchased media spaces' },
    { id: 3, title: 'Campaign Details', description: 'Configure your campaign' },
    { id: 4, title: 'Schedule & Settings', description: 'Set schedule and display settings' },
    { id: 5, title: 'Review & Launch', description: 'Review and launch campaign' }
  ];

  const getStepProgress = () => ((currentStep - 1) / (steps.length - 1)) * 100;

  const filteredCreatives = mockVettedCreatives.filter(creative => {
    const matchesSearch = creative.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creative.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || creative.category === selectedCategory;
    const matchesType = selectedType === 'all' || creative.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const categories = ['all', ...Array.from(new Set(mockVettedCreatives.map(c => c.category)))];
  const types = ['all', 'image', 'video', 'animation'];

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.selectedCreative !== null;
      case 2:
        return formData.selectedMediaSpaces.length > 0 && purchasedMediaSpaces.length > 0;
      case 3:
        return formData.name.trim() !== '' && formData.category !== '';
      case 4:
        return formData.startDate && formData.endDate;
      case 5:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (canProceed() && currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCreativeSelect = (creative: Creative) => {
    setFormData(prev => ({ ...prev, selectedCreative: creative }));
  };

  const handleMediaSpaceToggle = (mediaSpace: MediaSpace) => {
    setFormData(prev => {
      const isSelected = prev.selectedMediaSpaces.some(space => space.id === mediaSpace.id);
      if (isSelected) {
        return {
          ...prev,
          selectedMediaSpaces: prev.selectedMediaSpaces.filter(space => space.id !== mediaSpace.id)
        };
      } else {
        return {
          ...prev,
          selectedMediaSpaces: [...prev.selectedMediaSpaces, mediaSpace]
        };
      }
    });
  };

  const calculateTotalCost = () => {
    // For purchased media spaces, there's no additional cost
    return 0;
  };

  const getPurchasedMediaValue = () => {
    return formData.selectedMediaSpaces.reduce((sum, space) => {
      return sum + (space.purchaseInfo?.totalPrice || 0);
    }, 0);
  };

  const handleLaunchCampaign = async () => {
    if (!formData.selectedCreative || !formData.startDate || !formData.endDate) {
      toast.error('Please complete all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      // Create campaigns for each selected purchased media space
      const campaignPromises = formData.selectedMediaSpaces.map(async (mediaSpace) => {
        const durationDays = Math.ceil((formData.endDate!.getTime() - formData.startDate!.getTime()) / (1000 * 60 * 60 * 24));
        const purchaseInfo = mediaSpace.purchaseInfo;
        
        // Use existing order since media space is already purchased
        const existingOrderId = purchaseInfo.orderId;

        // Determine production requirements
        const isDigital = mediaSpace.type.includes('Digital');
        const printingRequired = !isDigital;

        // Create campaign using purchased media space
        const campaignId = createCampaign({
          name: `${formData.name} - ${mediaSpace.title || mediaSpace.name}`,
          description: formData.description,
          orderId: existingOrderId, // Reference existing paid order
          mediaSpaceId: mediaSpace.id,
          mediaSpace: mediaSpace,
          buyer: {
            id: currentUser.id,
            name: currentUser.name,
            company: currentUser.company,
            email: currentUser.email
          },
          creative: formData.selectedCreative!,
          schedule: {
            startDate: formData.startDate!.toISOString(),
            endDate: formData.endDate!.toISOString(),
            flightHours: formData.flightHours,
            rotationSettings: {
              duration: parseInt(formData.rotationDuration),
              sequence: 1
            }
          },
          production: {
            printingRequired: printingRequired,
            installationRequired: true,
            printingStatus: 'not-started',
            installationStatus: 'not-started',
            printingOperator: printingRequired ? 'Michael Okafor' : '',
            printingSupervisor: printingRequired ? 'Fatima Hassan' : '',
            installationOperator: 'James Ayodeji',
            installationSupervisor: 'Sarah Ibrahim'
          },
          status: 'approved', // Can be approved since media space is already paid for
          budget: purchaseInfo.totalPrice || (mediaSpace.price?.monthly || 0), // Use purchase price
          spent: 0,
          performance: {
            impressions: 0,
            reach: 0,
            frequency: 0
          },
          tags: formData.tags,
          priority: formData.priority,
          // Additional metadata for purchased media campaigns
          metadata: {
            isPurchasedMedia: true,
            originalOrderId: existingOrderId,
            purchaseSource: purchaseInfo.source,
            purchaseDate: purchaseInfo.purchaseDate
          }
        });

        return campaignId;
      });

      await Promise.all(campaignPromises);

      toast.success('Campaign(s) created successfully!', {
        description: `${formData.selectedMediaSpaces.length} campaign(s) have been launched using your purchased media spaces.`
      });

      onClose();
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        category: '',
        tags: [],
        priority: 'medium',
        selectedCreative: null,
        selectedMediaSpaces: [],
        startDate: undefined,
        endDate: undefined,
        flightHours: '06:00 - 22:00',
        rotationDuration: '15',
        totalBudget: 0,
        maxBidPerSpace: 0,
        targetAudience: [],
        geoTargeting: [],
        autoOptimization: true,
        frequencyCapping: 3,
        dayParting: []
      });
      setCurrentStep(1);

    } catch (error) {
      console.error('Error creating campaign:', error);
      toast.error('Failed to create campaign', {
        description: 'Please try again or contact support.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Select Your Creative</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Choose from your APCON-approved creative assets
              </p>
              
              {/* Search and Filters */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search creatives..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map(type => (
                      <SelectItem key={type} value={type}>
                        {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Creative Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
              {filteredCreatives.map((creative) => (
                <Card 
                  key={creative.id} 
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    formData.selectedCreative?.id === creative.id 
                      ? 'ring-2 ring-blue-500 bg-blue-50' 
                      : ''
                  }`}
                  onClick={() => handleCreativeSelect(creative)}
                >
                  <CardContent className="p-4">
                    <div className="relative mb-3">
                      <ImageWithFallback
                        src={creative.url}
                        alt={creative.name}
                        className="w-full h-32 object-cover rounded"
                      />
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Approved
                        </Badge>
                      </div>
                      <div className="absolute top-2 left-2">
                        <Badge variant="secondary" className="text-xs">
                          {creative.type}
                        </Badge>
                      </div>
                    </div>
                    
                    <h4 className="font-medium text-sm mb-2">{creative.name}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{creative.category}</p>
                    
                    <div className="space-y-1 text-xs text-muted-foreground mb-3">
                      <p>{creative.specifications.format} • {creative.specifications.size}MB</p>
                      <p>{creative.specifications.width} × {creative.specifications.height}px</p>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {creative.tags.slice(0, 3).map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {creative.tags.length > 3 && (
                        <span className="text-xs text-muted-foreground">
                          +{creative.tags.length - 3}
                        </span>
                      )}
                    </div>
                    
                    {formData.selectedCreative?.id === creative.id && (
                      <div className="mt-3 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-blue-500" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredCreatives.length === 0 && (
              <div className="text-center py-8">
                <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No creatives found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Select Your Purchased Media Spaces</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Choose from media spaces you have already purchased to run your campaign
              </p>
              
              {purchasedMediaSpaces.length === 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm font-medium text-yellow-800">No Purchased Media Spaces</span>
                  </div>
                  <p className="text-sm text-yellow-700 mt-1">
                    You need to purchase media spaces before creating campaigns. Visit the Location page to browse and purchase media spaces.
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
              {purchasedMediaSpaces.map((mediaSpace) => {
                const isSelected = formData.selectedMediaSpaces.some(space => space.id === mediaSpace.id);
                const purchaseInfo = mediaSpace.purchaseInfo;
                
                return (
                  <Card 
                    key={mediaSpace.id} 
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                    }`}
                    onClick={() => handleMediaSpaceToggle(mediaSpace)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-4">
                        <ImageWithFallback
                          src={mediaSpace.images?.[0] || mediaSpace.image || 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop'}
                          alt={mediaSpace.title || mediaSpace.name}
                          className="w-20 h-12 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-sm">{mediaSpace.title || mediaSpace.name}</h4>
                            <Badge className="bg-green-100 text-green-800 text-xs">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Purchased
                            </Badge>
                          </div>
                          
                          <p className="text-xs text-muted-foreground mt-1">
                            <MapPin className="w-3 h-3 inline mr-1" />
                            {mediaSpace.location?.city || 'Unknown'}, {mediaSpace.location?.state || 'Unknown'}
                          </p>
                          
                          <div className="flex items-center justify-between mt-2">
                            <Badge variant="outline" className="text-xs">
                              {mediaSpace.type}
                            </Badge>
                            <span className="text-sm font-medium">
                              ₦{(mediaSpace.price?.monthly || purchaseInfo.totalPrice || 0).toLocaleString()}
                            </span>
                          </div>
                          
                          <div className="text-xs text-muted-foreground mt-1">
                            {mediaSpace.dimensions ? 
                              `${mediaSpace.dimensions.width} × ${mediaSpace.dimensions.height} ${mediaSpace.dimensions.unit}` :
                              'Dimensions not specified'
                            }
                          </div>
                          
                          {/* Purchase Information */}
                          <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                            <div className="flex justify-between items-center">
                              <span className="text-muted-foreground">Purchase Date:</span>
                              <span className="font-medium">
                                {new Date(purchaseInfo.purchaseDate).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex justify-between items-center mt-1">
                              <span className="text-muted-foreground">Duration:</span>
                              <span className="font-medium">{purchaseInfo.duration} days</span>
                            </div>
                            <div className="flex justify-between items-center mt-1">
                              <span className="text-muted-foreground">Order ID:</span>
                              <span className="font-medium font-mono text-blue-600">
                                {purchaseInfo.orderId.replace(/^(ORD-|RSV-)/, '')}
                              </span>
                            </div>
                            {purchaseInfo.paymentMethod && (
                              <div className="flex justify-between items-center mt-1">
                                <span className="text-muted-foreground">Payment:</span>
                                <span className="font-medium">{purchaseInfo.paymentMethod}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        {isSelected && (
                          <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {formData.selectedMediaSpaces.length > 0 && (
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-2">
                  Selected Media Spaces ({formData.selectedMediaSpaces.length})
                </h4>
                <div className="space-y-1 text-sm text-blue-800">
                  <p>Ready to launch campaign on your purchased media spaces</p>
                  <p className="text-xs">
                    Campaign will use existing paid media space slots - no additional charges
                  </p>
                </div>
              </div>
            )}
            
            {purchasedMediaSpaces.length === 0 && (
              <div className="text-center py-8">
                <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No Purchased Media Spaces</h3>
                <p className="text-muted-foreground mb-4">
                  Purchase media spaces first to create campaigns for them
                </p>
                <Button variant="outline" onClick={() => {
                  onClose();
                  // In a real app, this would navigate to the location page
                  toast.info('Visit the Location page to browse and purchase media spaces');
                }}>
                  Browse Media Spaces
                </Button>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Campaign Details</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Configure your campaign settings
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="campaignName">Campaign Name *</Label>
                  <Input
                    id="campaignName"
                    placeholder="e.g. Summer Product Launch 2024"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="category">Campaign Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Automotive">Automotive</SelectItem>
                      <SelectItem value="Fashion & Lifestyle">Fashion & Lifestyle</SelectItem>
                      <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
                      <SelectItem value="Technology">Technology</SelectItem>
                      <SelectItem value="Telecommunications">Telecommunications</SelectItem>
                      <SelectItem value="Real Estate">Real Estate</SelectItem>
                      <SelectItem value="Entertainment">Entertainment</SelectItem>
                      <SelectItem value="Healthcare">Healthcare</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Priority Level</Label>
                  <Select value={formData.priority} onValueChange={(value: any) => setFormData(prev => ({ ...prev, priority: value }))}>
                    <SelectTrigger>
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

              <div className="space-y-4">
                <div>
                  <Label htmlFor="description">Campaign Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your campaign objectives and key messaging..."
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="tags">Campaign Tags (comma separated)</Label>
                  <Input
                    id="tags"
                    placeholder="e.g. premium, launch, exclusive"
                    value={formData.tags.join(', ')}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
                    }))}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="autoOptimization"
                    checked={formData.autoOptimization}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, autoOptimization: checked as boolean }))}
                  />
                  <Label htmlFor="autoOptimization" className="text-sm">
                    Enable auto-optimization
                  </Label>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Schedule & Settings</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Configure your campaign schedule and display settings for your purchased media spaces
              </p>
              
              {/* Cost Information */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-800">Using Purchased Media Spaces</span>
                </div>
                <div className="text-sm text-green-700">
                  <p>Total media space value: <span className="font-semibold">₦{getPurchasedMediaValue().toLocaleString()}</span></p>
                  <p className="text-xs mt-1">No additional media costs - using your existing paid reservations</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium">Schedule</h4>
                
                <div>
                  <Label>Start Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={`w-full justify-start text-left font-normal ${
                          !formData.startDate && "text-muted-foreground"
                        }`}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.startDate ? format(formData.startDate, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.startDate}
                        onSelect={(date) => setFormData(prev => ({ ...prev, startDate: date }))}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <Label>End Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={`w-full justify-start text-left font-normal ${
                          !formData.endDate && "text-muted-foreground"
                        }`}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.endDate ? format(formData.endDate, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.endDate}
                        onSelect={(date) => setFormData(prev => ({ ...prev, endDate: date }))}
                        disabled={(date) => date < new Date() || (formData.startDate && date <= formData.startDate)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <Label>Flight Hours</Label>
                  <Select value={formData.flightHours} onValueChange={(value) => setFormData(prev => ({ ...prev, flightHours: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24/7">24/7 (All Day)</SelectItem>
                      <SelectItem value="06:00 - 22:00">6 AM - 10 PM</SelectItem>
                      <SelectItem value="07:00 - 19:00">7 AM - 7 PM</SelectItem>
                      <SelectItem value="09:00 - 17:00">9 AM - 5 PM</SelectItem>
                      <SelectItem value="18:00 - 23:00">6 PM - 11 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Budget</h4>
                
                <div className="bg-muted p-4 rounded-lg">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Media Spaces:</span>
                      <span>{formData.selectedMediaSpaces.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span>
                        {formData.startDate && formData.endDate 
                          ? `${Math.ceil((formData.endDate.getTime() - formData.startDate.getTime()) / (1000 * 60 * 60 * 24))} days`
                          : 'Select dates'
                        }
                      </span>
                    </div>
                    <div className="flex justify-between font-medium">
                      <span>Estimated Cost:</span>
                      <span>₦{calculateTotalCost().toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Including VAT (7.5%):</span>
                      <span>₦{(calculateTotalCost() * 1.075).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="maxBid">Max Bid Per Space (Optional)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">₦</span>
                    <Input
                      id="maxBid"
                      type="number"
                      placeholder="0"
                      value={formData.maxBidPerSpace}
                      onChange={(e) => setFormData(prev => ({ ...prev, maxBidPerSpace: parseInt(e.target.value) || 0 }))}
                      className="pl-8"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="frequencyCapping">Frequency Capping</Label>
                  <Select 
                    value={formData.frequencyCapping.toString()} 
                    onValueChange={(value) => setFormData(prev => ({ ...prev, frequencyCapping: parseInt(value) }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 impression per day</SelectItem>
                      <SelectItem value="3">3 impressions per day</SelectItem>
                      <SelectItem value="5">5 impressions per day</SelectItem>
                      <SelectItem value="10">10 impressions per day</SelectItem>
                      <SelectItem value="0">No limit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Review & Launch</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Review your campaign details before launching
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Campaign Summary */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Campaign Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Name:</span>
                        <p className="font-medium">{formData.name}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Category:</span>
                        <p className="font-medium">{formData.category}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Priority:</span>
                        <Badge variant="outline" className="text-xs">
                          {formData.priority.charAt(0).toUpperCase() + formData.priority.slice(1)}
                        </Badge>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Duration:</span>
                        <p className="font-medium">
                          {formData.startDate && formData.endDate 
                            ? `${Math.ceil((formData.endDate.getTime() - formData.startDate.getTime()) / (1000 * 60 * 60 * 24))} days`
                            : 'N/A'
                          }
                        </p>
                      </div>
                    </div>
                    
                    {formData.description && (
                      <div>
                        <span className="text-muted-foreground text-sm">Description:</span>
                        <p className="text-sm mt-1">{formData.description}</p>
                      </div>
                    )}
                    
                    {formData.tags.length > 0 && (
                      <div>
                        <span className="text-muted-foreground text-sm">Tags:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {formData.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Creative Preview */}
                {formData.selectedCreative && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Selected Creative</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-start space-x-3">
                        <ImageWithFallback
                          src={formData.selectedCreative.url}
                          alt={formData.selectedCreative.name}
                          className="w-20 h-12 object-cover rounded"
                        />
                        <div>
                          <h4 className="font-medium text-sm">{formData.selectedCreative.name}</h4>
                          <p className="text-xs text-muted-foreground">{formData.selectedCreative.category}</p>
                          <Badge className="bg-green-100 text-green-800 text-xs mt-1">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            APCON Approved
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Media Spaces & Budget */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Selected Media Spaces</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 max-h-40 overflow-y-auto">
                      {formData.selectedMediaSpaces.map(space => (
                        <div key={space.id} className="flex items-center justify-between text-sm">
                          <div>
                            <p className="font-medium">{space.title}</p>
                            <p className="text-xs text-muted-foreground">{space.location.city}</p>
                          </div>
                          <span className="text-sm">₦{space.price.monthly.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Budget Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Media Cost:</span>
                        <span>₦{calculateTotalCost().toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>VAT (7.5%):</span>
                        <span>₦{(calculateTotalCost() * 0.075).toLocaleString()}</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between font-medium">
                        <span>Total Cost:</span>
                        <span>₦{(calculateTotalCost() * 1.075).toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Production Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm space-y-2">
                      <p className="text-muted-foreground">
                        Your campaign will be sent to the respective media owners for production:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-xs">
                        <li>Digital spaces: Content upload and scheduling</li>
                        <li>Static spaces: Printing and installation</li>
                        <li>You'll receive updates on production progress</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5" />
            <span>Create New Campaign</span>
          </DialogTitle>
          <DialogDescription>
            Launch a comprehensive advertising campaign with your approved creative assets
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Indicator */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step.id 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {currentStep > step.id ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      step.id
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-2 ${
                      currentStep > step.id ? 'bg-blue-600' : 'bg-muted'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <h3 className="font-medium">{steps[currentStep - 1]?.title}</h3>
              <p className="text-sm text-muted-foreground">{steps[currentStep - 1]?.description}</p>
            </div>
            
            <Progress value={getStepProgress()} className="w-full" />
          </div>

          {/* Step Content */}
          <div className="min-h-96">
            {renderStepContent()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t">
            <Button
              variant="outline"
              onClick={currentStep === 1 ? onClose : handlePrevious}
              className="flex items-center space-x-2"
            >
              {currentStep === 1 ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </>
              ) : (
                <>
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </>
              )}
            </Button>

            <div className="flex items-center space-x-3">
              {currentStep < steps.length ? (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleLaunchCampaign}
                  disabled={!canProceed() || isSubmitting}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700"
                >
                  {isSubmitting ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin" />
                      <span>Launching...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Launch Campaign</span>
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}