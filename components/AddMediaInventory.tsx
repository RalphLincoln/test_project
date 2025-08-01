import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { LocationSpecificationModal } from './LocationSpecificationModal';
import { PhotoPreviewModal } from './PhotoPreviewModal';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  MapPin, 
  Upload, 
  X, 
  AlertCircle, 
  CheckCircle,
  Camera,
  FileImage,
  Loader2,
  Edit,
  Save,
  Users,
  Eye,
  Clock,
  Target,
  Activity,
  Info
} from 'lucide-react';
import exampleImage from 'figma:asset/332c5dd5fefe61bf133ea4b56522ec15aed441c9.png';

interface AddMediaInventoryProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  editingMedia?: any;
  isEditing?: boolean;
}

interface FormData {
  // Basic Details
  name: string;
  location: string;
  staticDigital: string;
  mediaType: string;
  venueType: string;
  availability: boolean;
  description: string;
  
  // Location Coordinates
  latitude: string;
  longitude: string;
  
  // Physical Specifications
  orientation: string;
  facingRoad: string;
  width: string;
  height: string;
  creativeSizeW: string;
  creativeSizeH: string;
  
  // Technical Specifications
  operatingHours: string;
  displayType: string;
  resolution: string;
  refreshRate: string;
  brightness: string;
  
  // Performance & Analytics
  dailyImpressions: string;
  peakImpressions: string;
  averageViewTime: string;
  visibilityRating: string;
  performanceScore: string;
  
  // Demographics & Audience
  primaryAgeGroup: string;
  secondaryAgeGroup: string;
  genderSplit: string;
  incomeLevel: string;
  interests: string[];
  audienceSize: string;
  
  // Traffic & Location Details
  trafficDensity: string;
  peakHours: string;
  footTraffic: string;
  vehicleTraffic: string;
  proximityLandmarks: string;
  
  // Pricing
  price: string;
  per: string;
  serviceCharge: string;
  youllGet: string;
  printingPrice: string;
  installationPrice: string;
  
  // Personnel
  printingOperator: string;
  printingSupervisor: string;
  installationOperator: string;
  installationSupervisor: string;
  
  // Media & Assets
  boardImage: File | null;
  image: string;
  
  // Additional Features
  amenities: string[];
  accessibility: string[];
  weatherResistance: boolean;
  maintenanceSchedule: string;
  lastMaintenance: string;
  
  // Compliance & Certifications
  permits: string[];
  certifications: string[];
  complianceStatus: string;
}

const venueTypeOptions = [
  'Shopping Mall', 'Airport', 'Bus Stop', 'Train Station', 'Highway',
  'City Center', 'Residential Area', 'Business District', 'Entertainment District',
  'Educational Institution', 'Healthcare Facility', 'Sports Venue', 'Other'
];

const facingRoadOptions = ['North', 'South', 'East', 'West', 'Northeast', 'Northwest', 'Southeast', 'Southwest'];

const orientationOptions = ['Portrait', 'Landscape', 'Square'];

const mediaTypeOptions = [
  'Billboard', 'Digital Billboard', 'Transit Shelter', 'Street Furniture', 
  'Digital Display', 'LED Screen', 'Bridge Banner', 'Building Wrap',
  'Mall Display', 'Airport Display', 'Bus Advertising', 'Train Advertising'
];

const ageGroupOptions = [
  '13-17', '18-24', '25-34', '35-44', '45-54', '55-64', '65+'
];

const incomeLevelOptions = [
  'Low Income', 'Lower Middle Income', 'Middle Income', 'Upper Middle Income', 'High Income'
];

const interestOptions = [
  'Technology', 'Automotive', 'Finance', 'Lifestyle', 'Fashion', 'Food & Beverage',
  'Healthcare', 'Education', 'Sports', 'Entertainment', 'Travel', 'Real Estate',
  'Retail', 'Banking', 'Insurance', 'Beauty', 'Electronics', 'Home & Garden'
];

const amenityOptions = [
  'LED Display', 'Weather Resistant', '24/7 Operation', 'Remote Content Management',
  'Motion Sensors', 'Audio Capability', 'Interactive Features', 'WiFi Hotspot',
  'Security Cameras', 'Emergency Alerts', 'Real-time Updates', 'Multi-language Support'
];

const accessibilityOptions = [
  'Wheelchair Accessible', 'Audio Description', 'Large Text Display', 
  'High Contrast Mode', 'Voice Control', 'Touch Interface'
];

const permitOptions = [
  'Building Permit', 'Advertising Permit', 'Electrical Permit', 'Safety Certificate',
  'Environmental Clearance', 'Traffic Authority Approval', 'Municipal License'
];

const personnelOptions = [
  'John Adebayo', 'Sarah Ibrahim', 'Michael Okafor', 'Aisha Bello', 
  'David Ogundimu', 'Fatima Hassan', 'Emmanuel Nwankwo', 'Zainab Mohammed'
];

export function AddMediaInventory({ 
  isOpen, 
  onClose, 
  onSave, 
  editingMedia, 
  isEditing = false 
}: AddMediaInventoryProps) {
  const [formData, setFormData] = useState<FormData>({
    // Basic Details
    name: '',
    location: '',
    staticDigital: 'Static',
    mediaType: 'Billboard',
    venueType: '',
    availability: true,
    description: '',
    
    // Location Coordinates
    latitude: '',
    longitude: '',
    
    // Physical Specifications
    orientation: 'Landscape',
    facingRoad: '',
    width: '',
    height: '',
    creativeSizeW: '',
    creativeSizeH: '',
    
    // Technical Specifications
    operatingHours: '24/7',
    displayType: '',
    resolution: '',
    refreshRate: '',
    brightness: '',
    
    // Performance & Analytics
    dailyImpressions: '',
    peakImpressions: '',
    averageViewTime: '',
    visibilityRating: '',
    performanceScore: '',
    
    // Demographics & Audience
    primaryAgeGroup: '',
    secondaryAgeGroup: '',
    genderSplit: '50% Male, 50% Female',
    incomeLevel: '',
    interests: [],
    audienceSize: '',
    
    // Traffic & Location Details
    trafficDensity: '',
    peakHours: '7-9 AM, 5-7 PM',
    footTraffic: '',
    vehicleTraffic: '',
    proximityLandmarks: '',
    
    // Pricing
    price: '',
    per: 'Monthly',
    serviceCharge: '',
    youllGet: '',
    printingPrice: '',
    installationPrice: '',
    
    // Personnel
    printingOperator: '',
    printingSupervisor: '',
    installationOperator: '',
    installationSupervisor: '',
    
    // Media & Assets
    boardImage: null,
    image: '',
    
    // Additional Features
    amenities: [],
    accessibility: [],
    weatherResistance: true,
    maintenanceSchedule: 'Monthly',
    lastMaintenance: '',
    
    // Compliance & Certifications
    permits: [],
    certifications: [],
    complianceStatus: 'Compliant'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showPhotoPreview, setShowPhotoPreview] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    if (editingMedia && isEditing) {
      setFormData({
        ...formData,
        ...editingMedia,
        amenities: editingMedia.amenities || [],
        interests: editingMedia.interests || [],
        accessibility: editingMedia.accessibility || [],
        permits: editingMedia.permits || [],
        certifications: editingMedia.certifications || []
      });
    }
  }, [editingMedia, isEditing]);

  // Calculate service charge and net amount
  useEffect(() => {
    if (formData.price) {
      const price = parseFloat(formData.price.replace(/,/g, ''));
      if (!isNaN(price)) {
        const serviceCharge = price * 0.1;
        const youllGet = price - serviceCharge;
        setFormData(prev => ({
          ...prev,
          serviceCharge: serviceCharge.toLocaleString(),
          youllGet: youllGet.toLocaleString()
        }));
      }
    }
  }, [formData.price]);

  const formatCurrency = (value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');
    return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};

    // Required field validation
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.location) newErrors.location = 'Location is required';
    if (!formData.venueType) newErrors.venueType = 'Venue type is required';
    if (!formData.facingRoad) newErrors.facingRoad = 'Facing road is required';
    if (!formData.latitude) newErrors.latitude = 'Latitude is required';
    if (!formData.longitude) newErrors.longitude = 'Longitude is required';
    if (!formData.width) newErrors.width = 'Width is required';
    if (!formData.height) newErrors.height = 'Height is required';
    if (!formData.price) newErrors.price = 'Price is required';
    if (!formData.dailyImpressions) newErrors.dailyImpressions = 'Daily impressions estimate is required';

    // Digital board specific validation
    if (formData.staticDigital === 'Digital') {
      if (!formData.creativeSizeW) newErrors.creativeSizeW = 'Creative width is required for digital boards';
      if (!formData.creativeSizeH) newErrors.creativeSizeH = 'Creative height is required for digital boards';
      if (!formData.resolution) newErrors.resolution = 'Resolution is required for digital boards';
    }

    // Image validation
    if (!formData.boardImage && !formData.image) {
      newErrors.boardImage = 'Board image is required';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSave(formData);
      onClose();
    }
  };

  const handleLocationSelect = (locationData: any) => {
    setFormData(prev => ({
      ...prev,
      latitude: locationData.latitude.toString(),
      longitude: locationData.longitude.toString(),
      location: locationData.address || prev.location
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setUploadProgress(0);

      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            return 100;
          }
          return prev + 10;
        });
      }, 200);

      setFormData(prev => ({
        ...prev,
        boardImage: file,
        image: URL.createObjectURL(file)
      }));
    }
  };

  const handleRemoveImage = () => {
    setFormData(prev => ({
      ...prev,
      boardImage: null,
      image: ''
    }));
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setFormData(prev => ({
        ...prev,
        boardImage: file,
        image: URL.createObjectURL(file)
      }));
    }
  };

  const handleMultiSelect = (field: keyof FormData, value: string, isChecked: boolean) => {
    setFormData(prev => {
      const currentValues = (prev[field] as string[]) || [];
      if (isChecked) {
        return { ...prev, [field]: [...currentValues, value] };
      } else {
        return { ...prev, [field]: currentValues.filter(item => item !== value) };
      }
    });
  };

  const pageTitle = isEditing ? 'Edit Media Space' : 'Add New Media to Inventory';
  const pageDescription = isEditing 
    ? 'Update the details of your media space' 
    : 'Add a new media space to your inventory with complete specifications';
  const buttonText = isEditing ? 'Update Media' : 'Add to Inventory';
  const buttonIcon = isEditing ? <Save className="w-4 h-4 mr-2" /> : <CheckCircle className="w-4 h-4 mr-2" />;

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl">{pageTitle}</DialogTitle>
              <DialogDescription>{pageDescription}</DialogDescription>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={onClose}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button 
                onClick={handleSubmit}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {buttonIcon}
                {buttonText}
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Details Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Info className="w-5 h-5" />
                <span>Basic Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label htmlFor="name">Media Space Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g. Victoria Island Premium Billboard"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide a detailed description of the media space, its location advantages, and key features..."
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="location">Location Address *</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="location"
                      placeholder="e.g. Plot 123, Ahmadu Bello Way, Victoria Island, Lagos"
                      value={formData.location}
                      onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                      className={`flex-1 ${errors.location ? 'border-red-500' : ''}`}
                    />
                    <Button
                      type="button"
                      onClick={() => setShowLocationModal(true)}
                      className="bg-blue-600 hover:bg-blue-700 flex items-center space-x-1"
                    >
                      <MapPin className="w-4 h-4" />
                      <span>Set on Map</span>
                    </Button>
                  </div>
                  {errors.location && <p className="text-sm text-red-500 mt-1">{errors.location}</p>}
                </div>

                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <Label>Static/Digital *</Label>
                    <Select value={formData.staticDigital} onValueChange={(value) => setFormData(prev => ({ ...prev, staticDigital: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Static">Static</SelectItem>
                        <SelectItem value="Digital">Digital</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Media Type *</Label>
                    <Select value={formData.mediaType} onValueChange={(value) => setFormData(prev => ({ ...prev, mediaType: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {mediaTypeOptions.map((option) => (
                          <SelectItem key={option} value={option}>{option}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Venue Type *</Label>
                    <Select value={formData.venueType} onValueChange={(value) => setFormData(prev => ({ ...prev, venueType: value }))}>
                      <SelectTrigger className={errors.venueType ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select Venue" />
                      </SelectTrigger>
                      <SelectContent>
                        {venueTypeOptions.map((option) => (
                          <SelectItem key={option} value={option}>{option}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.venueType && <p className="text-sm text-red-500 mt-1">{errors.venueType}</p>}
                  </div>

                  <div className="flex flex-col justify-center">
                    <Label className="mb-2">Availability</Label>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={formData.availability}
                        onCheckedChange={(checked) => setFormData(prev => ({ ...prev, availability: checked }))}
                      />
                      <span className="text-sm text-muted-foreground">
                        {formData.availability ? 'Available' : 'Unavailable'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Physical Specifications */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Target className="w-5 h-5" />
                <span>Physical Specifications</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="latitude">Latitude *</Label>
                  <Input
                    id="latitude"
                    placeholder="e.g. 6.4474"
                    value={formData.latitude}
                    onChange={(e) => setFormData(prev => ({ ...prev, latitude: e.target.value }))}
                    className={errors.latitude ? 'border-red-500' : ''}
                  />
                  {errors.latitude && <p className="text-sm text-red-500 mt-1">{errors.latitude}</p>}
                </div>

                <div>
                  <Label htmlFor="longitude">Longitude *</Label>
                  <Input
                    id="longitude"
                    placeholder="e.g. 3.3903"
                    value={formData.longitude}
                    onChange={(e) => setFormData(prev => ({ ...prev, longitude: e.target.value }))}
                    className={errors.longitude ? 'border-red-500' : ''}
                  />
                  {errors.longitude && <p className="text-sm text-red-500 mt-1">{errors.longitude}</p>}
                </div>

                <div>
                  <Label>Orientation</Label>
                  <Select value={formData.orientation} onValueChange={(value) => setFormData(prev => ({ ...prev, orientation: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {orientationOptions.map((option) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Facing Direction *</Label>
                  <Select value={formData.facingRoad} onValueChange={(value) => setFormData(prev => ({ ...prev, facingRoad: value }))}>
                    <SelectTrigger className={errors.facingRoad ? 'border-red-500' : ''}>
                      <SelectValue placeholder="e.g. North" />
                    </SelectTrigger>
                    <SelectContent>
                      {facingRoadOptions.map((option) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.facingRoad && <p className="text-sm text-red-500 mt-1">{errors.facingRoad}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="width">Width (ft) *</Label>
                  <Input
                    id="width"
                    placeholder="e.g. 48"
                    value={formData.width}
                    onChange={(e) => setFormData(prev => ({ ...prev, width: e.target.value }))}
                    className={errors.width ? 'border-red-500' : ''}
                  />
                  {errors.width && <p className="text-sm text-red-500 mt-1">{errors.width}</p>}
                </div>

                <div>
                  <Label htmlFor="height">Height (ft) *</Label>
                  <Input
                    id="height"
                    placeholder="e.g. 14"
                    value={formData.height}
                    onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                    className={errors.height ? 'border-red-500' : ''}
                  />
                  {errors.height && <p className="text-sm text-red-500 mt-1">{errors.height}</p>}
                </div>
              </div>

              {/* Digital Specifications */}
              {formData.staticDigital === 'Digital' && (
                <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-900">Digital Display Specifications</h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Creative Width (px) *</Label>
                      <Input
                        placeholder="e.g. 1920"
                        value={formData.creativeSizeW}
                        onChange={(e) => setFormData(prev => ({ ...prev, creativeSizeW: e.target.value }))}
                        className={errors.creativeSizeW ? 'border-red-500' : ''}
                      />
                      {errors.creativeSizeW && <p className="text-sm text-red-500 mt-1">{errors.creativeSizeW}</p>}
                    </div>
                    <div>
                      <Label>Creative Height (px) *</Label>
                      <Input
                        placeholder="e.g. 1080"
                        value={formData.creativeSizeH}
                        onChange={(e) => setFormData(prev => ({ ...prev, creativeSizeH: e.target.value }))}
                        className={errors.creativeSizeH ? 'border-red-500' : ''}
                      />
                      {errors.creativeSizeH && <p className="text-sm text-red-500 mt-1">{errors.creativeSizeH}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Resolution *</Label>
                      <Select value={formData.resolution} onValueChange={(value) => setFormData(prev => ({ ...prev, resolution: value }))}>
                        <SelectTrigger className={errors.resolution ? 'border-red-500' : ''}>
                          <SelectValue placeholder="Select Resolution" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="HD (1920x1080)">HD (1920x1080)</SelectItem>
                          <SelectItem value="4K (3840x2160)">4K (3840x2160)</SelectItem>
                          <SelectItem value="8K (7680x4320)">8K (7680x4320)</SelectItem>
                          <SelectItem value="Custom">Custom</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.resolution && <p className="text-sm text-red-500 mt-1">{errors.resolution}</p>}
                    </div>

                    <div>
                      <Label>Refresh Rate (Hz)</Label>
                      <Select value={formData.refreshRate} onValueChange={(value) => setFormData(prev => ({ ...prev, refreshRate: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Rate" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30">30 Hz</SelectItem>
                          <SelectItem value="60">60 Hz</SelectItem>
                          <SelectItem value="120">120 Hz</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Brightness (nits)</Label>
                      <Input
                        placeholder="e.g. 5000"
                        value={formData.brightness}
                        onChange={(e) => setFormData(prev => ({ ...prev, brightness: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Operating Hours</Label>
                    <Select value={formData.operatingHours} onValueChange={(value) => setFormData(prev => ({ ...prev, operatingHours: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="24/7">24/7</SelectItem>
                        <SelectItem value="6 AM - 10 PM">6 AM - 10 PM</SelectItem>
                        <SelectItem value="7 AM - 11 PM">7 AM - 11 PM</SelectItem>
                        <SelectItem value="Custom">Custom Hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Performance & Analytics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Activity className="w-5 h-5" />
                <span>Performance & Analytics</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="dailyImpressions">Daily Impressions *</Label>
                  <Input
                    id="dailyImpressions"
                    placeholder="e.g. 25000"
                    value={formData.dailyImpressions}
                    onChange={(e) => setFormData(prev => ({ ...prev, dailyImpressions: e.target.value }))}
                    className={errors.dailyImpressions ? 'border-red-500' : ''}
                  />
                  {errors.dailyImpressions && <p className="text-sm text-red-500 mt-1">{errors.dailyImpressions}</p>}
                  <p className="text-xs text-muted-foreground mt-1">Estimated daily impression count</p>
                </div>

                <div>
                  <Label htmlFor="peakImpressions">Peak Hour Impressions</Label>
                  <Input
                    id="peakImpressions"
                    placeholder="e.g. 3500"
                    value={formData.peakImpressions}
                    onChange={(e) => setFormData(prev => ({ ...prev, peakImpressions: e.target.value }))}
                  />
                  <p className="text-xs text-muted-foreground mt-1">Hourly peak impression count</p>
                </div>

                <div>
                  <Label htmlFor="averageViewTime">Average View Time (sec)</Label>
                  <Input
                    id="averageViewTime"
                    placeholder="e.g. 8"
                    value={formData.averageViewTime}
                    onChange={(e) => setFormData(prev => ({ ...prev, averageViewTime: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Visibility Rating</Label>
                  <Select value={formData.visibilityRating} onValueChange={(value) => setFormData(prev => ({ ...prev, visibilityRating: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Rate visibility" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Excellent">Excellent</SelectItem>
                      <SelectItem value="Very Good">Very Good</SelectItem>
                      <SelectItem value="Good">Good</SelectItem>
                      <SelectItem value="Fair">Fair</SelectItem>
                      <SelectItem value="Poor">Poor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="performanceScore">Performance Score (1-10)</Label>
                  <Input
                    id="performanceScore"
                    placeholder="e.g. 8.5"
                    value={formData.performanceScore}
                    onChange={(e) => setFormData(prev => ({ ...prev, performanceScore: e.target.value }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Demographics & Audience */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Demographics & Audience</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Primary Age Group</Label>
                  <Select value={formData.primaryAgeGroup} onValueChange={(value) => setFormData(prev => ({ ...prev, primaryAgeGroup: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select age group" />
                    </SelectTrigger>
                    <SelectContent>
                      {ageGroupOptions.map((option) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Secondary Age Group</Label>
                  <Select value={formData.secondaryAgeGroup} onValueChange={(value) => setFormData(prev => ({ ...prev, secondaryAgeGroup: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select secondary age" />
                    </SelectTrigger>
                    <SelectContent>
                      {ageGroupOptions.map((option) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Income Level</Label>
                  <Select value={formData.incomeLevel} onValueChange={(value) => setFormData(prev => ({ ...prev, incomeLevel: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select income level" />
                    </SelectTrigger>
                    <SelectContent>
                      {incomeLevelOptions.map((option) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="genderSplit">Gender Distribution</Label>
                  <Input
                    id="genderSplit"
                    placeholder="e.g. 60% Male, 40% Female"
                    value={formData.genderSplit}
                    onChange={(e) => setFormData(prev => ({ ...prev, genderSplit: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="audienceSize">Estimated Audience Size</Label>
                  <Input
                    id="audienceSize"
                    placeholder="e.g. 150,000 weekly"
                    value={formData.audienceSize}
                    onChange={(e) => setFormData(prev => ({ ...prev, audienceSize: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <Label>Target Audience Interests</Label>
                <div className="grid grid-cols-3 gap-2 mt-2 max-h-40 overflow-y-auto">
                  {interestOptions.map((interest) => (
                    <div key={interest} className="flex items-center space-x-2">
                      <Checkbox
                        id={`interest-${interest}`}
                        checked={formData.interests.includes(interest)}
                        onCheckedChange={(checked) => handleMultiSelect('interests', interest, checked as boolean)}
                      />
                      <Label htmlFor={`interest-${interest}`} className="text-sm">{interest}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Traffic & Location Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>Traffic & Location Intelligence</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Traffic Density</Label>
                  <Select value={formData.trafficDensity} onValueChange={(value) => setFormData(prev => ({ ...prev, trafficDensity: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select traffic density" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Very High">Very High</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="peakHours">Peak Traffic Hours</Label>
                  <Input
                    id="peakHours"
                    value={formData.peakHours}
                    onChange={(e) => setFormData(prev => ({ ...prev, peakHours: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="footTraffic">Foot Traffic (daily)</Label>
                  <Input
                    id="footTraffic"
                    placeholder="e.g. 15,000"
                    value={formData.footTraffic}
                    onChange={(e) => setFormData(prev => ({ ...prev, footTraffic: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="vehicleTraffic">Vehicle Traffic (daily)</Label>
                  <Input
                    id="vehicleTraffic"
                    placeholder="e.g. 45,000"
                    value={formData.vehicleTraffic}
                    onChange={(e) => setFormData(prev => ({ ...prev, vehicleTraffic: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="proximityLandmarks">Nearby Landmarks</Label>
                <Textarea
                  id="proximityLandmarks"
                  placeholder="e.g. Murtala Mohammed Airport (2km), National Theatre (1.5km), Tafawa Balewa Square (800m)"
                  value={formData.proximityLandmarks}
                  onChange={(e) => setFormData(prev => ({ ...prev, proximityLandmarks: e.target.value }))}
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          {/* Features & Amenities */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Features & Amenities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Available Features</Label>
                <div className="grid grid-cols-3 gap-2 mt-2 max-h-40 overflow-y-auto">
                  {amenityOptions.map((amenity) => (
                    <div key={amenity} className="flex items-center space-x-2">
                      <Checkbox
                        id={`amenity-${amenity}`}
                        checked={formData.amenities.includes(amenity)}
                        onCheckedChange={(checked) => handleMultiSelect('amenities', amenity, checked as boolean)}
                      />
                      <Label htmlFor={`amenity-${amenity}`} className="text-sm">{amenity}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Accessibility Features</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {accessibilityOptions.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <Checkbox
                        id={`accessibility-${feature}`}
                        checked={formData.accessibility.includes(feature)}
                        onCheckedChange={(checked) => handleMultiSelect('accessibility', feature, checked as boolean)}
                      />
                      <Label htmlFor={`accessibility-${feature}`} className="text-sm">{feature}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col justify-center">
                  <Label className="mb-2">Weather Resistant</Label>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={formData.weatherResistance}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, weatherResistance: checked }))}
                    />
                    <span className="text-sm text-muted-foreground">
                      {formData.weatherResistance ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>

                <div>
                  <Label>Maintenance Schedule</Label>
                  <Select value={formData.maintenanceSchedule} onValueChange={(value) => setFormData(prev => ({ ...prev, maintenanceSchedule: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Quarterly">Quarterly</SelectItem>
                      <SelectItem value="As Needed">As Needed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="lastMaintenance">Last Maintenance</Label>
                  <Input
                    id="lastMaintenance"
                    type="date"
                    value={formData.lastMaintenance}
                    onChange={(e) => setFormData(prev => ({ ...prev, lastMaintenance: e.target.value }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pricing Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Pricing & Revenue</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="price">Base Price *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">₦</span>
                    <Input
                      id="price"
                      placeholder="2,500,000"
                      value={formData.price}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: formatCurrency(e.target.value) }))}
                      className={`pl-8 ${errors.price ? 'border-red-500' : ''}`}
                    />
                  </div>
                  {errors.price && <p className="text-sm text-red-500 mt-1">{errors.price}</p>}
                </div>

                <div>
                  <Label>Billing Period</Label>
                  <Select value={formData.per} onValueChange={(value) => setFormData(prev => ({ ...prev, per: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Daily">Daily</SelectItem>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Quarterly">Quarterly</SelectItem>
                      <SelectItem value="Yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Platform Fee (10%)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">₦</span>
                    <Input
                      value={formData.serviceCharge}
                      readOnly
                      className="pl-8 bg-muted"
                    />
                  </div>
                </div>

                <div>
                  <Label>Your Earnings (90%)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">₦</span>
                    <Input
                      value={formData.youllGet}
                      readOnly
                      className="pl-8 bg-muted"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="printingPrice">Printing Cost (Optional)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">₦</span>
                    <Input
                      id="printingPrice"
                      placeholder="0"
                      value={formData.printingPrice}
                      onChange={(e) => setFormData(prev => ({ ...prev, printingPrice: formatCurrency(e.target.value) }))}
                      className="pl-8"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="installationPrice">Installation Cost (Optional)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">₦</span>
                    <Input
                      id="installationPrice"
                      placeholder="0"
                      value={formData.installationPrice}
                      onChange={(e) => setFormData(prev => ({ ...prev, installationPrice: formatCurrency(e.target.value) }))}
                      className="pl-8"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personnel Assignment */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Personnel Assignment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-sm font-medium mb-3">Printing Team</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Primary Operator</Label>
                    <Select value={formData.printingOperator} onValueChange={(value) => setFormData(prev => ({ ...prev, printingOperator: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select operator" />
                      </SelectTrigger>
                      <SelectContent>
                        {personnelOptions.map((person) => (
                          <SelectItem key={person} value={person}>{person}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Supervisor</Label>
                    <Select value={formData.printingSupervisor} onValueChange={(value) => setFormData(prev => ({ ...prev, printingSupervisor: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select supervisor" />
                      </SelectTrigger>
                      <SelectContent>
                        {personnelOptions.map((person) => (
                          <SelectItem key={person} value={person}>{person}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-3">Installation Team</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Primary Operator</Label>
                    <Select value={formData.installationOperator} onValueChange={(value) => setFormData(prev => ({ ...prev, installationOperator: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select operator" />
                      </SelectTrigger>
                      <SelectContent>
                        {personnelOptions.map((person) => (
                          <SelectItem key={person} value={person}>{person}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Supervisor</Label>
                    <Select value={formData.installationSupervisor} onValueChange={(value) => setFormData(prev => ({ ...prev, installationSupervisor: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select supervisor" />
                      </SelectTrigger>
                      <SelectContent>
                        {personnelOptions.map((person) => (
                          <SelectItem key={person} value={person}>{person}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Compliance & Permits */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Compliance & Permits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Required Permits & Licenses</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {permitOptions.map((permit) => (
                    <div key={permit} className="flex items-center space-x-2">
                      <Checkbox
                        id={`permit-${permit}`}
                        checked={formData.permits.includes(permit)}
                        onCheckedChange={(checked) => handleMultiSelect('permits', permit, checked as boolean)}
                      />
                      <Label htmlFor={`permit-${permit}`} className="text-sm">{permit}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Compliance Status</Label>
                <Select value={formData.complianceStatus} onValueChange={(value) => setFormData(prev => ({ ...prev, complianceStatus: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Compliant">Fully Compliant</SelectItem>
                    <SelectItem value="Pending">Pending Review</SelectItem>
                    <SelectItem value="Non-Compliant">Non-Compliant</SelectItem>
                    <SelectItem value="Under Review">Under Review</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Media Photos */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {isEditing ? 'Update Media Photos' : 'Upload Media Photos'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!formData.boardImage && !formData.image ? (
                <div
                  className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center"
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  <div className="space-y-4">
                    <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                      <Upload className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-muted-foreground">Drag and drop your photos here</p>
                      <p className="text-sm text-muted-foreground">or</p>
                      <div className="flex items-center justify-center space-x-4 mt-4">
                        <Button
                          type="button"
                          variant="outline"
                          className="flex items-center space-x-2"
                          onClick={() => document.getElementById('file-upload')?.click()}
                        >
                          <FileImage className="w-4 h-4" />
                          <span>Choose files</span>
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          className="flex items-center space-x-2"
                          onClick={() => setShowPhotoPreview(true)}
                        >
                          <Camera className="w-4 h-4" />
                          <span>Take photo</span>
                        </Button>
                      </div>
                      <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <p>Supports: JPEG, PNG up to 50MB each</p>
                      <p>Recommended: High-quality photos showing different angles</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <ImageWithFallback
                      src={formData.image || (formData.boardImage ? URL.createObjectURL(formData.boardImage) : '')}
                      alt="Media space preview"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="absolute top-2 right-2"
                      onClick={handleRemoveImage}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-center space-x-4">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex items-center space-x-2"
                      onClick={() => document.getElementById('file-upload')?.click()}
                    >
                      <FileImage className="w-4 h-4" />
                      <span>Change photo</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="flex items-center space-x-2"
                      onClick={() => setShowPhotoPreview(true)}
                    >
                      <Camera className="w-4 h-4" />
                      <span>Take new photo</span>
                    </Button>
                  </div>
                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
              )}

              {errors.boardImage && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <div className="flex items-center">
                    <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
                    <p className="text-sm text-red-600">{errors.boardImage}</p>
                  </div>
                </div>
              )}

              {isUploading && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                  <div className="flex items-center">
                    <Loader2 className="w-4 h-4 text-blue-600 mr-2 animate-spin" />
                    <p className="text-sm text-blue-600">Uploading... {uploadProgress}%</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Location Specification Modal */}
        <LocationSpecificationModal
          isOpen={showLocationModal}
          onClose={() => setShowLocationModal(false)}
          onLocationSelect={(locationData) => {
            handleLocationSelect(locationData);
            setShowLocationModal(false);
          }}
        />

        {/* Photo Preview Modal */}
        {showPhotoPreview && (
          <PhotoPreviewModal
            onClose={() => setShowPhotoPreview(false)}
            onCapture={(imageData) => {
              setFormData(prev => ({ ...prev, image: imageData }));
              setShowPhotoPreview(false);
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}