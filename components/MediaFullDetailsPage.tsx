import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MediaSpace } from './MediaDetailModal';
import { toast } from 'sonner@2.0.3';
import { 
  ChevronLeft, 
  Heart, 
  Eye, 
  Bell, 
  ShoppingCart, 
  Calendar, 
  MapPin, 
  Info,
  Star,
  TrendingUp,
  Users,
  Clock,
  Camera,
  Maximize
} from 'lucide-react';

interface MediaFullDetailsPageProps {
  media: MediaSpace;
  onBack: () => void;
  onReserve?: (media: MediaSpace, duration: number) => void;
  onAddToCart?: (media: MediaSpace, duration: number) => void;
  onNotifyWhenAvailable?: (media: MediaSpace) => void;
}

const durationOptions = [
  { label: '1 Month', value: 1, price: 860000 },
  { label: '2 Months', value: 2, price: 1720000 },
  { label: '4 Months', value: 4, price: 2440000 }
];

const mockTrafficData = [
  { time: '6AM', traffic: 45 },
  { time: '9AM', traffic: 85 },
  { time: '12PM', traffic: 90 },
  { time: '3PM', traffic: 75 },
  { time: '6PM', traffic: 95 },
  { time: '9PM', traffic: 60 },
  { time: '12AM', traffic: 30 }
];

const mockNearbyLocations = [
  { name: 'Shopping Mall', distance: '0.2km', type: 'Commercial' },
  { name: 'Bus Terminal', distance: '0.1km', type: 'Transport' },
  { name: 'University', distance: '0.5km', type: 'Education' },
  { name: 'Hospital', distance: '0.8km', type: 'Healthcare' }
];

export function MediaFullDetailsPage({ 
  media, 
  onBack, 
  onReserve, 
  onAddToCart, 
  onNotifyWhenAvailable 
}: MediaFullDetailsPageProps) {
  const [selectedDuration, setSelectedDuration] = useState(4);
  const [customDuration, setCustomDuration] = useState('');
  const [estimatedPrice, setEstimatedPrice] = useState(2440000);
  const [totalImpressions, setTotalImpressions] = useState(89000);
  const [isNotificationSet, setIsNotificationSet] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const mockImages = [
    media.image,
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=600&fit=crop'
  ];

  const handleNotifyWhenAvailable = () => {
    if (onNotifyWhenAvailable) {
      onNotifyWhenAvailable(media);
      setIsNotificationSet(true);
      toast.success('You will be notified when this media becomes available');
    }
  };

  const handleReserve = () => {
    if (onReserve) {
      const duration = customDuration ? parseInt(customDuration) : selectedDuration;
      onReserve(media, duration);
      toast.success('Media reserved successfully and added to cart');
    }
  };

  const handleAddToCart = () => {
    if (onAddToCart) {
      const duration = customDuration ? parseInt(customDuration) : selectedDuration;
      onAddToCart(media, duration);
      toast.success('Media added to cart successfully');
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

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b p-6 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-medium">{media.name}</h1>
                <p className="text-muted-foreground">{media.location}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant={media.available ? 'default' : 'destructive'}>
                {media.available ? 'Available' : 'Unavailable'}
              </Badge>
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <Eye className="w-4 h-4" />
                <span>{media.viewers} others are viewing</span>
              </div>
              <Button variant="ghost" size="sm">
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <Card className="p-6">
                <div className="space-y-4">
                  <div className="aspect-video rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src={mockImages[activeImageIndex]}
                      alt={media.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex space-x-2">
                    {mockImages.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveImageIndex(index)}
                        className={`w-20 h-16 rounded overflow-hidden border-2 ${
                          activeImageIndex === index ? 'border-primary' : 'border-transparent'
                        }`}
                      >
                        <ImageWithFallback
                          src={image}
                          alt={`${media.name} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Media Information Tabs */}
              <Tabs defaultValue="details" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="location">Location</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>
                
                <TabsContent value="details" className="space-y-4">
                  <Card className="p-6">
                    <h3 className="font-medium mb-4">Board Specifications</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Dimensions</p>
                        <p className="font-medium">{media.boardStats.dimensions}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Type</p>
                        <p className="font-medium capitalize">{media.type}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Orientation</p>
                        <p className="font-medium">{media.boardStats.orientation}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Facing</p>
                        <p className="font-medium">{media.boardStats.facingRead}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Creative Size</p>
                        <p className="font-medium">{media.boardStats.creativeSize}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Illumination</p>
                        <p className="font-medium">LED Backlit</p>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
                
                <TabsContent value="analytics" className="space-y-4">
                  <Card className="p-6">
                    <h3 className="font-medium mb-4">Traffic Analytics</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {formatImpressions(media.impressions)}
                          </div>
                          <p className="text-sm text-muted-foreground">Daily Impressions</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">95%</div>
                          <p className="text-sm text-muted-foreground">Visibility Rate</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600">4.2s</div>
                          <p className="text-sm text-muted-foreground">Avg. View Time</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <p className="text-sm font-medium">Traffic Pattern</p>
                        {mockTrafficData.map((data, index) => (
                          <div key={index} className="flex items-center space-x-4">
                            <div className="w-12 text-sm">{data.time}</div>
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full" 
                                style={{ width: `${data.traffic}%` }}
                              />
                            </div>
                            <div className="w-8 text-sm text-muted-foreground">{data.traffic}%</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </TabsContent>
                
                <TabsContent value="location" className="space-y-4">
                  <Card className="p-6">
                    <h3 className="font-medium mb-4">Location Details</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Latitude</p>
                          <p className="font-medium">{media.boardStats.latitude}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Longitude</p>
                          <p className="font-medium">{media.boardStats.longitude}</p>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium mb-2">Nearby Locations</p>
                        <div className="space-y-2">
                          {mockNearbyLocations.map((location, index) => (
                            <div key={index} className="flex items-center justify-between py-2 border-b">
                              <div>
                                <p className="font-medium">{location.name}</p>
                                <p className="text-sm text-muted-foreground">{location.type}</p>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {location.distance}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
                
                <TabsContent value="reviews" className="space-y-4">
                  <Card className="p-6">
                    <h3 className="font-medium mb-4">Customer Reviews</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="text-3xl font-bold">4.5</div>
                        <div className="flex items-center space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star 
                              key={star} 
                              className={`w-4 h-4 ${star <= 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <div className="text-sm text-muted-foreground">Based on 24 reviews</div>
                      </div>
                      
                      <div className="space-y-4">
                        {[
                          { name: 'Sarah Johnson', rating: 5, comment: 'Excellent visibility and great location. Our campaign performed very well.', date: '2 weeks ago' },
                          { name: 'Mike Chen', rating: 4, comment: 'Good traffic flow, though visibility could be better during rush hours.', date: '1 month ago' },
                          { name: 'Emma Davis', rating: 5, comment: 'Perfect for our target audience. Great impressions and engagement.', date: '2 months ago' }
                        ].map((review, index) => (
                          <div key={index} className="border-b pb-4">
                            <div className="flex items-center space-x-4 mb-2">
                              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                                {review.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <p className="font-medium">{review.name}</p>
                                <div className="flex items-center space-x-2">
                                  <div className="flex items-center space-x-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <Star 
                                        key={star} 
                                        className={`w-3 h-3 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                                      />
                                    ))}
                                  </div>
                                  <span className="text-sm text-muted-foreground">{review.date}</span>
                                </div>
                              </div>
                            </div>
                            <p className="text-sm">{review.comment}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Action Buttons */}
              <Card className="p-6">
                {media.available ? (
                  <div className="space-y-4">
                    <div className="flex space-x-2">
                      <Button variant="outline" className="flex-1" onClick={handleReserve}>
                        Reserve
                      </Button>
                      <Button className="flex-1" onClick={handleAddToCart}>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to cart
                      </Button>
                    </div>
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
              </Card>

              {/* Duration Selection - Only for available media */}
              {media.available && (
                <Card className="p-6">
                  <h3 className="font-medium mb-4">Select Duration</h3>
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
                          placeholder="Enter weeks"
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

              {/* Quick Stats */}
              <Card className="p-6">
                <h3 className="font-medium mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Daily Impressions</span>
                    <span className="text-sm font-medium">{formatImpressions(media.impressions)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Current Viewers</span>
                    <span className="text-sm font-medium">{media.viewers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Visibility Score</span>
                    <span className="text-sm font-medium">95%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Average View Time</span>
                    <span className="text-sm font-medium">4.2s</span>
                  </div>
                </div>
              </Card>

              {/* Media ID */}
              <Card className="p-6">
                <h3 className="font-medium mb-2">Media Information</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Media ID</span>
                    <span className="text-sm font-medium">{media.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Board Type</span>
                    <span className="text-sm font-medium capitalize">{media.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <Badge variant={media.available ? 'default' : 'destructive'} className="text-xs">
                      {media.available ? 'Available' : 'Unavailable'}
                    </Badge>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}