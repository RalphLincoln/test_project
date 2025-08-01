import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MapPin, Plus, Minus, Locate } from 'lucide-react';

interface LocationSpecificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLocationSelect: (locationData: {
    address: string;
    latitude: number;
    longitude: number;
    facingRoad: string;
  }) => void;
}

const facingRoadOptions = [
  'North',
  'South',
  'East',
  'West',
  'Northeast',
  'Northwest',
  'Southeast',
  'Southwest'
];

// Mock Nigerian locations for demonstration
const nigerianLocations = [
  { name: 'Victoria Island, Lagos', lat: 6.4280, lng: 3.4219 },
  { name: 'Central Business District, Abuja', lat: 9.0765, lng: 7.3986 },
  { name: 'GRA, Port Harcourt', lat: 4.8156, lng: 7.0498 },
  { name: 'Sabon Gari, Kano', lat: 12.0022, lng: 8.5920 },
  { name: 'Ringroad, Ibadan', lat: 7.3775, lng: 3.9470 },
  { name: 'Independence Layout, Enugu', lat: 6.5244, lng: 7.4988 }
];

export function LocationSpecificationModal({ isOpen, onClose, onLocationSelect }: LocationSpecificationModalProps) {
  const [address, setAddress] = useState('Iyana-Ipaja Bus-stop, Lagos, Nigeria');
  const [latitude, setLatitude] = useState('6.5244');
  const [longitude, setLongitude] = useState('3.3792');
  const [facingRoad, setFacingRoad] = useState('West');
  const [mapZoom, setMapZoom] = useState(13);
  const [pinPosition, setPinPosition] = useState({ lat: 6.5244, lng: 3.3792 });
  const [isDragging, setIsDragging] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<typeof nigerianLocations>([]);
  const mapRef = useRef<HTMLDivElement>(null);

  // Search for locations as user types
  useEffect(() => {
    if (address.length > 2) {
      const filtered = nigerianLocations.filter(location =>
        location.name.toLowerCase().includes(address.toLowerCase())
      );
      setSearchSuggestions(filtered.slice(0, 5));
    } else {
      setSearchSuggestions([]);
    }
  }, [address]);

  // Update coordinates when pin position changes
  useEffect(() => {
    setLatitude(pinPosition.lat.toFixed(6));
    setLongitude(pinPosition.lng.toFixed(6));
  }, [pinPosition]);

  const handleMapClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return;
    
    const rect = mapRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Convert pixel coordinates to lat/lng (simplified calculation for demo)
    // In a real implementation, this would use proper map projection
    const centerLat = 6.5244; // Lagos center
    const centerLng = 3.3792;
    const latRange = 0.1; // Degrees of latitude visible
    const lngRange = 0.1; // Degrees of longitude visible
    
    const newLat = centerLat + ((rect.height / 2 - y) / rect.height) * latRange;
    const newLng = centerLng + ((x - rect.width / 2) / rect.width) * lngRange;
    
    setPinPosition({ lat: newLat, lng: newLng });
    
    // Reverse geocoding simulation
    const nearestLocation = nigerianLocations.reduce((prev, curr) => {
      const prevDistance = Math.abs(prev.lat - newLat) + Math.abs(prev.lng - newLng);
      const currDistance = Math.abs(curr.lat - newLat) + Math.abs(curr.lng - newLng);
      return currDistance < prevDistance ? curr : prev;
    });
    
    setAddress(nearestLocation.name);
  };

  const handleZoomIn = () => {
    setMapZoom(prev => Math.min(prev + 1, 18));
  };

  const handleZoomOut = () => {
    setMapZoom(prev => Math.max(prev - 1, 8));
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setPinPosition({ lat: latitude, lng: longitude });
          setAddress(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const handleSuggestionClick = (suggestion: typeof nigerianLocations[0]) => {
    setPinPosition({ lat: suggestion.lat, lng: suggestion.lng });
    setAddress(suggestion.name);
    setSearchSuggestions([]);
  };

  const handleConfirmLocation = () => {
    onLocationSelect({
      address,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      facingRoad
    });
  };

  const isValidForm = address.trim() && latitude.trim() && longitude.trim() && facingRoad.trim();

  // Calculate pin position on the visual map
  const getVisualPinPosition = () => {
    if (!mapRef.current) return { x: '50%', y: '50%' };
    
    const centerLat = 6.5244;
    const centerLng = 3.3792;
    const latRange = 0.1;
    const lngRange = 0.1;
    
    const x = ((pinPosition.lng - centerLng) / lngRange + 0.5) * 100;
    const y = (0.5 - (pinPosition.lat - centerLat) / latRange) * 100;
    
    return { 
      x: `${Math.max(5, Math.min(95, x))}%`, 
      y: `${Math.max(5, Math.min(95, y))}%` 
    };
  };

  const pinPos = getVisualPinPosition();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Specify a location</DialogTitle>
          <DialogDescription>
            Set the precise location of your billboard on the interactive map by clicking to position the pin, adjusting coordinates, and specifying the facing direction.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Interactive Map */}
          <div className="relative">
            <div 
              ref={mapRef}
              className="w-full h-96 bg-gradient-to-br from-green-100 via-blue-50 to-green-50 rounded-lg cursor-crosshair relative overflow-hidden border-2 border-gray-200"
              onClick={handleMapClick}
              style={{
                backgroundImage: `
                  radial-gradient(circle at 20% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
                  radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                  radial-gradient(circle at 40% 70%, rgba(16, 185, 129, 0.05) 0%, transparent 50%)
                `,
                backgroundSize: `${100 + mapZoom * 5}% ${100 + mapZoom * 5}%`
              }}
            >
              {/* Map Grid Overlay */}
              <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%" className="absolute inset-0">
                  <defs>
                    <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#94a3b8" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Map Features */}
              <div className="absolute inset-0">
                {/* Simulated roads */}
                <div className="absolute top-1/4 left-0 w-full h-1 bg-gray-400 opacity-60"></div>
                <div className="absolute top-3/4 left-0 w-full h-1 bg-gray-400 opacity-60"></div>
                <div className="absolute left-1/4 top-0 w-1 h-full bg-gray-400 opacity-60"></div>
                <div className="absolute left-3/4 top-0 w-1 h-full bg-gray-400 opacity-60"></div>
                
                {/* Simulated landmarks */}
                <div className="absolute top-1/3 left-1/5 w-4 h-4 bg-blue-500 rounded opacity-70"></div>
                <div className="absolute top-2/3 left-3/5 w-3 h-3 bg-green-500 rounded opacity-70"></div>
                <div className="absolute top-1/2 right-1/4 w-5 h-5 bg-yellow-500 rounded opacity-70"></div>
              </div>

              {/* Zoom Controls */}
              <div className="absolute top-4 right-4 flex flex-col space-y-2 bg-white rounded-lg shadow-lg">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleZoomIn}
                  className="w-8 h-8 p-0 hover:bg-blue-50"
                >
                  <Plus className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleZoomOut}
                  className="w-8 h-8 p-0 hover:bg-blue-50"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleCurrentLocation}
                  className="w-8 h-8 p-0 hover:bg-green-50"
                  title="Use current location"
                >
                  <Locate className="w-4 h-4" />
                </Button>
              </div>

              {/* Draggable Pin */}
              <div 
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-move"
                style={{ left: pinPos.x, top: pinPos.y }}
                onMouseDown={() => setIsDragging(true)}
              >
                <div className="relative">
                  <div className="w-8 h-8 bg-red-500 rounded-full border-4 border-white shadow-xl flex items-center justify-center hover:bg-red-600 transition-colors">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    Click to place pin
                  </div>
                  {/* Pin shadow */}
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-2 bg-black/20 rounded-full blur-sm"></div>
                </div>
              </div>

              {/* Map Info Overlay */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="space-y-1 text-xs">
                  <p className="font-medium text-gray-900">Map Information</p>
                  <p className="text-gray-700">Zoom: {mapZoom}x</p>
                  <p className="text-gray-700">Lat: {latitude}</p>
                  <p className="text-gray-700">Lng: {longitude}</p>
                </div>
              </div>

              {/* Coordinate Display */}
              <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-2 rounded-lg text-sm font-medium">
                Lagos, Nigeria
              </div>
            </div>
          </div>

          {/* Address Input with Suggestions */}
          <div className="relative">
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Search for a location..."
              className="mt-1"
            />
            {searchSuggestions.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-40 overflow-y-auto">
                {searchSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{suggestion.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Coordinate Inputs */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="latitude">Latitude</Label>
              <Input
                id="latitude"
                value={latitude}
                onChange={(e) => {
                  setLatitude(e.target.value);
                  const lat = parseFloat(e.target.value);
                  if (!isNaN(lat)) {
                    setPinPosition(prev => ({ ...prev, lat }));
                  }
                }}
                placeholder="6.524379"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="longitude">Longitude</Label>
              <Input
                id="longitude"
                value={longitude}
                onChange={(e) => {
                  setLongitude(e.target.value);
                  const lng = parseFloat(e.target.value);
                  if (!isNaN(lng)) {
                    setPinPosition(prev => ({ ...prev, lng }));
                  }
                }}
                placeholder="3.379206"
                className="mt-1"
              />
            </div>

            <div>
              <Label>Facing Road</Label>
              <Select value={facingRoad} onValueChange={setFacingRoad}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {facingRoadOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Map Usage Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-blue-900">Interactive Map Guide:</p>
                <ul className="text-blue-700 mt-1 space-y-1">
                  <li>• Click anywhere on the map to place the billboard pin</li>
                  <li>• Use the + and - buttons to zoom in and out</li>
                  <li>• Click the location icon to use your current GPS position</li>
                  <li>• Search for specific locations in the address field</li>
                  <li>• Coordinates update automatically as you move the pin</li>
                  <li>• Manually adjust coordinates in the input fields if needed</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleConfirmLocation}
              disabled={!isValidForm}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Confirm location
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}