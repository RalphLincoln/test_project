import React, { useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MediaSpace } from './MediaDetailModal';
import { 
  MapPin, 
  Eye, 
  DollarSign, 
  Calendar, 
  Monitor,
  Navigation
} from 'lucide-react';

interface MapViewProps {
  mediaSpaces: MediaSpace[];
  onMediaClick: (media: MediaSpace) => void;
  selectedAudience?: string;
}

export function MapView({ mediaSpaces, onMediaClick, selectedAudience = 'all' }: MapViewProps) {
  const [hoveredMedia, setHoveredMedia] = useState<string | null>(null);
  const [selectedPin, setSelectedPin] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState('availability');
  const [timeFilter, setTimeFilter] = useState('current');

  const formatPrice = (price: number) => {
    return `₦${price.toLocaleString()}`;
  };

  const formatImpressions = (impressions: number) => {
    if (impressions >= 1000) {
      return `${(impressions / 1000).toFixed(0)}K`;
    }
    return impressions.toString();
  };

  // Define pin positions based on Lagos locations and the Figma layout
  const pinPositions = [
    { top: '28%', left: '42%' }, // Iyana-Ipaja (green)
    { top: '38%', left: '38%' }, // Araromi (green)
    { top: '32%', left: '30%' }, // Abule Egba (green)
    { top: '45%', left: '40%' }, // MMA Airport (red)
    { top: '52%', left: '45%' }, // Ojodu Berger (red)
    { top: '25%', left: '35%' }, // Agege (green)
    { top: '40%', left: '50%' }, // Ikeja City Mall (red)
  ];

  return (
    <div className="h-full flex">
      {/* Map Area */}
      <div className="flex-1 relative bg-gray-100">
        {/* Map Background with grid overlay like InteractiveMediaMap */}
        <div className="absolute inset-0 bg-gray-100">
          {/* Base map content */}
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('data:image/svg+xml;base64,${btoa(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
                  <!-- Map background - Lagos style -->
                  <rect width="1200" height="800" fill="#f8f9fa"/>
                  
                  ${selectedAudience !== 'all' ? `
                    <!-- Audience Geofencing Areas -->
                    <!-- High concentration area (blue) -->
                    <path d="M100 100 Q200 80 350 120 Q400 150 380 250 Q350 300 250 280 Q150 250 100 200 Z" 
                          fill="#3b82f6" opacity="0.3" stroke="#3b82f6" stroke-width="2"/>
                    
                    <!-- Medium concentration area (light blue) -->
                    <path d="M500 200 Q600 180 700 220 Q750 280 720 350 Q680 380 580 360 Q520 340 500 280 Z" 
                          fill="#60a5fa" opacity="0.2" stroke="#60a5fa" stroke-width="2"/>
                    
                    <!-- Low concentration area (red) -->
                    <path d="M800 300 Q900 280 1000 320 Q1050 380 1020 450 Q980 480 880 460 Q820 440 800 380 Z" 
                          fill="#ef4444" opacity="0.3" stroke="#ef4444" stroke-width="2"/>
                    
                    <!-- Small high-concentration pocket -->
                    <circle cx="300" cy="500" r="60" fill="#3b82f6" opacity="0.25" stroke="#3b82f6" stroke-width="2"/>
                  ` : ''}
                  
                  <!-- Lagos Lagoon (bottom right) -->
                  <path d="M800 600 Q900 580 1000 590 Q1100 600 1200 620 L1200 800 L800 800 Z" fill="#4a90e2" opacity="0.6"/>
                  
                  <!-- Major highways -->
                  <path d="M0 350 Q300 340 600 350 Q900 360 1200 350" stroke="#ffffff" stroke-width="12" fill="none"/>
                  <path d="M0 280 Q300 270 600 280 Q900 290 1200 280" stroke="#ffffff" stroke-width="8" fill="none"/>
                  <path d="M0 420 Q300 410 600 420 Q900 430 1200 420" stroke="#ffffff" stroke-width="8" fill="none"/>
                  
                  <!-- Vertical roads -->
                  <path d="M200 0 Q205 200 200 400 Q195 600 200 800" stroke="#ffffff" stroke-width="10" fill="none"/>
                  <path d="M400 0 Q405 200 400 400 Q395 600 400 800" stroke="#ffffff" stroke-width="8" fill="none"/>
                  <path d="M600 0 Q605 200 600 400 Q595 600 600 800" stroke="#ffffff" stroke-width="10" fill="none"/>
                  <path d="M800 0 Q805 200 800 400 Q795 600 800 800" stroke="#ffffff" stroke-width="8" fill="none"/>
                  
                  <!-- Residential areas -->
                  <rect x="50" y="50" width="120" height="180" fill="#e8f5e8" opacity="0.8" rx="8"/>
                  <rect x="220" y="100" width="150" height="120" fill="#e8f5e8" opacity="0.8" rx="8"/>
                  <rect x="450" y="80" width="130" height="160" fill="#e8f5e8" opacity="0.8" rx="8"/>
                  <rect x="650" y="120" width="140" height="100" fill="#e8f5e8" opacity="0.8" rx="8"/>
                  <rect x="850" y="60" width="160" height="140" fill="#e8f5e8" opacity="0.8" rx="8"/>
                  
                  <!-- Commercial/Industrial areas -->
                  <rect x="100" y="450" width="200" height="120" fill="#f0f0f0" opacity="0.9" rx="5"/>
                  <rect x="350" y="480" width="180" height="90" fill="#f0f0f0" opacity="0.9" rx="5"/>
                  <rect x="580" y="460" width="150" height="110" fill="#f0f0f0" opacity="0.9" rx="5"/>
                  
                  <!-- Airport area (Ikeja) -->
                  <ellipse cx="480" cy="380" rx="80" ry="40" fill="#d4d4d4" opacity="0.8"/>
                  <text x="480" y="385" text-anchor="middle" font-size="10" fill="#666">MMA</text>
                  
                  <!-- Parks and green spaces -->
                  <circle cx="320" cy="200" r="30" fill="#90ee90" opacity="0.7"/>
                  <circle cx="750" cy="320" r="25" fill="#90ee90" opacity="0.7"/>
                  <ellipse cx="150" cy="350" rx="40" ry="25" fill="#90ee90" opacity="0.7"/>
                  
                  <!-- Major landmarks -->
                  <rect x="590" y="340" width="30" height="30" fill="#ff6b6b" opacity="0.8" rx="3"/>
                  <rect x="380" y="320" width="25" height="25" fill="#4ecdc4" opacity="0.8" rx="3"/>
                </svg>
              `)}')`
            }}
          />
          
          {/* Grid overlay from InteractiveMediaMap */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(20)].map((_, i) => (
              <div key={`v-${i}`} className="absolute h-full w-px bg-gray-400" style={{ left: `${i * 5}%` }} />
            ))}
            {[...Array(15)].map((_, i) => (
              <div key={`h-${i}`} className="absolute w-full h-px bg-gray-400" style={{ top: `${i * 6.67}%` }} />
            ))}
          </div>
        </div>

        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-10 space-y-2">
          <Button variant="outline" size="sm" className="bg-white w-10 h-10 p-0">
            +
          </Button>
          <Button variant="outline" size="sm" className="bg-white w-10 h-10 p-0">
            -
          </Button>
        </div>

        {/* Enhanced Map Controls - Added from InteractiveMediaMap */}
        <div className="absolute top-4 left-4 z-10 space-y-2">
          <Select value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
            <SelectTrigger className="w-48 bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="impressions">Impressions Heatmap</SelectItem>
              <SelectItem value="availability">Availability Status</SelectItem>
              <SelectItem value="traffic">Traffic Density</SelectItem>
            </SelectContent>
          </Select>

          <Select value={timeFilter} onValueChange={setTimeFilter}>
            <SelectTrigger className="w-48 bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current">Current</SelectItem>
              <SelectItem value="8am-10am">8 AM - 10 AM</SelectItem>
              <SelectItem value="12pm-2pm">12 PM - 2 PM</SelectItem>
              <SelectItem value="5pm-7pm">5 PM - 7 PM</SelectItem>
              <SelectItem value="yesterday">Yesterday</SelectItem>
              <SelectItem value="last-week">Last Week</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Search Results and Audience Indicator */}
        <div className="absolute top-20 left-4 z-10 bg-white rounded-lg shadow-lg p-3">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-sm">Search Result</span>
              <Badge variant="secondary">{mediaSpaces.length}</Badge>
            </div>
            {selectedAudience !== 'all' && (
              <div className="text-xs text-gray-600">
                Showing audience: {selectedAudience.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </div>
            )}
            <div className="text-xs text-gray-600">
              View: {viewMode.charAt(0).toUpperCase() + viewMode.slice(1)} • {timeFilter.replace('-', ' ').toUpperCase()}
            </div>
          </div>
        </div>

        {/* Current Location Indicator */}
        <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg">
              <div className="absolute inset-0 bg-blue-600 rounded-full animate-ping opacity-75"></div>
            </div>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs bg-white px-2 py-1 rounded shadow whitespace-nowrap">
              You are here
            </div>
          </div>
        </div>

        {/* Media Pins */}
        {mediaSpaces.map((media, index) => {
          const position = pinPositions[index % pinPositions.length];
          
          return (
            <div
              key={media.id}
              className="absolute z-20"
              style={position}
            >
              {/* Media Pin */}
              <button
                onClick={() => {
                  setSelectedPin(media.id);
                  onMediaClick(media);
                }}
                onMouseEnter={() => setHoveredMedia(media.id)}
                onMouseLeave={() => setHoveredMedia(null)}
                className={`relative transition-transform hover:scale-110 ${
                  selectedPin === media.id ? 'scale-110' : ''
                }`}
              >
                {/* Pin with icon */}
                <div className={`w-8 h-10 relative ${
                  media.available ? 'text-green-600' : 'text-red-600'
                }`}>
                  <svg
                    viewBox="0 0 24 30"
                    className="w-full h-full fill-current drop-shadow-lg"
                  >
                    <path d="M12 0C7.6 0 4 3.6 4 8c0 5.4 7 13 7.3 13.3.2.2.4.3.7.3s.5-.1.7-.3C12.9 21 20 13.4 20 8 20 3.6 16.4 0 12 0z"/>
                  </svg>
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
                    <Monitor className="w-3 h-3 text-white" />
                  </div>
                </div>
                
                {/* Facing direction indicator */}
                <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-4 border-transparent ${
                  media.available ? 'border-t-green-600' : 'border-t-red-600'
                }`} 
                style={{
                  transform: `translateX(-50%) rotate(${
                    media.boardStats?.facingRead === 'North' ? '0deg' :
                    media.boardStats?.facingRead === 'East' ? '90deg' :
                    media.boardStats?.facingRead === 'South' ? '180deg' :
                    '270deg'
                  })`
                }}
                />
              </button>

              {/* Tooltip on Hover */}
              {hoveredMedia === media.id && (
                <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30">
                  <div className="bg-white rounded-lg shadow-xl border p-4 min-w-72">
                    <div className="flex items-start space-x-3">
                      <div className="w-20 h-14 rounded overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={media.image}
                          alt={media.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm mb-1 truncate">{media.name}</h4>
                        <p className="text-xs text-muted-foreground mb-2 truncate">{media.location}</p>
                        <div className="flex items-center justify-between mb-2">
                          <Badge 
                            variant={media.available ? 'default' : 'destructive'} 
                            className="text-xs"
                          >
                            {media.available ? 'Available' : 'Unavailable'}
                          </Badge>
                          <span className="text-xs text-muted-foreground capitalize">
                            {media.type}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center text-green-600">
                            <DollarSign className="w-3 h-3 mr-1" />
                            {formatPrice(media.price)}/mo
                          </span>
                          <span className="flex items-center text-blue-600">
                            <Eye className="w-3 h-3 mr-1" />
                            {formatImpressions(media.impressions)}
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* Arrow pointing down */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2">
                      <div className="w-3 h-3 bg-white border-r border-b transform rotate-45"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 z-10 bg-white rounded-lg shadow-lg p-4">
          <h4 className="font-medium text-sm mb-3">Legend</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-5 text-green-600">
                <svg viewBox="0 0 24 30" className="w-full h-full fill-current">
                  <path d="M12 0C7.6 0 4 3.6 4 8c0 5.4 7 13 7.3 13.3.2.2.4.3.7.3s.5-.1.7-.3C12.9 21 20 13.4 20 8 20 3.6 16.4 0 12 0z"/>
                </svg>
              </div>
              <span className="text-xs">Available</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-5 text-red-600">
                <svg viewBox="0 0 24 30" className="w-full h-full fill-current">
                  <path d="M12 0C7.6 0 4 3.6 4 8c0 5.4 7 13 7.3 13.3.2.2.4.3.7.3s.5-.1.7-.3C12.9 21 20 13.4 20 8 20 3.6 16.4 0 12 0z"/>
                </svg>
              </div>
              <span className="text-xs">Unavailable</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span className="text-xs">Your Location</span>
            </div>
            {selectedAudience !== 'all' && (
              <>
                <div className="border-t pt-2 mt-2">
                  <h5 className="text-xs font-medium mb-1">Audience Density</h5>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 opacity-60 rounded"></div>
                  <span className="text-xs">High</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-300 opacity-60 rounded"></div>
                  <span className="text-xs">Medium</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 opacity-60 rounded"></div>
                  <span className="text-xs">Low</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Media List Panel */}
      <div className="w-80 bg-white border-l border-gray-200 overflow-hidden flex flex-col">
        <div className="p-4 border-b">
          <h3 className="font-medium">Media in Current Location</h3>
          <p className="text-sm text-muted-foreground">
            {mediaSpaces.filter(m => m.available).length} of {mediaSpaces.length} available
          </p>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-0">
            {mediaSpaces.map((media) => (
              <div
                key={media.id}
                className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedPin === media.id ? 'bg-blue-50 border-blue-200' : ''
                }`}
                onClick={() => {
                  setSelectedPin(media.id);
                  onMediaClick(media);
                }}
              >
                <div className="flex items-start space-x-3">
                  <div className="w-16 h-12 rounded overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={media.image}
                      alt={media.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-medium text-sm truncate pr-2">{media.name}</h4>
                      <Badge 
                        variant={media.available ? 'default' : 'destructive'} 
                        className="text-xs shrink-0"
                      >
                        {media.available ? 'Available' : 'Unavailable'}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2 truncate">{media.location}</p>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center text-green-600">
                        <DollarSign className="w-3 h-3 mr-1" />
                        {formatPrice(media.price)}
                      </div>
                      <div className="flex items-center text-blue-600">
                        <Eye className="w-3 h-3 mr-1" />
                        {formatImpressions(media.impressions)}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Monitor className="w-3 h-3 mr-1" />
                        {media.type}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Navigation className="w-3 h-3 mr-1" />
                        {media.boardStats?.facingRead}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}