import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { AddMediaInventory } from './AddMediaInventory';
import { MediaDetailView } from './MediaDetailView';
import { useSharedData } from '../hooks/useSharedData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import {
  Plus,
  Search,
  Filter,
  MapPin,
  Calendar,
  DollarSign,
  Eye,
  Edit,
  MoreHorizontal,
  TrendingUp,
  TrendingDown,
  Activity,
  Users,
  BarChart3,
  Settings,
  Download,
  Upload,
  Zap,
  Clock,
  CheckCircle,
  Save,
  X
} from 'lucide-react';

// Import the new authentic billboard images
import billboardImage1 from 'figma:asset/c1ad465c9ce7c77b3503e4b5c974dff4494a36fb.png';
import billboardImage2 from 'figma:asset/22ea904b364345bb1683745e02c3388cdfa44ef9.png';
import billboardImage3 from 'figma:asset/f7a4fbf40f8e0ca6fc00d22ebaffa577b24cb0ef.png';

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
}

interface MediaOwnerInventoryProps {
  currentUser: CurrentUser;
}

interface MediaSpace {
  id: string;
  name: string;
  location: string;
  type: 'digital' | 'static';
  size: string;
  image: string;
  status: 'available' | 'booked' | 'maintenance';
  price: number;
  currency: string;
  impressions: number;
  bookings: number;
  revenue: number;
  availability: boolean;
  venueType?: string;
  facingRoad?: string;
  latitude?: number;
  longitude?: number;
  width?: number;
  height?: number;
  creativeSizeW?: number;
  creativeSizeH?: number;
  mediaType?: string;
  staticDigital?: string;
  serviceCharge?: number;
  youllGet?: number;
  printingPrice?: number;
  installationPrice?: number;
  per?: string;
  printingOperator?: string;
  printingSupervisor?: string;
  installationOperator?: string;
  installationSupervisor?: string;
}

export function MediaOwnerInventory({ currentUser }: MediaOwnerInventoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [showAddMediaModal, setShowAddMediaModal] = useState(false);
  const [viewingMediaId, setViewingMediaId] = useState<string | null>(null);
  const [editingMediaId, setEditingMediaId] = useState<string | null>(null);

  // Use shared data
  const { 
    getMediaSpacesByOwner, 
    addMediaSpace, 
    updateMediaSpace, 
    deleteMediaSpace 
  } = useSharedData();

  // Get media spaces for current owner
  const ownerMediaSpaces = getMediaSpacesByOwner(currentUser.id);

  // Convert shared media spaces to local format for compatibility
  const mediaSpaces: MediaSpace[] = useMemo(() => {
    return ownerMediaSpaces.map(space => ({
      id: space.id,
      name: space.title,
      location: `${space.location.address}, ${space.location.city}, ${space.location.state}`,
      type: space.type === 'Digital Billboard' || space.type === 'Digital Screen' ? 'digital' : 'static',
      size: `${space.dimensions.width}${space.dimensions.unit} × ${space.dimensions.height}${space.dimensions.unit}`,
      image: space.images[0] || billboardImage1,
      status: space.status,
      price: space.price.monthly,
      currency: '₦',
      impressions: space.analytics.impressions,
      bookings: 0, // Mock data
      revenue: 0, // Mock data
      availability: space.status === 'available',
      venueType: 'Commercial District', // Mock data
      facingRoad: 'North', // Mock data
      latitude: space.location.coordinates.lat,
      longitude: space.location.coordinates.lng,
      width: space.dimensions.width,
      height: space.dimensions.height,
      creativeSizeW: 1920,
      creativeSizeH: 1080,
      mediaType: space.type,
      staticDigital: space.type === 'Digital Billboard' || space.type === 'Digital Screen' ? 'Digital' : 'Static',
      serviceCharge: Math.floor(space.price.monthly * 0.1),
      youllGet: Math.floor(space.price.monthly * 0.9),
      printingPrice: space.type === 'Digital Billboard' || space.type === 'Digital Screen' ? 0 : 25000,
      installationPrice: space.type === 'Digital Billboard' || space.type === 'Digital Screen' ? 0 : 35000,
      per: 'Monthly',
      printingOperator: 'John Adebayo',
      printingSupervisor: 'Sarah Okafor',
      installationOperator: 'Michael Emeka',
      installationSupervisor: 'Fatima Hassan'
    }));
  }, [ownerMediaSpaces]);

  const filteredMediaSpaces = mediaSpaces.filter(space => {
    const matchesSearch = space.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         space.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || space.status === statusFilter;
    const matchesType = typeFilter === 'all' || space.type === typeFilter;
    const matchesLocation = locationFilter === 'all' || space.location.includes(locationFilter);
    
    return matchesSearch && matchesStatus && matchesType && matchesLocation;
  });

  const totalSpaces = mediaSpaces.length;
  const availableSpaces = mediaSpaces.filter(s => s.status === 'available').length;
  const bookedSpaces = mediaSpaces.filter(s => s.status === 'booked').length;
  const totalRevenue = mediaSpaces.reduce((sum, s) => sum + s.revenue, 0);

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="w-4 h-4" />;
      case 'booked':
        return <Calendar className="w-4 h-4" />;
      case 'maintenance':
        return <Settings className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const handleAddMedia = (newMedia: any) => {
    try {
      // Use one of the authentic billboard images for new media
      const billboardImages = [billboardImage1, billboardImage2, billboardImage3];
      const randomImage = billboardImages[Math.floor(Math.random() * billboardImages.length)];
      
      // Parse price from string format (remove commas)
      const parsedPrice = typeof newMedia.price === 'string' 
        ? parseInt(newMedia.price.replace(/,/g, '')) || 0
        : newMedia.price || 0;
      
      // Convert to shared data format
      const mediaSpaceData = {
        title: newMedia.name,
        description: newMedia.description || `${newMedia.staticDigital} ${newMedia.mediaType} located in ${newMedia.location}`,
        type: newMedia.staticDigital === 'Digital' ? 'Digital Billboard' : 'Static Billboard',
        location: {
          address: newMedia.location,
          city: newMedia.location.split(',')[1]?.trim() || 'Lagos',
          state: newMedia.location.split(',')[2]?.trim() || 'Lagos',
          coordinates: {
            lat: parseFloat(newMedia.latitude) || 6.5244,
            lng: parseFloat(newMedia.longitude) || 3.3792
          }
        },
        price: {
          daily: Math.floor(parsedPrice / 30),
          weekly: Math.floor(parsedPrice / 4),
          monthly: parsedPrice
        },
        dimensions: {
          width: parseFloat(newMedia.width) || 48,
          height: parseFloat(newMedia.height) || 14,
          unit: 'ft'
        },
        availability: {
          startDate: new Date().toISOString().split('T')[0],
          endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        },
        features: [
          ...(newMedia.amenities || []),
          newMedia.staticDigital === 'Digital' ? 'LED Display' : 'Print Ready',
          'Weather Resistant',
          '24/7 Visibility'
        ],
        images: [newMedia.image || randomImage],
        owner: {
          id: currentUser.id,
          name: currentUser.name,
          company: currentUser.company,
          email: currentUser.email,
          phone: '+234 803 123 4567' // Mock phone
        },
        specifications: {
          illumination: newMedia.staticDigital === 'Digital' ? 'LED Backlit' : 'Ambient Light',
          material: newMedia.staticDigital === 'Digital' ? 'LED Panel' : 'Weather-resistant Vinyl',
          visibility: newMedia.visibilityRating || 'High Traffic Area',
          traffic: `${newMedia.dailyImpressions || '50,000'}+ daily viewers`
        },
        analytics: {
          impressions: parseInt(newMedia.dailyImpressions) || 100000,
          reach: Math.floor((parseInt(newMedia.dailyImpressions) || 100000) * 0.5),
          frequency: 2.0
        },
        demographics: {
          primaryAgeGroup: newMedia.primaryAgeGroup,
          secondaryAgeGroup: newMedia.secondaryAgeGroup,
          genderSplit: newMedia.genderSplit,
          incomeLevel: newMedia.incomeLevel,
          interests: newMedia.interests || [],
          audienceSize: newMedia.audienceSize
        },
        traffic: {
          density: newMedia.trafficDensity,
          peakHours: newMedia.peakHours,
          footTraffic: newMedia.footTraffic,
          vehicleTraffic: newMedia.vehicleTraffic,
          proximityLandmarks: newMedia.proximityLandmarks
        },
        technical: {
          operatingHours: newMedia.operatingHours,
          resolution: newMedia.resolution,
          refreshRate: newMedia.refreshRate,
          brightness: newMedia.brightness,
          weatherResistance: newMedia.weatherResistance,
          maintenanceSchedule: newMedia.maintenanceSchedule,
          lastMaintenance: newMedia.lastMaintenance
        },
        compliance: {
          permits: newMedia.permits || [],
          certifications: newMedia.certifications || [],
          status: newMedia.complianceStatus || 'Compliant'
        },
        performance: {
          peakImpressions: parseInt(newMedia.peakImpressions) || 0,
          averageViewTime: parseFloat(newMedia.averageViewTime) || 0,
          performanceScore: parseFloat(newMedia.performanceScore) || 8.0
        },
        pricing: {
          printingPrice: parseInt(newMedia.printingPrice?.replace(/,/g, '')) || 0,
          installationPrice: parseInt(newMedia.installationPrice?.replace(/,/g, '')) || 0,
          serviceCharge: Math.floor(parsedPrice * 0.1),
          netEarnings: Math.floor(parsedPrice * 0.9)
        },
        personnel: {
          printing: {
            operator: newMedia.printingOperator,
            supervisor: newMedia.printingSupervisor
          },
          installation: {
            operator: newMedia.installationOperator,
            supervisor: newMedia.installationSupervisor
          }
        },
        status: newMedia.availability ? 'available' : 'maintenance'
      };
      
      const newId = addMediaSpace(mediaSpaceData);
      setShowAddMediaModal(false);
      
      toast.success('Media space added successfully!', {
        description: `${newMedia.name} has been added to your inventory.`
      });
      
      console.log('New media space created:', { id: newId, data: mediaSpaceData });
    } catch (error) {
      console.error('Error adding media space:', error);
      toast.error('Failed to add media space', {
        description: 'Please check all required fields and try again.'
      });
    }
  };

  const handleViewMedia = (mediaId: string) => {
    setViewingMediaId(mediaId);
  };

  const handleEditMedia = (mediaId: string) => {
    setEditingMediaId(mediaId);
  };

  const handleSaveEdit = (editedData: any) => {
    try {
      const parsedPrice = typeof editedData.price === 'string' 
        ? parseInt(editedData.price.replace(/,/g, '')) || 0
        : editedData.price || 0;

      const updates = {
        title: editedData.name,
        description: editedData.description || `${editedData.staticDigital} ${editedData.mediaType} located in ${editedData.location}`,
        type: editedData.staticDigital === 'Digital' ? 'Digital Billboard' : 'Static Billboard',
        location: {
          address: editedData.location,
          city: editedData.location.split(',')[1]?.trim() || 'Lagos',
          state: editedData.location.split(',')[2]?.trim() || 'Lagos',
          coordinates: {
            lat: parseFloat(editedData.latitude) || 6.5244,
            lng: parseFloat(editedData.longitude) || 3.3792
          }
        },
        price: {
          daily: Math.floor(parsedPrice / 30),
          weekly: Math.floor(parsedPrice / 4),
          monthly: parsedPrice
        },
        dimensions: {
          width: parseFloat(editedData.width) || 48,
          height: parseFloat(editedData.height) || 14,
          unit: 'ft'
        },
        status: editedData.availability ? 'available' : 'maintenance',
        images: editedData.image ? [editedData.image] : undefined,
        analytics: {
          impressions: parseInt(editedData.dailyImpressions) || 100000,
          reach: Math.floor((parseInt(editedData.dailyImpressions) || 100000) * 0.5),
          frequency: 2.0
        },
        demographics: {
          primaryAgeGroup: editedData.primaryAgeGroup,
          secondaryAgeGroup: editedData.secondaryAgeGroup,
          genderSplit: editedData.genderSplit,
          incomeLevel: editedData.incomeLevel,
          interests: editedData.interests || [],
          audienceSize: editedData.audienceSize
        },
        traffic: {
          density: editedData.trafficDensity,
          peakHours: editedData.peakHours,
          footTraffic: editedData.footTraffic,
          vehicleTraffic: editedData.vehicleTraffic,
          proximityLandmarks: editedData.proximityLandmarks
        },
        performance: {
          peakImpressions: parseInt(editedData.peakImpressions) || 0,
          averageViewTime: parseFloat(editedData.averageViewTime) || 0,
          performanceScore: parseFloat(editedData.performanceScore) || 8.0
        }
      };

      updateMediaSpace(editedData.id, updates);
      setEditingMediaId(null);
      
      toast.success('Media space updated successfully!', {
        description: `${editedData.name} has been updated.`
      });
    } catch (error) {
      console.error('Error updating media space:', error);
      toast.error('Failed to update media space', {
        description: 'Please check all fields and try again.'
      });
    }
  };

  const handleDeleteMedia = (mediaId: string) => {
    try {
      deleteMediaSpace(mediaId);
      setViewingMediaId(null);
      toast.success('Media space deleted successfully!');
    } catch (error) {
      console.error('Error deleting media space:', error);
      toast.error('Failed to delete media space');
    }
  };

  const toggleAvailability = (id: string) => {
    const mediaSpace = ownerMediaSpaces.find(space => space.id === id);
    if (mediaSpace) {
      const newStatus = mediaSpace.status === 'available' ? 'maintenance' : 'available';
      updateMediaSpace(id, { status: newStatus });
      toast.success(`Media space ${newStatus === 'available' ? 'activated' : 'deactivated'} successfully!`);
    }
  };

  const getEditingMediaData = () => {
    const mediaSpace = mediaSpaces.find(space => space.id === editingMediaId);
    if (!mediaSpace) return null;

    // Convert back to form format for editing
    return {
      ...mediaSpace,
      staticDigital: mediaSpace.staticDigital || 'Static',
      mediaType: mediaSpace.mediaType || 'Billboard',
      facingRoad: mediaSpace.facingRoad || 'North',
      venueType: mediaSpace.venueType || 'Commercial District',
      latitude: mediaSpace.latitude?.toString() || '',
      longitude: mediaSpace.longitude?.toString() || '',
      width: mediaSpace.width?.toString() || '',
      height: mediaSpace.height?.toString() || '',
      creativeSizeW: mediaSpace.creativeSizeW?.toString() || '',
      creativeSizeH: mediaSpace.creativeSizeH?.toString() || '',
      price: mediaSpace.price.toString(),
      per: mediaSpace.per || 'Monthly',
      serviceCharge: mediaSpace.serviceCharge?.toString() || '',
      youllGet: mediaSpace.youllGet?.toString() || '',
      printingPrice: mediaSpace.printingPrice?.toString() || '',
      installationPrice: mediaSpace.installationPrice?.toString() || '',
      printingOperator: mediaSpace.printingOperator || '',
      printingSupervisor: mediaSpace.printingSupervisor || '',
      installationOperator: mediaSpace.installationOperator || '',
      installationSupervisor: mediaSpace.installationSupervisor || ''
    };
  };

  // If viewing a specific media, show the detail view
  if (viewingMediaId) {
    return (
      <MediaDetailView
        mediaId={viewingMediaId}
        onBack={() => setViewingMediaId(null)}
        onEdit={() => handleEditMedia(viewingMediaId)}
        onDelete={() => handleDeleteMedia(viewingMediaId)}
      />
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header with Add New Media Button */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Media Inventory</h1>
          <p className="text-muted-foreground">Manage your media spaces and track performance</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <Upload className="w-4 h-4" />
            <span>Import</span>
          </Button>
          <Button 
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700"
            onClick={() => setShowAddMediaModal(true)}
          >
            <Plus className="w-4 h-4" />
            <span>Add New Media</span>
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spaces</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{totalSpaces}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              Your media inventory
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{availableSpaces}</div>
            <p className="text-xs text-muted-foreground">
              {totalSpaces > 0 ? Math.round((availableSpaces / totalSpaces) * 100) : 0}% of total inventory
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Currently Booked</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{bookedSpaces}</div>
            <p className="text-xs text-muted-foreground">
              {totalSpaces > 0 ? Math.round((bookedSpaces / totalSpaces) * 100) : 0}% occupancy rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">₦{totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              Expected monthly revenue
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search media spaces..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="booked">Booked</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>

        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="digital">Digital</SelectItem>
            <SelectItem value="static">Static</SelectItem>
          </SelectContent>
        </Select>

        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="Lagos">Lagos</SelectItem>
            <SelectItem value="Abuja">Abuja</SelectItem>
            <SelectItem value="Port Harcourt">Port Harcourt</SelectItem>
            <SelectItem value="Kano">Kano</SelectItem>
            <SelectItem value="Ibadan">Ibadan</SelectItem>
            <SelectItem value="Enugu">Enugu</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Media Spaces Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMediaSpaces.map((space) => (
          <Card key={space.id} className="overflow-hidden">
            <div className="relative">
              <ImageWithFallback
                src={space.image}
                alt={space.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-3 right-3">
                <Badge className={getStatusColor(space.status)}>
                  <div className="flex items-center space-x-1">
                    {getStatusIcon(space.status)}
                    <span className="capitalize">{space.status}</span>
                  </div>
                </Badge>
              </div>
              <div className="absolute top-3 left-3">
                <Badge variant="secondary" className="capitalize">
                  {space.type}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium line-clamp-1">{space.name}</h3>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span className="line-clamp-1">{space.location}</span>
                  </div>
                  {space.venueType && (
                    <div className="text-xs text-muted-foreground mt-1">
                      {space.venueType} • Facing {space.facingRoad}
                    </div>
                  )}
                </div>

                <div className="text-sm text-muted-foreground">
                  Size: {space.size}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-lg font-semibold">
                      {space.currency}{space.price.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">per month</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Label htmlFor={`availability-${space.id}`} className="text-xs">
                      Available
                    </Label>
                    <Switch
                      id={`availability-${space.id}`}
                      checked={space.status === 'available'}
                      onCheckedChange={() => toggleAvailability(space.id)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div>
                    <div className="font-medium">{space.impressions.toLocaleString()}</div>
                    <div className="text-muted-foreground">Impressions</div>
                  </div>
                  <div>
                    <div className="font-medium">{space.bookings}</div>
                    <div className="text-muted-foreground">Bookings</div>
                  </div>
                  <div>
                    <div className="font-medium">₦{(space.revenue / 1000000).toFixed(1)}M</div>
                    <div className="text-muted-foreground">Revenue</div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleViewMedia(space.id)}
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    View
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleEditMedia(space.id)}
                  >
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="p-2">
                    <MoreHorizontal className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredMediaSpaces.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">No media spaces found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' 
              ? 'Try adjusting your search or filters'
              : 'Start by adding your first media space to your inventory'
            }
          </p>
          {!searchTerm && statusFilter === 'all' && typeFilter === 'all' && (
            <Button 
              onClick={() => setShowAddMediaModal(true)} 
              className="flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Your First Media Space</span>
            </Button>
          )}
        </div>
      )}

      {/* Add Media Modal */}
      <AddMediaInventory
        isOpen={showAddMediaModal}
        onClose={() => setShowAddMediaModal(false)}
        onSave={handleAddMedia}
        isEditing={false}
      />

      {/* Edit Media Modal */}
      {editingMediaId && getEditingMediaData() && (
        <AddMediaInventory
          isOpen={true}
          onClose={() => setEditingMediaId(null)}
          onSave={handleSaveEdit}
          editingMedia={getEditingMediaData()}
          isEditing={true}
        />
      )}
    </div>
  );
}