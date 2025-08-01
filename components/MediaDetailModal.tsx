import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { 
  X, 
  Expand, 
  Heart, 
  Eye, 
  Users,
  Bell,
  ShoppingCart,
  Calendar,
  MapPin,
  Info
} from 'lucide-react';

export interface MediaSpace {
  id: string;
  name: string;
  location: string;
  image: string;
  type: 'static' | 'digital';
  available: boolean;
  price: number;
  priceUnit: 'month' | 'week';
  impressions: number;
  viewers: number;
  boardStats: {
    orientation: string;
    facingRead: string;
    latitude: number;
    longitude: number;
    dimensions: string;
    creativeSize: string;
  };
  reservationExpiry?: Date;
  bookedBy?: string;
}

interface MediaDetailModalProps {
  media: MediaSpace | null;
  isOpen: boolean;
  onClose: () => void;
  onReserve?: (media: MediaSpace, duration: number) => void;
  onAddToCart?: (media: MediaSpace, duration: number) => void;
  onNotifyWhenAvailable?: (media: MediaSpace) => void;
  onExpand?: (media: MediaSpace) => void;
  onViewDetails?: (media: MediaSpace) => void;
}

const durationOptions = [
  { label: '1 Month', value: 1, price: 860000 },
  { label: '2 Months', value: 2, price: 1720000 },
  { label: '4 Months', value: 4, price: 2440000 }
];

export function MediaDetailModal({ 
  media, 
  isOpen, 
  onClose, 
  onReserve, 
  onAddToCart, 
  onNotifyWhenAvailable, 
  onExpand,
  onViewDetails 
}: MediaDetailModalProps) {
  const [selectedDuration, setSelectedDuration] = useState(4);
  const [customDuration, setCustomDuration] = useState('');
  const [estimatedPrice, setEstimatedPrice] = useState(2440000);
  const [totalImpressions, setTotalImpressions] = useState(89000);
  const [isNotificationSet, setIsNotificationSet] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  useEffect(() => {
    if (media) {
      // Calculate estimated price based on duration
      const basePrice = media.price;
      const duration = customDuration ? parseInt(customDuration) : selectedDuration;
      const calculatedPrice = basePrice * duration;
      setEstimatedPrice(calculatedPrice);
      
      // Calculate total impressions estimate
      const baseImpressions = media.impressions;
      const calculatedImpressions = Math.floor(baseImpressions * duration / 4); // Assuming 4 months base
      setTotalImpressions(calculatedImpressions);
    }
  }, [media, selectedDuration, customDuration]);

  const handleNotifyWhenAvailable = () => {
    if (media && onNotifyWhenAvailable) {
      onNotifyWhenAvailable(media);
      setIsNotificationSet(true);
      toast.success('You will be notified when this media becomes available');
    }
  };

  const handleReserve = () => {
    if (media && onReserve) {
      const duration = customDuration ? parseInt(customDuration) : selectedDuration;
      onReserve(media, duration);
      onClose();
    }
  };

  const handleAddToCart = () => {
    if (media && onAddToCart) {
      const duration = customDuration ? parseInt(customDuration) : selectedDuration;
      onAddToCart(media, duration);
      toast.success('Media added to cart successfully');
      onClose();
    }
  };

  const handleExpand = () => {
    if (media && onExpand) {
      onExpand(media);
      onClose();
    }
  };

  const handleViewDetails = () => {
    if (media && onViewDetails) {
      onViewDetails(media);
      onClose();
    }
  };

  const formatPrice = (price: number) => {
    return `NGN ${price.toLocaleString()}`;
  };

  const formatImpressions = (impressions: number) => {
    if (impressions >= 1000) {
      return `${(impressions / 1000).toFixed(0)}K`;
    }
    return impressions.toString();
  };

  if (!media) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto w-[95vw] md:w-auto">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={handleExpand}>
              <Expand className="w-4 h-4" />
            </Button>
            {onViewDetails && (
              <Button variant="outline" size="sm" onClick={handleViewDetails}>
                <Info className="w-4 h-4 mr-1" />
                Analytics
              </Button>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Heart className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <DialogTitle className="text-xl font-medium">{media.name}</DialogTitle>
              <DialogDescription className="mt-1">
                {typeof media.location === 'string' ? media.location : 'Unknown Location'}
              </DialogDescription>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant={media.available ? 'default' : 'destructive'}>
                {media.available ? 'Available' : 'Unavailable'}
              </Badge>
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <Eye className="w-4 h-4" />
                <span>{media.viewers} others are viewing this board</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {media.available ? (
            <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-4">
              <Button variant="outline" className="flex-1" onClick={handleReserve}>
                Reserve
              </Button>
              <Button className="flex-1" onClick={handleAddToCart}>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to cart
              </Button>
            </div>
          ) : (
            <Button 
              className="w-full bg-red-600 hover:bg-red-700" 
              onClick={handleNotifyWhenAvailable}
              disabled={isNotificationSet}
            >
              <Bell className="w-4 h-4 mr-2" />
              {isNotificationSet ? 'Notification Set' : 'Notify me when available'}
            </Button>
          )}

          {/* Media Image */}
          <div className="relative">
            <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
              <ImageWithFallback
                src={media.image}
                alt={media.name}
                className="w-full h-full object-cover"
                onLoad={() => setImageLoading(false)}
              />
              {imageLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              )}
            </div>
            <div className="absolute bottom-4 left-4">
              <Badge variant="secondary" className="bg-blue-600 text-white">
                1 Board • {media.type === 'static' ? 'Static' : 'Digital'}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Board Stats */}
            <Card className="p-4">
              <h3 className="font-medium mb-4 text-muted-foreground">Board Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Orientation</span>
                  <span className="text-sm font-medium">{media.boardStats.orientation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Facing Read</span>
                  <span className="text-sm font-medium">{media.boardStats.facingRead}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Latitude</span>
                  <span className="text-sm font-medium">{media.boardStats.latitude.toString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Longitude</span>
                  <span className="text-sm font-medium">{media.boardStats.longitude.toString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Width / Height</span>
                  <span className="text-sm font-medium">{media.boardStats.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Creative Size</span>
                  <span className="text-sm font-medium">{media.boardStats.creativeSize}</span>
                </div>
              </div>
              <Button variant="link" className="p-0 h-auto mt-4 text-blue-600">
                Click for print template
              </Button>
            </Card>

            {/* Duration Selection - Only for available media */}
            {media.available && (
              <Card className="p-4">
                <h3 className="font-medium mb-4 text-muted-foreground">Select Duration</h3>
                <div className="space-y-3">
                  {durationOptions.map((option) => (
                    <div
                      key={option.value}
                      className={`flex justify-between items-center p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedDuration === option.value && !customDuration
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:bg-muted/50'
                      }`}
                      onClick={() => {
                        setSelectedDuration(option.value);
                        setCustomDuration('');
                      }}
                    >
                      <span className="text-sm font-medium">{option.label}</span>
                      <span className="text-sm font-medium">{formatPrice(option.price)}</span>
                    </div>
                  ))}
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Custom Duration</span>
                      <span>Estimated Price</span>
                    </div>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Enter number of weeks"
                        value={customDuration}
                        onChange={(e) => {
                          setCustomDuration(e.target.value);
                          setSelectedDuration(0);
                        }}
                        type="number"
                        min="1"
                        className="flex-1"
                      />
                      <Input
                        value={customDuration ? formatPrice(estimatedPrice) : 'NGN 700,000'}
                        readOnly
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Impression Summary - Only for available media */}
          {media.available && (
            <Card className="p-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">
                    {customDuration ? customDuration : selectedDuration}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {customDuration ? 'Weeks' : 'Months'}
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{formatImpressions(totalImpressions)}</div>
                  <div className="text-sm text-muted-foreground">Total Impression Est</div>
                </div>
              </div>
            </Card>
          )}

          {/* Media ID */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Media ID: {media.id}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}