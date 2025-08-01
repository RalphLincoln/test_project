import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar } from './ui/calendar';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  MoreHorizontal, 
  Eye, 
  Share, 
  QrCode, 
  Trash2,
  Edit,
  MapPin,
  Calendar as CalendarIcon,
  TrendingUp,
  TrendingDown,
  Zap,
  Wifi,
  WifiOff,
  Clock,
  Users,
  DollarSign,
  Activity,
  Settings,
  Download,
  Upload,
  BarChart3,
  PieChart,
  Monitor,
  Image as ImageIcon,
  Video,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Calendar as CalIcon,
  Navigation,
  Thermometer,
  Lightbulb
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

// Import the authentic billboard images
import billboardImage1 from 'figma:asset/c1ad465c9ce7c77b3503e4b5c974dff4494a36fb.png';
import billboardImage2 from 'figma:asset/22ea904b364345bb1683745e02c3388cdfa44ef9.png';
import billboardImage3 from 'figma:asset/f7a4fbf40f8e0ca6fc00d22ebaffa577b24cb0ef.png';

interface MediaDetailViewProps {
  mediaId: string;
  onBack: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

interface MediaDetails {
  id: string;
  name: string;
  location: string;
  status: 'available' | 'booked' | 'maintenance';
  type: 'static' | 'digital';
  image: string;
  orientation: string;
  facingRoad: string;
  latitude: number;
  longitude: number;
  width: number;
  height: number;
  creativeSizeW?: number;
  creativeSizeH?: number;
  pricing: {
    oneMonth: number;
    twoMonths: number;
    threeMonths: number;
  };
  availability: boolean;
  viewersCount: number;
  bookingData: Array<{
    month: string;
    year: number;
    booked: number;
    requests: number;
  }>;
  // Enhanced properties for digital billboards
  digitalSpecs?: {
    resolution: string;
    brightness: number;
    refreshRate: number;
    pixelPitch: string;
    powerConsumption: string;
    operatingHours: string;
    currentContent?: string;
    nextScheduled?: string;
    connectivity: 'online' | 'offline';
    temperature: number;
    humidity: number;
    lastMaintenance: string;
    nextMaintenance: string;
  };
  // Enhanced properties for static billboards
  staticSpecs?: {
    material: string;
    lighting: string;
    weatherResistance: string;
    installationDate: string;
    lastInspection: string;
    nextInspection: string;
    printingSpecs: string;
    accessMethod: string;
  };
  revenueData: {
    thisMonth: number;
    lastMonth: number;
    thisYear: number;
    lastYear: number;
    projectedAnnual: number;
  };
  performanceData: {
    impressions: {
      daily: number;
      weekly: number;
      monthly: number;
    };
    engagement?: {
      clickRate?: number;
      dwellTime?: number;
      reach?: number;
    };
  };
}

// Create enhanced media details with comprehensive data
const getMediaDetails = (mediaId: string): MediaDetails => {
  const baseDetails = {
    orientation: "Landscape",
    facingRoad: "West",
    latitude: 6.5244,
    longitude: 3.3792,
    width: 76,
    height: 24,
    pricing: {
      oneMonth: 450000,
      twoMonths: 800000,
      threeMonths: 1200000
    },
    availability: true,
    viewersCount: 36,
    bookingData: [
      { month: "Apr", year: 2023, booked: 85, requests: 45 },
      { month: "May", year: 2023, booked: 65, requests: 35 },
      { month: "Jun", year: 2023, booked: 90, requests: 55 },
      { month: "Jul", year: 2023, booked: 75, requests: 40 },
      { month: "Aug", year: 2023, booked: 95, requests: 60 },
      { month: "Sep", year: 2023, booked: 88, requests: 52 },
      { month: "Oct", year: 2023, booked: 70, requests: 38 },
      { month: "Nov", year: 2023, booked: 82, requests: 46 },
      { month: "Dec", year: 2023, booked: 92, requests: 58 },
      { month: "Jan", year: 2024, booked: 78, requests: 42 },
      { month: "Feb", year: 2024, booked: 85, requests: 48 },
      { month: "Mar", year: 2024, booked: 88, requests: 54 },
      { month: "Apr", year: 2024, booked: 90, requests: 56 }
    ],
    revenueData: {
      thisMonth: 450000,
      lastMonth: 420000,
      thisYear: 4800000,
      lastYear: 4200000,
      projectedAnnual: 5400000
    },
    performanceData: {
      impressions: {
        daily: 25000,
        weekly: 175000,
        monthly: 750000
      }
    }
  };

  switch (mediaId) {
    case '1':
      return {
        ...baseDetails,
        id: "1",
        name: "Lagos Island Digital Billboard",
        location: "Victoria Island, Lagos",
        status: "available",
        type: "digital",
        image: billboardImage1,
        creativeSizeW: 1920,
        creativeSizeH: 1080,
        digitalSpecs: {
          resolution: "1920 × 1080 (Full HD)",
          brightness: 8000,
          refreshRate: 60,
          pixelPitch: "P8mm",
          powerConsumption: "45kW",
          operatingHours: "24/7",
          currentContent: "Coca-Cola Summer Campaign",
          nextScheduled: "MTN Promo - 2:00 PM",
          connectivity: "online",
          temperature: 28,
          humidity: 65,
          lastMaintenance: "2024-03-15",
          nextMaintenance: "2024-06-15"
        },
        performanceData: {
          ...baseDetails.performanceData,
          engagement: {
            clickRate: 2.3,
            dwellTime: 4.2,
            reach: 89000
          }
        }
      };
    case '2':
      return {
        ...baseDetails,
        id: "2",
        name: "Abuja Highway LED Display",
        location: "Central Business District, Abuja",
        status: "booked",
        type: "digital",
        image: billboardImage2,
        creativeSizeW: 2560,
        creativeSizeH: 1440,
        digitalSpecs: {
          resolution: "2560 × 1440 (QHD)",
          brightness: 10000,
          refreshRate: 60,
          pixelPitch: "P6mm",
          powerConsumption: "52kW",
          operatingHours: "06:00 - 23:00",
          currentContent: "Banking Ad Campaign",
          nextScheduled: "Real Estate Promo - 6:00 PM",
          connectivity: "online",
          temperature: 32,
          humidity: 45,
          lastMaintenance: "2024-02-28",
          nextMaintenance: "2024-05-28"
        },
        pricing: {
          oneMonth: 320000,
          twoMonths: 600000,
          threeMonths: 900000
        },
        performanceData: {
          impressions: {
            daily: 32000,
            weekly: 224000,
            monthly: 960000
          },
          engagement: {
            clickRate: 3.1,
            dwellTime: 5.8,
            reach: 125000
          }
        }
      };
    case '4':
      return {
        ...baseDetails,
        id: "4",
        name: "Kano Static Billboard",
        location: "Sabon Gari, Kano",
        status: "maintenance",
        type: "static",
        image: billboardImage1,
        staticSpecs: {
          material: "Vinyl with UV coating",
          lighting: "LED floodlights (4 units)",
          weatherResistance: "IP65 rated",
          installationDate: "2023-08-15",
          lastInspection: "2024-02-20",
          nextInspection: "2024-05-20",
          printingSpecs: "Large format digital printing, 1440 DPI",
          accessMethod: "Crane required for installation"
        },
        pricing: {
          oneMonth: 150000,
          twoMonths: 280000,
          threeMonths: 420000
        },
        performanceData: {
          impressions: {
            daily: 18000,
            weekly: 126000,
            monthly: 540000
          }
        }
      };
    default:
      return {
        ...baseDetails,
        id: mediaId,
        name: "Port Harcourt Mall Screen",
        location: "GRA, Port Harcourt",
        status: "available",
        type: "digital",
        image: billboardImage3,
        creativeSizeW: 1920,
        creativeSizeH: 1080,
        digitalSpecs: {
          resolution: "1920 × 1080 (Full HD)",
          brightness: 6000,
          refreshRate: 60,
          pixelPitch: "P10mm",
          powerConsumption: "38kW",
          operatingHours: "10:00 - 22:00",
          currentContent: "Shopping Mall Promotions",
          nextScheduled: "Fashion Week Ad - 4:00 PM",
          connectivity: "online",
          temperature: 26,
          humidity: 70,
          lastMaintenance: "2024-03-01",
          nextMaintenance: "2024-06-01"
        }
      };
  }
};

export function MediaDetailView({ mediaId, onBack, onEdit, onDelete }: MediaDetailViewProps) {
  const [media] = useState<MediaDetails>(getMediaDetails(mediaId));
  const [availability, setAvailability] = useState(media.availability);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [activeTab, setActiveTab] = useState("overview");

  const handleAvailabilityToggle = (checked: boolean) => {
    setAvailability(checked);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'booked':
        return 'bg-blue-100 text-blue-800';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const maxBookingValue = Math.max(...media.bookingData.map(d => Math.max(d.booked, d.requests)));
  const revenueGrowth = ((media.revenueData.thisMonth - media.revenueData.lastMonth) / media.revenueData.lastMonth * 100);

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between p-6 border-b border-border bg-card">
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Button>
          
          <div className="flex items-center space-x-3">
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-semibold">{media.name}</h1>
                {media.type === 'digital' && media.digitalSpecs?.connectivity === 'online' && (
                  <Wifi className="w-4 h-4 text-green-600" />
                )}
                {media.type === 'digital' && media.digitalSpecs?.connectivity === 'offline' && (
                  <WifiOff className="w-4 h-4 text-red-600" />
                )}
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="w-3 h-3" />
                <span>{media.location}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge className={getStatusColor(media.status)}>
                {media.status === 'available' ? 'Available' : media.status === 'booked' ? 'Booked' : 'Under Maintenance'}
              </Badge>
              <Badge variant="secondary" className="capitalize">
                {media.type === 'digital' ? (
                  <div className="flex items-center space-x-1">
                    <Monitor className="w-3 h-3" />
                    <span>Digital</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1">
                    <ImageIcon className="w-3 h-3" />
                    <span>Static</span>
                  </div>
                )}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Real-time metrics */}
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1 text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>{media.performanceData.impressions.daily.toLocaleString()}</span>
              <span className="text-muted-foreground">today</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4 text-muted-foreground" />
              <span>{media.viewersCount} viewing</span>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="p-2">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem onClick={onEdit}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Details
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Share className="w-4 h-4 mr-2" />
                Share Media Space
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </DropdownMenuItem>
              <DropdownMenuItem>
                <QrCode className="w-4 h-4 mr-2" />
                Generate QR Code
              </DropdownMenuItem>
              {media.type === 'digital' && (
                <DropdownMenuItem>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh Content
                </DropdownMenuItem>
              )}
              <Separator />
              <DropdownMenuItem 
                onClick={onDelete}
                className="text-red-600 focus:text-red-600"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Media Space
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Content with Tabs */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="calendar">Booking Calendar</TabsTrigger>
              <TabsTrigger value="technical">Technical</TabsTrigger>
              <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Main Image and Quick Stats */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="relative">
                    <ImageWithFallback
                      src={media.image}
                      alt={media.name}
                      className="w-full h-96 object-cover rounded-lg"
                    />
                    <div className="absolute bottom-4 left-4 space-y-2">
                      <Badge className="bg-blue-600 text-white">
                        1 Board • {media.type}
                      </Badge>
                      {media.type === 'digital' && media.digitalSpecs?.currentContent && (
                        <Badge className="bg-purple-600 text-white">
                          Now: {media.digitalSpecs.currentContent}
                        </Badge>
                      )}
                    </div>
                    {media.type === 'digital' && (
                      <div className="absolute top-4 right-4">
                        <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3 text-white text-sm">
                          <div className="flex items-center space-x-2">
                            <Activity className="w-4 h-4 text-green-400" />
                            <span>Live</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="space-y-4">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Revenue This Month</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-semibold">₦{media.revenueData.thisMonth.toLocaleString()}</div>
                      <div className={`flex items-center space-x-1 text-sm ${revenueGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {revenueGrowth >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        <span>{Math.abs(revenueGrowth).toFixed(1)}% from last month</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Monthly Impressions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-semibold">{media.performanceData.impressions.monthly.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">
                        {media.performanceData.impressions.daily.toLocaleString()}/day average
                      </div>
                    </CardContent>
                  </Card>

                  {media.performanceData.engagement && (
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Engagement Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-semibold">{media.performanceData.engagement.clickRate}%</div>
                        <div className="text-sm text-muted-foreground">
                          {media.performanceData.engagement.dwellTime}s avg. dwell time
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Availability Control</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">
                            {availability ? 'Available for booking' : 'Unavailable'}
                          </span>
                        </div>
                        <Switch
                          checked={availability}
                          onCheckedChange={handleAvailabilityToggle}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Board Details and Pricing */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Enhanced Board Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle>Board Specifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Orientation</span>
                          <span className="font-medium">{media.orientation}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Facing</span>
                          <span className="font-medium">{media.facingRoad}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Dimensions</span>
                          <span className="font-medium">{media.width}ft × {media.height}ft</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Latitude</span>
                          <span className="font-medium">{media.latitude}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Longitude</span>
                          <span className="font-medium">{media.longitude}</span>
                        </div>
                        {media.creativeSizeW && media.creativeSizeH && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Resolution</span>
                            <span className="font-medium">{media.creativeSizeW} × {media.creativeSizeH}px</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {media.type === 'digital' && media.digitalSpecs && (
                      <>
                        <Separator />
                        <div className="space-y-3">
                          <h4 className="font-medium">Digital Specifications</h4>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Brightness</span>
                              <span>{media.digitalSpecs.brightness} nits</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Refresh Rate</span>
                              <span>{media.digitalSpecs.refreshRate}Hz</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Pixel Pitch</span>
                              <span>{media.digitalSpecs.pixelPitch}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Power Usage</span>
                              <span>{media.digitalSpecs.powerConsumption}</span>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {media.type === 'static' && media.staticSpecs && (
                      <>
                        <Separator />
                        <div className="space-y-3">
                          <h4 className="font-medium">Static Specifications</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Material</span>
                              <span>{media.staticSpecs.material}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Lighting</span>
                              <span>{media.staticSpecs.lighting}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Weather Rating</span>
                              <span>{media.staticSpecs.weatherResistance}</span>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>

                {/* Enhanced Pricing */}
                <Card>
                  <CardHeader>
                    <CardTitle>Pricing & Packages</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                        <div>
                          <span className="font-medium">1 Month</span>
                          <div className="text-sm text-muted-foreground">Standard rate</div>
                        </div>
                        <span className="font-semibold text-lg">₦{media.pricing.oneMonth.toLocaleString()}</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                        <div>
                          <span className="font-medium">2 Months</span>
                          <div className="text-sm text-green-600">5% discount</div>
                        </div>
                        <span className="font-semibold text-lg">₦{media.pricing.twoMonths.toLocaleString()}</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                        <div>
                          <span className="font-medium">3 Months</span>
                          <div className="text-sm text-green-600">10% discount</div>
                        </div>
                        <span className="font-semibold text-lg">₦{media.pricing.threeMonths.toLocaleString()}</span>
                      </div>
                    </div>

                    <Separator />
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Annual Projection</span>
                        <span className="font-medium">₦{media.revenueData.projectedAnnual.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">YTD Revenue</span>
                        <span className="font-medium">₦{media.revenueData.thisYear.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              {/* Revenue Analytics */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Monthly Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-semibold">₦{media.revenueData.thisMonth.toLocaleString()}</div>
                    <Progress value={75} className="mt-2" />
                    <div className="text-sm text-muted-foreground mt-1">75% of monthly target</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Occupancy Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-semibold">87%</div>
                    <Progress value={87} className="mt-2" />
                    <div className="text-sm text-muted-foreground mt-1">Above average</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Performance Score</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-semibold">92/100</div>
                    <Progress value={92} className="mt-2" />
                    <div className="text-sm text-muted-foreground mt-1">Excellent performance</div>
                  </CardContent>
                </Card>
              </div>

              {/* Booking Level Chart */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Booking Analytics</CardTitle>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-purple-600 rounded"></div>
                        <span className="text-sm text-muted-foreground">Booked</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-purple-300 rounded"></div>
                        <span className="text-sm text-muted-foreground">Requests</span>
                      </div>
                      <div className="flex items-center space-x-2 ml-8">
                        <Button variant="outline" size="sm">Daily</Button>
                        <Button variant="outline" size="sm">Weekly</Button>
                        <Button variant="default" size="sm" className="bg-gray-900">Annually</Button>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-between space-x-1 pt-4">
                    {media.bookingData.map((data, index) => (
                      <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                        <div className="w-full flex flex-col items-center space-y-1" style={{ height: '200px' }}>
                          <div 
                            className="w-full bg-purple-300 rounded-t"
                            style={{ 
                              height: `${(data.requests / maxBookingValue) * 200}px`,
                              minHeight: '4px'
                            }}
                          ></div>
                          <div 
                            className="w-full bg-purple-600 rounded-b"
                            style={{ 
                              height: `${(data.booked / maxBookingValue) * 200}px`,
                              minHeight: '4px'
                            }}
                          ></div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs font-medium">{data.month}</div>
                          <div className="text-xs text-muted-foreground">{data.year}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Calendar Tab */}
            <TabsContent value="calendar" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Booking Calendar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md border"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Upcoming Bookings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <div className="font-medium">Coca-Cola Campaign</div>
                          <div className="text-sm text-muted-foreground">Jan 15 - Feb 14, 2024</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <div className="font-medium">Bank Promotion</div>
                          <div className="text-sm text-muted-foreground">Feb 20 - Mar 20, 2024</div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <div className="font-medium">Tech Conference</div>
                          <div className="text-sm text-muted-foreground">Apr 1 - Apr 15, 2024</div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">Negotiating</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Technical Tab */}
            <TabsContent value="technical" className="space-y-6">
              {media.type === 'digital' && media.digitalSpecs && (
                <>
                  {/* System Status */}
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-2">
                          <Wifi className="w-5 h-5 text-green-600" />
                          <div>
                            <div className="text-sm font-medium">Connectivity</div>
                            <div className="text-lg font-semibold capitalize">{media.digitalSpecs.connectivity}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-2">
                          <Thermometer className="w-5 h-5 text-orange-600" />
                          <div>
                            <div className="text-sm font-medium">Temperature</div>
                            <div className="text-lg font-semibold">{media.digitalSpecs.temperature}°C</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-2">
                          <Activity className="w-5 h-5 text-blue-600" />
                          <div>
                            <div className="text-sm font-medium">Humidity</div>
                            <div className="text-lg font-semibold">{media.digitalSpecs.humidity}%</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-2">
                          <Lightbulb className="w-5 h-5 text-yellow-600" />
                          <div>
                            <div className="text-sm font-medium">Brightness</div>
                            <div className="text-lg font-semibold">{media.digitalSpecs.brightness} nits</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Technical Specifications */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Technical Specifications</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Resolution</span>
                            <span className="font-medium">{media.digitalSpecs.resolution}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Pixel Pitch</span>
                            <span className="font-medium">{media.digitalSpecs.pixelPitch}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Refresh Rate</span>
                            <span className="font-medium">{media.digitalSpecs.refreshRate}Hz</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Power Consumption</span>
                            <span className="font-medium">{media.digitalSpecs.powerConsumption}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Operating Hours</span>
                            <span className="font-medium">{media.digitalSpecs.operatingHours}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Current Content</span>
                            <span className="font-medium">{media.digitalSpecs.currentContent}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Next Scheduled</span>
                            <span className="font-medium">{media.digitalSpecs.nextScheduled}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}

              {media.type === 'static' && media.staticSpecs && (
                <Card>
                  <CardHeader>
                    <CardTitle>Static Billboard Specifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Material</span>
                          <span className="font-medium">{media.staticSpecs.material}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Lighting System</span>
                          <span className="font-medium">{media.staticSpecs.lighting}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Weather Resistance</span>
                          <span className="font-medium">{media.staticSpecs.weatherResistance}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Access Method</span>
                          <span className="font-medium">{media.staticSpecs.accessMethod}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Installation Date</span>
                          <span className="font-medium">{media.staticSpecs.installationDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Printing Specs</span>
                          <span className="font-medium">{media.staticSpecs.printingSpecs}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Maintenance Tab */}
            <TabsContent value="maintenance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Maintenance Schedule</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {media.type === 'digital' && media.digitalSpecs && (
                      <>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <div>
                              <div className="font-medium">Last Maintenance</div>
                              <div className="text-sm text-muted-foreground">{media.digitalSpecs.lastMaintenance}</div>
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Completed</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Clock className="w-5 h-5 text-blue-600" />
                            <div>
                              <div className="font-medium">Next Scheduled</div>
                              <div className="text-sm text-muted-foreground">{media.digitalSpecs.nextMaintenance}</div>
                            </div>
                          </div>
                          <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>
                        </div>
                      </>
                    )}

                    {media.type === 'static' && media.staticSpecs && (
                      <>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <div>
                              <div className="font-medium">Last Inspection</div>
                              <div className="text-sm text-muted-foreground">{media.staticSpecs.lastInspection}</div>
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Completed</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Clock className="w-5 h-5 text-blue-600" />
                            <div>
                              <div className="font-medium">Next Inspection</div>
                              <div className="text-sm text-muted-foreground">{media.staticSpecs.nextInspection}</div>
                            </div>
                          </div>
                          <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Maintenance Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full" variant="outline">
                      <CalIcon className="w-4 h-4 mr-2" />
                      Schedule Maintenance
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Maintenance Report
                    </Button>
                    <Button className="w-full" variant="outline">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Report Issue
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download History
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}