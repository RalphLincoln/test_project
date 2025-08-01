import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { InteractiveMediaMap } from './InteractiveMediaMap';
import { MediaDetailsAnalytics } from './MediaDetailsAnalytics';
import { PremiumAnalyticsPanel } from './PremiumAnalyticsPanel';
import { RealTimeImpressionTracker } from './RealTimeImpressionTracker';
import { 
  ArrowLeft, MapPin, DollarSign, Calendar, Eye, Users, 
  Star, Bookmark, Share, Download, Filter
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EnhancedMediaDetailsPageProps {
  onBack: () => void;
  onBook?: () => void;
  isPremiumUser?: boolean;
  onUpgrade?: () => void;
  currentUser?: any;
}

export function EnhancedMediaDetailsPage({ 
  onBack, 
  onBook, 
  isPremiumUser = false, 
  onUpgrade,
  currentUser
}: EnhancedMediaDetailsPageProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [geofenceRadius, setGeofenceRadius] = useState(200);
  const [selectedMedia, setSelectedMedia] = useState({
    id: '1',
    name: 'Iyana-Ipaja Bus-stop Digital Board',
    location: { lat: 6.5673, lng: 3.2509 },
    address: 'Iyana-Ipaja Bus Stop, Lagos-Abeokuta Expressway, Lagos',
    type: 'digital' as const,
    size: '48 x 6 ft',
    price: 3000000,
    available: true,
    currentImpressions: 12547,
    peakImpressions: 18750,
    geofenceRadius: 200,
    advertiser: 'Available',
    description: 'Premium digital billboard strategically located at one of Lagos\' busiest bus stops. High visibility during peak traffic hours with excellent audience engagement rates.',
    amenities: ['LED Display', 'Weather Resistant', '24/7 Operation', 'Remote Content Management'],
    demographics: {
      primaryAge: '25-44',
      gender: '52% Male, 48% Female',
      income: 'Middle to Upper Income',
      interests: ['Technology', 'Automotive', 'Finance', 'Lifestyle']
    }
  });

  const handleMediaSelect = (media: any) => {
    setSelectedMedia(prev => ({ ...prev, ...media }));
  };

  const handleBooking = () => {
    if (onBook) {
      onBook();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-xl font-medium">{selectedMedia.name}</h1>
              <p className="text-sm text-muted-foreground flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {selectedMedia.address}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm">
              <Bookmark className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Share className="w-4 h-4" />
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            {selectedMedia.available && (
              <Button onClick={handleBooking} className="bg-blue-600 hover:bg-blue-700">
                <DollarSign className="w-4 h-4 mr-2" />
                Book Space
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-lg font-medium">₦{selectedMedia.price.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">per month</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Eye className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-lg font-medium">{selectedMedia.currentImpressions.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">daily impressions</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-lg font-medium">{selectedMedia.demographics.primaryAge}</div>
              <div className="text-sm text-muted-foreground">primary audience</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 mx-auto mb-2 flex items-center justify-center">
                {selectedMedia.available ? (
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                ) : (
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                )}
              </div>
              <div className="text-lg font-medium">
                {selectedMedia.available ? 'Available' : 'Booked'}
              </div>
              <div className="text-sm text-muted-foreground">
                {selectedMedia.available ? 'Ready to book' : selectedMedia.advertiser}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-6 w-full max-w-4xl mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="map">Interactive Map</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="realtime">Real-time</TabsTrigger>
            <TabsTrigger value="premium">
              <div className="flex items-center space-x-1">
                <Star className="w-3 h-3" />
                <span>AI Insights</span>
              </div>
            </TabsTrigger>
            <TabsTrigger value="booking">Booking</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Media Details */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Media Space Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=400&fit=crop"
                        alt="Billboard Location"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Type:</span>
                        <span className="ml-2 capitalize">{selectedMedia.type} Billboard</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Size:</span>
                        <span className="ml-2">{selectedMedia.size}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Location:</span>
                        <span className="ml-2">High Traffic Area</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Visibility:</span>
                        <span className="ml-2">Excellent</span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {selectedMedia.description}
                    </p>

                    <div>
                      <h4 className="font-medium mb-2">Amenities</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedMedia.amenities.map(amenity => (
                          <Badge key={amenity} variant="secondary">
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Target Demographics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Primary Age:</span>
                        <span className="ml-2">{selectedMedia.demographics.primaryAge}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Gender Split:</span>
                        <span className="ml-2">{selectedMedia.demographics.gender}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Income Level:</span>
                        <span className="ml-2">{selectedMedia.demographics.income}</span>
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-sm text-muted-foreground">Top Interests:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedMedia.demographics.interests.map(interest => (
                          <Badge key={interest} variant="outline">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Real-time Tracker Sidebar */}
              <div>
                <RealTimeImpressionTracker 
                  mediaId={selectedMedia.id}
                  geofenceRadius={geofenceRadius}
                />
              </div>
            </div>
          </TabsContent>

          {/* Interactive Map Tab */}
          <TabsContent value="map" className="space-y-6">
            <div className="h-96">
              <InteractiveMediaMap
                onMediaSelect={handleMediaSelect}
                selectedRadius={geofenceRadius}
                onRadiusChange={setGeofenceRadius}
              />
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <MediaDetailsAnalytics
              mediaId={selectedMedia.id}
              mediaName={selectedMedia.name}
              onBookMedia={selectedMedia.available ? handleBooking : undefined}
            />
          </TabsContent>

          {/* Real-time Tab */}
          <TabsContent value="realtime" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <RealTimeImpressionTracker 
                  mediaId={selectedMedia.id}
                  geofenceRadius={geofenceRadius}
                />
              </div>
              <div className="h-96">
                <InteractiveMediaMap
                  onMediaSelect={handleMediaSelect}
                  selectedRadius={geofenceRadius}
                  onRadiusChange={setGeofenceRadius}
                />
              </div>
            </div>
          </TabsContent>

          {/* Premium AI Insights Tab */}
          <TabsContent value="premium" className="space-y-6">
            <PremiumAnalyticsPanel
              mediaId={selectedMedia.id}
              isPremium={isPremiumUser}
              onUpgrade={onUpgrade}
            />
          </TabsContent>

          {/* Booking Tab */}
          <TabsContent value="booking" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Monthly Rate:</span>
                      <span className="font-medium">₦{selectedMedia.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Expected Impressions:</span>
                      <span className="font-medium">{(selectedMedia.currentImpressions * 30).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cost Per Impression:</span>
                      <span className="font-medium">₦{(selectedMedia.price / (selectedMedia.currentImpressions * 30)).toFixed(2)}</span>
                    </div>
                  </div>

                  {selectedMedia.available ? (
                    <Button onClick={handleBooking} className="w-full">
                      Proceed to Booking
                    </Button>
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-muted-foreground mb-3">
                        This space is currently unavailable
                      </p>
                      <Button variant="outline" className="w-full">
                        Notify When Available
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Historical Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-medium text-green-600">8.7/10</div>
                      <div className="text-sm text-muted-foreground">Performance Score</div>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span>Avg. Daily Impressions:</span>
                        <span>{selectedMedia.currentImpressions.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Peak Performance:</span>
                        <span>6-8 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Audience Engagement:</span>
                        <span>Above Average</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Location Rating:</span>
                        <span className="flex items-center">
                          4.8 <Star className="w-3 h-3 text-yellow-500 ml-1" />
                        </span>
                      </div>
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