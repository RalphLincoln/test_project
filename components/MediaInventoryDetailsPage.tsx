import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, MoreHorizontal, Edit, Share, QrCode, Trash2, MapPin, Eye } from 'lucide-react';
import { useIsMobile } from './ui/use-mobile';
import { toast } from 'sonner@2.0.3';
import exampleImage from 'figma:asset/815839bab2d3defd76c620a6a6675a3eb8651ef2.png';
import oscarBillboard from 'figma:asset/88999bc7a2fa4f572753664538751647c2e297ae.png';
import highwayDigitalBillboard from 'figma:asset/3c8ee456433e71b3c765e2065b0c0864f667f487.png';
import nordstromBillboard from 'figma:asset/aea1bbba85eb184a6a20aea950b5507a203abeeb.png';

interface MediaInventoryDetailsPageProps {
  media: any;
  onBack: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onToggleAvailability?: (mediaId: string, available: boolean) => void;
}

export function MediaInventoryDetailsPage({ 
  media, 
  onBack, 
  onEdit, 
  onDelete, 
  onToggleAvailability 
}: MediaInventoryDetailsPageProps) {
  const [isAvailable, setIsAvailable] = useState(media?.available ?? true);
  const [viewingStats, setViewingStats] = useState(26);
  const isMobile = useIsMobile();

  // Enhanced media data with defaults
  const mediaData = {
    id: media?.id || '1',
    name: media?.name || 'Iyana-Ipaja Signboard 1',
    location: media?.location || 'Iyana-Ipaja, Lagos Nigeria',
    type: media?.type || 'static',
    image: media?.image || exampleImage,
    orientation: media?.orientation || 'Landscape',
    facingRoad: media?.facingRoad || 'West',
    latitude: media?.latitude || '37.678900',
    longitude: media?.longitude || '-94.456955',
    width: media?.width || '76ft',
    height: media?.height || '24ft',
    creativeWidth: media?.creativeWidth || '1500w',
    creativeHeight: media?.creativeHeight || '500h',
    available: media?.available ?? true,
    pricing: media?.pricing || {
      '1Month': 20000,
      '2Months': 160000,
      '3Months': 500000
    },
    currency: media?.currency || 'NGN',
    bookingData: media?.bookingData || [
      { month: 'Apr', year: '2023', booked: 45, request: 35 },
      { month: 'May', year: '2023', booked: 52, request: 40 },
      { month: 'Jun', year: '2023', booked: 38, request: 45 },
      { month: 'Jul', year: '2023', booked: 65, request: 30 },
      { month: 'Aug', year: '2023', booked: 48, request: 55 },
      { month: 'Sep', year: '2023', booked: 70, request: 25 },
      { month: 'Oct', year: '2023', booked: 42, request: 60 },
      { month: 'Nov', year: '2023', booked: 58, request: 35 },
      { month: 'Dec', year: '2023', booked: 65, request: 40 },
      { month: 'Jan', year: '2024', booked: 75, request: 20 },
      { month: 'Feb', year: '2024', booked: 55, request: 45 },
      { month: 'Mar', year: '2024', booked: 62, request: 38 },
      { month: 'Apr', year: '2024', booked: 48, request: 52 }
    ]
  };

  const handleToggleAvailability = (checked: boolean) => {
    setIsAvailable(checked);
    if (onToggleAvailability) {
      onToggleAvailability(mediaData.id, checked);
    }
    toast.success(`Media space ${checked ? 'enabled' : 'disabled'} for booking`);
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit();
    } else {
      toast.info('Edit functionality will open media editor');
    }
  };

  const handleShare = () => {
    toast.success('Media space link copied to clipboard');
  };

  const handleQRCode = () => {
    toast.info('QR Code generated for media space');
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete();
    } else {
      toast.info('Delete functionality will remove media space');
    }
  };

  const formatCurrency = (amount: number) => {
    return `${mediaData.currency} ${amount.toLocaleString()}`;
  };

  const getMaxBookingValue = () => {
    const allValues = mediaData.bookingData.flatMap(d => [d.booked, d.request]);
    return Math.max(...allValues);
  };

  const maxValue = getMaxBookingValue();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-xl sm:text-2xl">{mediaData.name}</h1>
                <p className="text-sm text-muted-foreground">{mediaData.location}</p>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {isAvailable ? 'Available' : 'Unavailable'}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Eye className="w-4 h-4" />
                <span>{viewingStats} others are viewing this board</span>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={handleEdit}>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleShare}>
                    <Share className="w-4 h-4 mr-2" />
                    Share
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleQRCode}>
                    <QrCode className="w-4 h-4 mr-2" />
                    QR Code Artwork
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleDelete} className="text-red-600">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Media Image */}
            <Card className="overflow-hidden">
              <div className="relative aspect-video">
                <ImageWithFallback
                  src={mediaData.image}
                  alt={mediaData.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-blue-600 text-white">
                    1 Board • {mediaData.type === 'static' ? 'Static' : 'Digital'}
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Board Stats */}
            <Card className="p-6">
              <h3 className="text-lg font-medium mb-6">Board Stats</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Orientation</span>
                    <span className="font-medium">{mediaData.orientation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Facing Road</span>
                    <span className="font-medium">{mediaData.facingRoad}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Latitude</span>
                    <span className="font-medium">{mediaData.latitude}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Longitude</span>
                    <span className="font-medium">{mediaData.longitude}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Width / Height</span>
                    <span className="font-medium">{mediaData.width} / {mediaData.height}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Creative Size</span>
                    <span className="font-medium">{mediaData.creativeWidth} x {mediaData.creativeHeight} pixels</span>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Toggle Availability</h4>
                  <p className="text-sm text-muted-foreground">
                    Control whether this media space is available for booking
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">
                    {isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                  <Switch
                    checked={isAvailable}
                    onCheckedChange={handleToggleAvailability}
                  />
                </div>
              </div>
            </Card>

            {/* Booking Level Chart */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-medium">Booking Level of this board</h3>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Booked</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-300 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Request</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <button className="text-muted-foreground hover:text-foreground">Daily</button>
                    <button className="text-muted-foreground hover:text-foreground">Weekly</button>
                    <button className="bg-gray-900 text-white px-3 py-1 rounded-md">Annually</button>
                  </div>
                </div>
              </div>

              <div className="h-64 flex items-end justify-between space-x-2">
                {mediaData.bookingData.map((data, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="flex flex-col items-center space-y-1 w-full max-w-[40px]">
                      {/* Request bar (lighter purple) */}
                      <div 
                        className="w-full bg-purple-300 rounded-t-sm"
                        style={{ 
                          height: `${(data.request / maxValue) * 150}px`,
                          minHeight: '4px'
                        }}
                      ></div>
                      {/* Booked bar (darker purple) */}
                      <div 
                        className="w-full bg-purple-600 rounded-b-sm"
                        style={{ 
                          height: `${(data.booked / maxValue) * 150}px`,
                          minHeight: '4px'
                        }}
                      ></div>
                    </div>
                    <div className="text-xs text-center">
                      <div className="text-muted-foreground">{data.month}</div>
                      <div className="text-muted-foreground">{data.year}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Single Description - Pricing */}
            <Card className="p-6">
              <h3 className="font-medium mb-4">Single Description</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="text-sm">1 Month</span>
                  <span className="font-medium">{formatCurrency(mediaData.pricing['1Month'])}</span>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="text-sm">2 Months</span>
                  <span className="font-medium">{formatCurrency(mediaData.pricing['2Months'])}</span>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="text-sm">3 Months</span>
                  <span className="font-medium">{formatCurrency(mediaData.pricing['3Months'])}</span>
                </div>
              </div>
            </Card>

            {/* Location Info */}
            <Card className="p-6">
              <h3 className="font-medium mb-4">Location Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Address:</span>
                  <span className="font-medium text-right">{mediaData.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Coordinates:</span>
                  <span className="font-medium">{mediaData.latitude}, {mediaData.longitude}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Facing:</span>
                  <span className="font-medium">{mediaData.facingRoad}</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                <MapPin className="w-4 h-4 mr-2" />
                View on Map
              </Button>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6">
              <h3 className="font-medium mb-4">Performance Summary</h3>
              <div className="space-y-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-medium text-blue-600">85%</div>
                  <div className="text-sm text-muted-foreground">Utilization Rate</div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-lg font-medium text-green-600">12</div>
                    <div className="text-xs text-muted-foreground">Active Campaigns</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-lg font-medium text-purple-600">8</div>
                    <div className="text-xs text-muted-foreground">Pending Requests</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="font-medium mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={handleEdit}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Media Details
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={handleShare}>
                  <Share className="w-4 h-4 mr-2" />
                  Share Media Space
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={handleQRCode}>
                  <QrCode className="w-4 h-4 mr-2" />
                  Generate QR Code
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}