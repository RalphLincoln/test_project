import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Slider } from './ui/slider';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useIsMobile } from './ui/use-mobile';
import oscarBillboard from 'figma:asset/88999bc7a2fa4f572753664538751647c2e297ae.png';
import highwayDigitalBillboard from 'figma:asset/3c8ee456433e71b3c765e2065b0c0864f667f487.png';
import nordstromBillboard from 'figma:asset/aea1bbba85eb184a6a20aea950b5507a203abeeb.png';
import { 
  MapPin, Users, Eye, Clock, Filter, Search, ZoomIn, ZoomOut,
  Layers, Navigation, Activity, TrendingUp, Target, Crown, ShoppingCart, Check, Bell, List
} from 'lucide-react';

interface MediaSpace {
  id: string;
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  price: number;
  priceUnit: string;
  type: 'digital' | 'static';
  available: boolean;
  isPurchased?: boolean;
  image: string;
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
}

interface InteractiveMediaMapProps {
  mediaSpaces: MediaSpace[];
  onMediaClick: (media: MediaSpace) => void;
  onAddToCart?: (media: MediaSpace) => void;
  isInCart?: (mediaId: string) => boolean;
  onNotifyWhenAvailable?: (media: MediaSpace) => void;
  currentUser?: {
    isPremium?: boolean;
  };
}

export function InteractiveMediaMap({ 
  mediaSpaces, 
  onMediaClick, 
  onAddToCart, 
  isInCart,
  onNotifyWhenAvailable,
  currentUser 
}: InteractiveMediaMapProps) {
  const [selectedMedia, setSelectedMedia] = useState<MediaSpace | null>(null);
  const [zoom, setZoom] = useState(11);
  const [showSidebar, setShowSidebar] = useState(false);
  const [sidebarView, setSidebarView] = useState<'filters' | 'list'>('list');
  const [mapStyle, setMapStyle] = useState('standard');
  const [priceRange, setPriceRange] = useState([0, 2000000]);
  const [impressionRange, setImpressionRange] = useState([0, 3000000]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['digital', 'static']);
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const isMobile = useIsMobile();

  // Filter media spaces based on current filters
  const filteredMediaSpaces = mediaSpaces.filter(media => {
    const matchesPrice = media.price >= priceRange[0] && media.price <= priceRange[1];
    const matchesImpressions = media.impressions >= impressionRange[0] && media.impressions <= impressionRange[1];
    const matchesType = selectedTypes.includes(media.type);
    const matchesAvailability = !showAvailableOnly || media.available;
    
    return matchesPrice && matchesImpressions && matchesType && matchesAvailability;
  });

  const handleMediaClick = (media: MediaSpace) => {
    setSelectedMedia(media);
    onMediaClick(media);
  };

  const handleAddToCart = (media: MediaSpace, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(media);
    }
  };

  const handleNotifyMe = (media: MediaSpace, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNotifyWhenAvailable) {
      onNotifyWhenAvailable(media);
    }
  };

  const formatPrice = (price: number) => {
    return `₦${price.toLocaleString()}`;
  };

  const formatImpressions = (impressions: number) => {
    if (impressions >= 1000000) {
      return `${(impressions / 1000000).toFixed(1)}M`;
    }
    if (impressions >= 1000) {
      return `${(impressions / 1000).toFixed(0)}K`;
    }
    return impressions.toString();
  };

  return (
    <div className="h-full flex flex-col md:flex-row">
      {/* Map Area */}
      <div className="flex-1 relative bg-slate-100 rounded-lg overflow-hidden">
        {/* Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
          {/* Mock Map Grid */}
          <div className="absolute inset-0 opacity-20">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={`h-${i}`}
                className="absolute w-full border-t border-gray-300"
                style={{ top: `${i * 5}%` }}
              />
            ))}
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={`v-${i}`}
                className="absolute h-full border-l border-gray-300"
                style={{ left: `${i * 5}%` }}
              />
            ))}
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/90 backdrop-blur-sm"
              onClick={() => setZoom(Math.min(zoom + 1, 18))}
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-white/90 backdrop-blur-sm"
              onClick={() => setZoom(Math.max(zoom - 1, 8))}
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-white/90 backdrop-blur-sm"
              onClick={() => {
                setShowSidebar(!showSidebar);
                setSidebarView('filters');
              }}
            >
              <Filter className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-white/90 backdrop-blur-sm"
              onClick={() => {
                setShowSidebar(!showSidebar);
                setSidebarView('list');
              }}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>

          {/* Style Selector */}
          <div className="absolute top-4 left-4 z-10">
            <Select value={mapStyle} onValueChange={setMapStyle}>
              <SelectTrigger className="w-32 bg-white/90 backdrop-blur-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standard">Standard</SelectItem>
                <SelectItem value="satellite">Satellite</SelectItem>
                <SelectItem value="terrain">Terrain</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Media Space Markers */}
          {filteredMediaSpaces.map((media, index) => {
            const x = 20 + (index % 5) * 15 + Math.random() * 10;
            const y = 20 + Math.floor(index / 5) * 15 + Math.random() * 10;
            
            return (
              <div
                key={media.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20"
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => handleMediaClick(media)}
              >
                {/* Media Marker */}
                <div className={`relative ${selectedMedia?.id === media.id ? 'scale-110' : 'hover:scale-105'} transition-transform`}>
                  <div className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                    media.available 
                      ? 'bg-green-500' 
                      : 'bg-orange-500'
                  }`}>
                    {media.type === 'digital' ? (
                      <div className="w-3 h-3 bg-white rounded-sm" />
                    ) : (
                      <div className="w-3 h-2 bg-white rounded-sm" />
                    )}
                  </div>
                  
                  {/* Premium indicator */}
                  {currentUser?.isPremium && media.impressions > 1000000 && (
                    <Crown className="absolute -top-1 -right-1 w-3 h-3 text-yellow-500" />
                  )}
                  
                  {/* Price label */}
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs whitespace-nowrap shadow-md">
                    {formatPrice(media.price)}/month
                  </div>
                </div>

                {/* Expanded card on selection */}
                {selectedMedia?.id === media.id && (
                  <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-72 bg-white rounded-lg shadow-xl p-3 z-30">
                    <div className="flex items-start space-x-3">
                      <div className="w-16 h-12 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                        <ImageWithFallback
                          src={media.image}
                          alt={media.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="text-sm font-medium truncate pr-2">{media.name}</h4>
                          <Badge 
                            variant={media.available ? 'default' : 'secondary'}
                            className={`text-xs ${
                              media.available ? 'bg-green-600 text-white' : 'bg-orange-600 text-white'
                            }`}
                          >
                            {media.available ? 'Available' : 'Purchased'}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center text-xs text-muted-foreground mb-2">
                          <MapPin className="w-3 h-3 mr-1 flex-shrink-0" />
                          <span className="truncate">{media.location}</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                          <div className="flex items-center">
                            <Users className="w-3 h-3 mr-1 text-muted-foreground" />
                            <span>{formatImpressions(media.impressions)}</span>
                          </div>
                          <div className="flex items-center">
                            <Eye className="w-3 h-3 mr-1 text-muted-foreground" />
                            <span>{media.viewers}K viewing</span>
                          </div>
                        </div>
                        
                        <div className="text-xs text-muted-foreground mb-3">
                          <div className="flex justify-between">
                            <span>Price:</span>
                            <span className="font-medium text-green-600">{formatPrice(media.price)}/month</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Type:</span>
                            <span className="font-medium">{media.type === 'digital' ? 'Digital' : 'Static'}</span>
                          </div>
                        </div>

                        <div className="flex space-x-2 pt-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 text-xs h-7"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMediaClick(media);
                            }}
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          {media.available && onAddToCart && (
                            <Button 
                              size="sm" 
                              className={`flex-1 text-xs h-7 ${
                                isInCart && isInCart(media.id) 
                                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                                  : 'bg-blue-600 hover:bg-blue-700 text-white'
                              }`}
                              onClick={(e) => handleAddToCart(media, e)}
                              disabled={isInCart && isInCart(media.id)}
                            >
                              {isInCart && isInCart(media.id) ? (
                                <>
                                  <Check className="w-3 h-3 mr-1" />
                                  Added
                                </>
                              ) : (
                                <>
                                  <ShoppingCart className="w-3 h-3 mr-1" />
                                  Add
                                </>
                              )}
                            </Button>
                          )}
                          {!media.available && onNotifyWhenAvailable && (
                            <Button 
                              variant="secondary"
                              size="sm" 
                              className="flex-1 text-xs h-7 bg-orange-100 hover:bg-orange-200 text-orange-700 border-orange-200"
                              onClick={(e) => handleNotifyMe(media, e)}
                            >
                              <Bell className="w-3 h-3 mr-1" />
                              Notify me
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-xs">
            <h4 className="font-medium mb-2">Legend</h4>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span>Purchased</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-2 bg-gray-400 rounded-sm"></div>
                <span>Static Billboard</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-400 rounded-sm"></div>
                <span>Digital Display</span>
              </div>
            </div>
          </div>

          {/* Stats Panel */}
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between space-x-4">
                <span className="text-muted-foreground">Total Spaces:</span>
                <span className="font-medium">{filteredMediaSpaces.length}</span>
              </div>
              <div className="flex justify-between space-x-4">
                <span className="text-muted-foreground">Available:</span>
                <span className="font-medium text-green-600">
                  {filteredMediaSpaces.filter(m => m.available).length}
                </span>
              </div>
              <div className="flex justify-between space-x-4">
                <span className="text-muted-foreground">Purchased:</span>
                <span className="font-medium text-orange-600">
                  {filteredMediaSpaces.filter(m => !m.available).length}
                </span>
              </div>
              <div className="flex justify-between space-x-4">
                <span className="text-muted-foreground">Zoom:</span>
                <span className="font-medium">{zoom}x</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile overlay for selected media */}
        {isMobile && selectedMedia && (
          <div className="absolute inset-x-0 bottom-0 bg-white border-t rounded-t-lg p-4 z-40">
            <div className="flex items-start space-x-3">
              <div className="w-16 h-12 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                <ImageWithFallback
                  src={selectedMedia.image}
                  alt={selectedMedia.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="text-sm font-medium truncate pr-2">{selectedMedia.name}</h4>
                  <Badge 
                    variant={selectedMedia.available ? 'default' : 'secondary'}
                    className={`text-xs ${
                      selectedMedia.available ? 'bg-green-600 text-white' : 'bg-orange-600 text-white'
                    }`}
                  >
                    {selectedMedia.available ? 'Available' : 'Purchased'}
                  </Badge>
                </div>
                
                <div className="flex items-center text-xs text-muted-foreground mb-2">
                  <MapPin className="w-3 h-3 mr-1 flex-shrink-0" />
                  <span className="truncate">{selectedMedia.location}</span>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 text-xs h-8"
                    onClick={() => handleMediaClick(selectedMedia)}
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    View Details
                  </Button>
                  {selectedMedia.available && onAddToCart && (
                    <Button 
                      size="sm" 
                      className={`flex-1 text-xs h-8 ${
                        isInCart && isInCart(selectedMedia.id) 
                          ? 'bg-green-600 hover:bg-green-700 text-white' 
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                      onClick={(e) => handleAddToCart(selectedMedia, e)}
                      disabled={isInCart && isInCart(selectedMedia.id)}
                    >
                      {isInCart && isInCart(selectedMedia.id) ? (
                        <>
                          <Check className="w-3 h-3 mr-1" />
                          Added
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-3 h-3 mr-1" />
                          Add to Cart
                        </>
                      )}
                    </Button>
                  )}
                  {!selectedMedia.available && onNotifyWhenAvailable && (
                    <Button 
                      variant="secondary"
                      size="sm" 
                      className="flex-1 text-xs h-8 bg-orange-100 hover:bg-orange-200 text-orange-700 border-orange-200"
                      onClick={(e) => handleNotifyMe(selectedMedia, e)}
                    >
                      <Bell className="w-3 h-3 mr-1" />
                      Notify me
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sidebar - Filters or Media List */}
      {showSidebar && (
        <div className="w-full md:w-96 bg-card border-l border-border overflow-y-auto">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium">
                {sidebarView === 'filters' ? 'Map Filters' : 'Media Locations'}
              </h3>
              <div className="flex items-center space-x-2">
                <div className="flex rounded-md border bg-muted p-1">
                  <Button
                    variant={sidebarView === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setSidebarView('list')}
                    className="px-2 py-1 text-xs"
                  >
                    <List className="w-3 h-3 mr-1" />
                    List
                  </Button>
                  <Button
                    variant={sidebarView === 'filters' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setSidebarView('filters')}
                    className="px-2 py-1 text-xs"
                  >
                    <Filter className="w-3 h-3 mr-1" />
                    Filters
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSidebar(false)}
                  className="p-1"
                >
                  ×
                </Button>
              </div>
            </div>
            
            {sidebarView === 'list' && (
              <div className="text-sm text-muted-foreground">
                {filteredMediaSpaces.length} media space{filteredMediaSpaces.length !== 1 ? 's' : ''} found
              </div>
            )}
          </div>

          {/* Filters Panel */}
          {sidebarView === 'filters' && (
            <div className="p-4 space-y-4">
              {/* Price Range */}
              <div>
                <label className="text-sm font-medium mb-2 block">Price Range</label>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={2000000}
                  step={50000}
                  className="mb-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>₦{priceRange[0].toLocaleString()}</span>
                  <span>₦{priceRange[1].toLocaleString()}</span>
                </div>
              </div>

              {/* Impressions Range */}
              <div>
                <label className="text-sm font-medium mb-2 block">Monthly Impressions</label>
                <Slider
                  value={impressionRange}
                  onValueChange={setImpressionRange}
                  max={3000000}
                  step={100000}
                  className="mb-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{formatImpressions(impressionRange[0])}</span>
                  <span>{formatImpressions(impressionRange[1])}</span>
                </div>
              </div>

              {/* Media Type */}
              <div>
                <label className="text-sm font-medium mb-2 block">Media Type</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes('digital')}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedTypes([...selectedTypes, 'digital']);
                        } else {
                          setSelectedTypes(selectedTypes.filter(t => t !== 'digital'));
                        }
                      }}
                      className="rounded"
                    />
                    <span>Digital Displays</span>
                  </label>
                  <label className="flex items-center space-x-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes('static')}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedTypes([...selectedTypes, 'static']);
                        } else {
                          setSelectedTypes(selectedTypes.filter(t => t !== 'static'));
                        }
                      }}
                      className="rounded"
                    />
                    <span>Static Billboards</span>
                  </label>
                </div>
              </div>

              {/* Availability Filter */}
              <div>
                <label className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    checked={showAvailableOnly}
                    onChange={(e) => setShowAvailableOnly(e.target.checked)}
                    className="rounded"
                  />
                  <span>Show available only</span>
                </label>
              </div>

              {/* Reset Filters */}
              <Button
                variant="outline"
                onClick={() => {
                  setPriceRange([0, 2000000]);
                  setImpressionRange([0, 3000000]);
                  setSelectedTypes(['digital', 'static']);
                  setShowAvailableOnly(false);
                }}
                className="w-full"
              >
                Reset Filters
              </Button>
            </div>
          )}

          {/* Media List */}
          {sidebarView === 'list' && (
            <div className="p-4 space-y-3">
              {filteredMediaSpaces.map((media) => (
                <Card 
                  key={media.id} 
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedMedia?.id === media.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                  onClick={() => handleMediaClick(media)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-16 h-12 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                        <ImageWithFallback
                          src={media.image}
                          alt={media.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="text-sm font-medium truncate pr-2">{media.name}</h4>
                          <Badge 
                            variant={media.available ? 'default' : 'secondary'}
                            className={`text-xs ${
                              media.available ? 'bg-green-600 text-white' : 'bg-orange-600 text-white'
                            }`}
                          >
                            {media.available ? 'Available' : 'Purchased'}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center text-xs text-muted-foreground mb-2">
                          <MapPin className="w-3 h-3 mr-1 flex-shrink-0" />
                          <span className="truncate">{media.location}</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                          <div className="flex items-center">
                            <Users className="w-3 h-3 mr-1 text-muted-foreground" />
                            <span>{formatImpressions(media.impressions)}</span>
                          </div>
                          <div className="flex items-center">
                            <Eye className="w-3 h-3 mr-1 text-muted-foreground" />
                            <span>{media.viewers}K viewing</span>
                          </div>
                        </div>
                        
                        <div className="text-xs text-muted-foreground mb-3">
                          <div className="flex justify-between">
                            <span>Price:</span>
                            <span className="font-medium text-green-600">{formatPrice(media.price)}/month</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Type:</span>
                            <span className="font-medium">{media.type === 'digital' ? 'Digital' : 'Static'}</span>
                          </div>
                        </div>

                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 text-xs h-7"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMediaClick(media);
                            }}
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          {media.available && onAddToCart && (
                            <Button 
                              size="sm" 
                              className={`flex-1 text-xs h-7 ${
                                isInCart && isInCart(media.id) 
                                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                                  : 'bg-blue-600 hover:bg-blue-700 text-white'
                              }`}
                              onClick={(e) => handleAddToCart(media, e)}
                              disabled={isInCart && isInCart(media.id)}
                            >
                              {isInCart && isInCart(media.id) ? (
                                <>
                                  <Check className="w-3 h-3 mr-1" />
                                  Added
                                </>
                              ) : (
                                <>
                                  <ShoppingCart className="w-3 h-3 mr-1" />
                                  Add
                                </>
                              )}
                            </Button>
                          )}
                          {!media.available && onNotifyWhenAvailable && (
                            <Button 
                              variant="secondary"
                              size="sm" 
                              className="flex-1 text-xs h-7 bg-orange-100 hover:bg-orange-200 text-orange-700 border-orange-200"
                              onClick={(e) => handleNotifyMe(media, e)}
                            >
                              <Bell className="w-3 h-3 mr-1" />
                              Notify me
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {filteredMediaSpaces.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="text-sm">No media spaces found</p>
                  <p className="text-xs mt-1">Try adjusting your filters</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}