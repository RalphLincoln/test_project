import React, { useState, useMemo } from 'react';
import { InteractiveMediaMap } from './InteractiveMediaMap';
import { MediaListView } from './MediaListView';
import { MediaDetailModal, MediaSpace } from './MediaDetailModal';
import { EnhancedMediaDetailsPage } from './EnhancedMediaDetailsPage';
import { AdvancedSearchModal, AdvancedSearchFilters } from './AdvancedSearchModal';
import { MediaReservationPage } from './MediaReservationPage';
import { useSharedData } from '../hooks/useSharedData';
import { useIsMobile } from './ui/use-mobile';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from './ui/sheet';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import oscarBillboard from 'figma:asset/88999bc7a2fa4f572753664538751647c2e297ae.png';
import { 
  Map, 
  List, 
  Search, 
  Filter, 
  ShoppingCart, 
  Bell,
  Settings,
  X,
  MapPin,
  Eye,
  Users,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Grid,
  RotateCcw
} from 'lucide-react';

interface CartActions {
  addToCart: (media: any, duration?: number) => void;
  toggleCart: () => void;
  isInCart: (mediaId: string) => boolean;
}

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
  isPremium?: boolean;
}

interface LocationDashboardProps {
  cartActions: CartActions;
  currentUser: CurrentUser;
  onShowUpgrade?: () => void;
}

// Venue types from Figma design
const venueTypes = [
  // A - C
  { id: 'airports', name: 'Airports', section: 'A - C' },
  { id: 'bar-restaurant-jukebox', name: 'Bar/Restaurant Jukebox', section: 'A - C' },
  { id: 'bar-restaurant-tv', name: 'Bar/Restaurant TV', section: 'A - C' },
  { id: 'bar-restaurant-jukebox-2', name: 'Bar/Restaurant Jukebox', section: 'A - C' },
  { id: 'bowling-alley', name: 'Bowling Alley', section: 'A - C' },
  { id: 'bar-restaurant-jukebox-3', name: 'Bar/Restaurant Jukebox', section: 'A - C' },
  { id: 'bridge', name: 'Bridge', section: 'A - C' },
  { id: 'cannabis-dispensary', name: 'Cannabis Dispensary', section: 'A - C' },
  { id: 'cinema-lobby', name: 'Cinema Lobby', section: 'A - C' },
  { id: 'coffee-shop', name: 'Coffee Shop', section: 'A - C' },
  { id: 'college-campus', name: 'College Campus', section: 'A - C' },
  { id: 'convenience-store', name: 'Convenience Store', section: 'A - C' },

  // D - F
  { id: 'dental-clinic', name: 'Dental Clinic', section: 'D - F' },
  { id: 'doctors-office-waiting-room', name: 'Doctors Office Waiting Room', section: 'D - F' },
  { id: 'gas-station', name: 'Gas Station', section: 'D - F' },
  { id: 'golf-course', name: 'Golf Course', section: 'D - F' },
  { id: 'grocery-store', name: 'Grocery Store', section: 'D - F' },
  { id: 'gym', name: 'Gym', section: 'D - F' },

  // G - I
  { id: 'highway', name: 'Highway', section: 'G - I' },
  { id: 'hotel', name: 'Hotel', section: 'G - I' },
  { id: 'hospital', name: 'Hospital', section: 'G - I' },

  // J - L
  { id: 'liquor-wine-beer-store', name: 'Liquor / Wine / Beer Store', section: 'J - L' },

  // M - O
  { id: 'mountain-resort', name: 'Mountain Resort', section: 'M - O' },
  { id: 'office-building-other-indoor', name: 'Office Building / Other Indoor', section: 'M - O' },

  // P - Q
  { id: 'pharmacy-drugstore', name: 'Pharmacy / Drugstore', section: 'P - Q' },
  { id: 'park', name: 'Park', section: 'P - Q' },

  // R - T
  { id: 'rest-stop', name: 'Rest Stop', section: 'R - T' },
  { id: 'roadside', name: 'Roadside', section: 'R - T' },
  { id: 'salon-mens', name: 'Salon (Mens)', section: 'R - T' },
  { id: 'salon-womens', name: 'Salon (Womens)', section: 'R - T' },
  { id: 'shopping-mall', name: 'Shopping Mall', section: 'R - T' },
  { id: 'supermarket', name: 'Supermarket', section: 'R - T' },
  { id: 'subway', name: 'Subway', section: 'R - T' },
  { id: 'square', name: 'Square', section: 'R - T' },
  { id: 'transportation-terminals', name: 'Transportation Terminals', section: 'R - T' },

  // U - W
  { id: 'veterinarian-clinic', name: 'Veterinarian Clinic', section: 'U - W' },

  // X - Z
];

// Mock audience data
const savedAudiences = [
  { id: 'all', name: 'All Audiences' },
  { id: 'sprout-social', name: 'Sprout Social Audience' },
  { id: 'fof-business', name: 'FOF Small Business' },
  { id: 'podcast-listeners', name: 'Podcast Listeners' },
  { id: 'newly-wedded', name: 'Newly Wedded' }
];

export function LocationDashboard({ cartActions, currentUser, onShowUpgrade }: LocationDashboardProps) {
  const [view, setView] = useState<'map' | 'list'>('map');
  const isMobile = useIsMobile();
  const [selectedMedia, setSelectedMedia] = useState<MediaSpace | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFiltersSheet, setShowFiltersSheet] = useState(false);
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  const [showEnhancedDetails, setShowEnhancedDetails] = useState(false);
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState<Partial<AdvancedSearchFilters>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [venueTypeFilter, setVenueTypeFilter] = useState('all');
  const [venueSearchQuery, setVenueSearchQuery] = useState('');
  const [selectedAudience, setSelectedAudience] = useState('all');

  const [showReservationPage, setShowReservationPage] = useState(false);
  const [reservationMedia, setReservationMedia] = useState<MediaSpace | null>(null);

  // Use shared data for media spaces
  const { getAvailableMediaSpaces, createOrder, createReservation, isMediaSpacePurchased, addAvailabilityNotification } = useSharedData();
  const sharedMediaSpaces = getAvailableMediaSpaces();

  // Convert shared media spaces to MediaSpace format for compatibility
  const mediaSpaces: MediaSpace[] = useMemo(() => {
    return sharedMediaSpaces.map(space => {
      const isPurchased = isMediaSpacePurchased(space.id);
      return {
        id: space.id,
        name: space.title,
        location: `${space.location.address}, ${space.location.city}, ${space.location.state}`,
        image: space.images[0] || oscarBillboard,
        type: space.type === 'Digital Billboard' || space.type === 'Digital Screen' ? 'digital' : 'static',
        available: !isPurchased, // Show as unavailable if purchased
        price: space.price.monthly,
        priceUnit: 'month',
        impressions: space.analytics.impressions,
        viewers: Math.floor(space.analytics.reach / 10000),
        isPurchased, // Add purchased flag for UI logic
        boardStats: {
          orientation: space.dimensions.width > space.dimensions.height ? 'Landscape' : 'Portrait',
          facingRead: 'North', // Default value
          latitude: space.location.coordinates.lat,
          longitude: space.location.coordinates.lng,
          dimensions: `${space.dimensions.width}${space.dimensions.unit} / ${space.dimensions.height}${space.dimensions.unit}`,
          creativeSize: space.dimensions.width > space.dimensions.height ? '1500w x 500h pixels' : '1080w x 1920h pixels'
        }
      };
    });
  }, [sharedMediaSpaces, isMediaSpacePurchased]);

  const filteredVenueTypes = venueTypes.filter(venue =>
    venue.name.toLowerCase().includes(venueSearchQuery.toLowerCase())
  );

  const filteredMediaSpaces = mediaSpaces.filter(media => {
    const matchesSearch = media.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         media.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || media.type === typeFilter;
    const matchesAvailability = availabilityFilter === 'all' || 
                               (availabilityFilter === 'available' && media.available) ||
                               (availabilityFilter === 'unavailable' && !media.available);
    const matchesVenueType = venueTypeFilter === 'all'; // For now, always true since we don't have venue data
    
    // Advanced filters
    let matchesAdvanced = true;
    if (Object.keys(advancedFilters).length > 0) {
      // Price filters
      if (advancedFilters.priceMin && media.price < advancedFilters.priceMin) matchesAdvanced = false;
      if (advancedFilters.priceMax && media.price > advancedFilters.priceMax) matchesAdvanced = false;
      
      // Impressions filters
      if (advancedFilters.impressionsMin && media.impressions < advancedFilters.impressionsMin) matchesAdvanced = false;
      if (advancedFilters.impressionsMax && media.impressions > advancedFilters.impressionsMax) matchesAdvanced = false;
      
      // Media type filters
      if (advancedFilters.mediaTypes && advancedFilters.mediaTypes.length > 0) {
        const hasMatchingType = advancedFilters.mediaTypes.some(type => 
          (type === 'Static Billboard' && media.type === 'static') ||
          (type === 'Digital Display' && media.type === 'digital')
        );
        if (!hasMatchingType) matchesAdvanced = false;
      }
      
      // Availability status filters
      if (advancedFilters.availabilityStatus && advancedFilters.availabilityStatus.length > 0) {
        const hasMatchingStatus = advancedFilters.availabilityStatus.some(status =>
          (status === 'Available Now' && media.available) ||
          (status === 'Booking Required' && !media.available)
        );
        if (!hasMatchingStatus) matchesAdvanced = false;
      }

      // Orientation filters
      if (advancedFilters.orientations && advancedFilters.orientations.length > 0) {
        const hasMatchingOrientation = advancedFilters.orientations.some(orientation =>
          media.boardStats.orientation.toLowerCase() === orientation.toLowerCase()
        );
        if (!hasMatchingOrientation) matchesAdvanced = false;
      }
    }
    
    return matchesSearch && matchesType && matchesAvailability && matchesVenueType && matchesAdvanced;
  });

  const handleMediaClick = (media: MediaSpace) => {
    setSelectedMedia(media);
    setIsModalOpen(true);
  };

  const handleMediaSelect = (media: any) => {
    if (media) {
      try {
        // Convert the media object to MediaSpace format if needed
        const mediaSpace: MediaSpace = {
          id: String(media.id || 'temp-id'),
          name: String(media.name || media.title || 'Unknown Media'),
          location: typeof media.location === 'object' && media.location?.lat && media.location?.lng 
            ? String(media.address || `${media.location.lat.toFixed(4)}, ${media.location.lng.toFixed(4)}`)
            : String(media.location || 'Unknown Location'),
          image: String(media.image || media.images?.[0] || oscarBillboard),
          type: (media.type === 'digital' || media.type === 'static') ? media.type : 'static',
          available: Boolean(media.available !== false),
          price: Number(media.price?.monthly || media.price) || 300000,
          priceUnit: 'month',
          impressions: Number(media.analytics?.impressions || media.impressions) || 100000,
          viewers: Number(media.viewers) || 25,
          boardStats: {
            orientation: String(media.boardStats?.orientation || 'Landscape'),
            facingRead: String(media.boardStats?.facingRead || 'North'),
            latitude: Number(typeof media.location === 'object' && media.location?.lat ? media.location.lat : 6.5244),
            longitude: Number(typeof media.location === 'object' && media.location?.lng ? media.location.lng : 3.3792),
            dimensions: String(media.size || media.boardStats?.dimensions || '76ft / 24ft'),
            creativeSize: String(media.boardStats?.creativeSize || '1500w x 500h pixels')
          }
        };
        handleMediaClick(mediaSpace);
      } catch (error) {
        console.error('Error converting media object:', error);
        toast.error('Error loading media details');
      }
    }
  };

  const handleViewDetails = (media: MediaSpace) => {
    setSelectedMedia(media);
    setShowEnhancedDetails(true);
  };

  const handleBackFromDetails = () => {
    setShowEnhancedDetails(false);
    setSelectedMedia(null);
  };

  const handleAdvancedSearch = () => {
    setShowAdvancedSearch(true);
  };

  const handleApplyAdvancedFilters = (filters: AdvancedSearchFilters) => {
    setAdvancedFilters(filters);
    // Update basic filters based on advanced filters
    if (filters.searchQuery) {
      setSearchQuery(filters.searchQuery);
    }
    toast.success(`Applied ${Object.keys(filters).filter(key => {
      const value = filters[key as keyof AdvancedSearchFilters];
      return Array.isArray(value) ? value.length > 0 : value !== '' && value !== 0 && value !== 'any' && value !== 'flexible';
    }).length} advanced filters`);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (searchQuery) count++;
    if (typeFilter !== 'all') count++;
    if (availabilityFilter !== 'all') count++;
    if (venueTypeFilter !== 'all') count++;
    if (selectedAudience !== 'all') count++;
    
    // Count advanced filters
    if (Object.keys(advancedFilters).length > 0) {
      Object.entries(advancedFilters).forEach(([key, value]) => {
        if (Array.isArray(value) && value.length > 0) count++;
        else if (typeof value === 'string' && value !== '' && value !== 'any' && value !== 'flexible') count++;
        else if (typeof value === 'number' && key.includes('Min') && value > 0) count++;
        else if (typeof value === 'number' && key.includes('Max') && 
                 ((key.includes('impressions') && value < 1000000) || 
                  (key.includes('price') && value < 10000000))) count++;
      });
    }
    
    return count;
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setAvailabilityFilter('all');
    setVenueTypeFilter('all');
    setSelectedAudience('all');
    setAdvancedFilters({});
    setVenueSearchQuery('');
    toast.success('All filters cleared');
  };

  const getActiveFilterLabels = () => {
    const labels: { key: string; label: string; onRemove: () => void }[] = [];
    
    if (searchQuery) {
      labels.push({
        key: 'search',
        label: `Search: "${searchQuery}"`,
        onRemove: () => setSearchQuery('')
      });
    }
    
    if (typeFilter !== 'all') {
      labels.push({
        key: 'type',
        label: `Type: ${typeFilter}`,
        onRemove: () => setTypeFilter('all')
      });
    }
    
    if (availabilityFilter !== 'all') {
      labels.push({
        key: 'availability',
        label: `Status: ${availabilityFilter}`,
        onRemove: () => setAvailabilityFilter('all')
      });
    }

    if (selectedAudience !== 'all') {
      const audience = savedAudiences.find(a => a.id === selectedAudience);
      labels.push({
        key: 'audience',
        label: `Audience: ${audience?.name}`,
        onRemove: () => setSelectedAudience('all')
      });
    }

    // Advanced filters
    Object.entries(advancedFilters).forEach(([key, value]) => {
      if (Array.isArray(value) && value.length > 0) {
        labels.push({
          key: `advanced-${key}`,
          label: `${key}: ${value.length} selected`,
          onRemove: () => setAdvancedFilters(prev => ({ ...prev, [key]: [] }))
        });
      } else if (typeof value === 'string' && value !== '' && value !== 'any' && value !== 'flexible') {
        labels.push({
          key: `advanced-${key}`,
          label: `${key}: ${value}`,
          onRemove: () => setAdvancedFilters(prev => ({ ...prev, [key]: key.includes('gender') ? 'any' : '' }))
        });
      } else if (typeof value === 'number' && 
                ((key.includes('Min') && value > 0) || 
                 (key.includes('Max') && 
                  ((key.includes('impressions') && value < 1000000) || 
                   (key.includes('price') && value < 10000000))))) {
        labels.push({
          key: `advanced-${key}`,
          label: `${key}: ${value.toLocaleString()}`,
          onRemove: () => setAdvancedFilters(prev => ({ 
            ...prev, 
            [key]: key.includes('Min') ? 0 : key.includes('impressions') ? 1000000 : 10000000 
          }))
        });
      }
    });
    
    return labels;
  };

  const handleAddToCart = (media: MediaSpace, duration: number = 1) => {
    // Add to global cart using the complete MediaSpace object
    cartActions.addToCart(media, duration);
    
    toast.success('Added to cart successfully');
  };

  const handleReserve = (media: MediaSpace, duration: number) => {
    // Navigate to reservation page instead of adding to cart
    setReservationMedia(media);
    setShowReservationPage(true);
    setIsModalOpen(false);
  };

  const handleNotifyWhenAvailable = (media: MediaSpace) => {
    const notification = addAvailabilityNotification(media.id, currentUser.id, currentUser.email);
    toast.success('Notification set! 🔔', {
      description: `You'll be notified when "${media.name}" becomes available again.`
    });
  };

  const handleBooking = () => {
    if (selectedMedia) {
      handleReserve(selectedMedia, 1);
    }
  };

  const handleReservationComplete = (reservationData: any) => {
    // Create reservation in shared data
    const mediaSpace = sharedMediaSpaces.find(space => space.id === reservationData.mediaSpaceId);
    if (mediaSpace) {
      createReservation({
        mediaSpaceId: reservationData.mediaSpaceId,
        mediaSpace: mediaSpace,
        buyer: reservationData.buyer,
        campaign: {
          name: `Reservation for ${mediaSpace.title}`,
          startDate: new Date().toISOString().split('T')[0],
          endDate: reservationData.reservationExpiry,
          budget: reservationData.pricing.total
        },
        pricing: reservationData.pricing,
        status: 'reserved',
        paymentStatus: 'paid',
        paymentMethod: reservationData.paymentMethod,
        reservationExpiry: reservationData.reservationExpiry,
        type: 'reservation'
      });
    }
    
    // Close reservation page and go back to main view
    setShowReservationPage(false);
    setReservationMedia(null);
    toast.success('Media space reserved successfully!');
  };

  const handleBackFromReservation = () => {
    setShowReservationPage(false);
    setReservationMedia(null);
  };

  // Mobile Filter Component
  const MobileFiltersSheet = () => (
    <Sheet open={showFiltersSheet} onOpenChange={setShowFiltersSheet}>
      <SheetTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="relative"
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filters
          {getActiveFiltersCount() > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs"
            >
              {getActiveFiltersCount()}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[80vh]">
        <SheetHeader>
          <SheetTitle>Filter Media Spaces</SheetTitle>
        </SheetHeader>
        <ScrollArea className="h-full mt-4">
          <div className="space-y-6 pb-6">
            {/* Basic Filters */}
            <div className="space-y-4">
              <h4 className="font-medium">Basic Filters</h4>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Media Type</label>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="static">Static</SelectItem>
                    <SelectItem value="digital">Digital</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Availability</label>
                <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="unavailable">Purchased</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Audience</label>
                <Select value={selectedAudience} onValueChange={setSelectedAudience}>
                  <SelectTrigger>
                    <SelectValue placeholder="Audience" />
                  </SelectTrigger>
                  <SelectContent>
                    {savedAudiences.map((audience) => (
                      <SelectItem key={audience.id} value={audience.id}>
                        {audience.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Venue Types */}
            <div className="space-y-4">
              <h4 className="font-medium">Venue Types</h4>
              <div className="space-y-2">
                <Input
                  placeholder="Search venue types..."
                  value={venueSearchQuery}
                  onChange={(e) => setVenueSearchQuery(e.target.value)}
                />
                <Select value={venueTypeFilter} onValueChange={setVenueTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Venue Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Venue Types</SelectItem>
                    {['A - C', 'D - F', 'G - I', 'J - L', 'M - O', 'P - Q', 'R - T', 'U - W', 'X - Z'].map((section) => (
                      <div key={section}>
                        {filteredVenueTypes.some(venue => venue.section === section) && (
                          <>
                            <div className="px-2 py-1 text-xs text-muted-foreground bg-gray-50">
                              {section}
                            </div>
                            {filteredVenueTypes
                              .filter(venue => venue.section === section)
                              .map((venue) => (
                                <SelectItem key={venue.id} value={venue.id}>
                                  {venue.name}
                                </SelectItem>
                              ))}
                          </>
                        )}
                      </div>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Active Filters */}
            {getActiveFiltersCount() > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Active Filters ({getActiveFiltersCount()})</h4>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={clearAllFilters}
                    className="text-xs h-7"
                  >
                    <RotateCcw className="w-3 h-3 mr-1" />
                    Clear All
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {getActiveFilterLabels().map((filter) => (
                    <Badge
                      key={filter.key}
                      variant="secondary"
                      className="flex items-center space-x-1 pr-1"
                    >
                      <span className="text-xs">{filter.label}</span>
                      <button
                        onClick={filter.onRemove}
                        className="ml-1 hover:bg-background rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowFiltersSheet(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1"
                onClick={() => {
                  setShowFiltersSheet(false);
                  toast.success(`${getActiveFiltersCount()} filters applied`);
                }}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );

  // Show reservation page if selected
  if (showReservationPage && reservationMedia) {
    // Convert MediaSpace to the format expected by MediaReservationPage
    const reservationMediaSpace = {
      id: reservationMedia.id,
      title: reservationMedia.name,
      description: `${reservationMedia.type} media space in ${reservationMedia.location}`,
      type: reservationMedia.type === 'digital' ? 'Digital Billboard' : 'Static Billboard',
      location: {
        address: reservationMedia.location,
        city: 'Lagos',
        state: 'Lagos'
      },
      price: {
        daily: Math.floor(reservationMedia.price / 30),
        weekly: Math.floor(reservationMedia.price / 4),
        monthly: reservationMedia.price
      },
      dimensions: {
        width: 12,
        height: 6,
        unit: 'meters'
      },
      availability: {
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      },
      features: ['High Traffic', 'Premium Location'],
      images: [reservationMedia.image],
      analytics: {
        impressions: reservationMedia.impressions,
        reach: Math.floor(reservationMedia.impressions * 0.7),
        frequency: 2.1
      }
    };

    return (
      <MediaReservationPage
        mediaSpace={reservationMediaSpace}
        currentUser={currentUser}
        onBack={handleBackFromReservation}
        onReservationComplete={handleReservationComplete}
      />
    );
  }

  // Show enhanced details page if selected
  if (showEnhancedDetails) {
    return (
      <EnhancedMediaDetailsPage
        onBack={handleBackFromDetails}
        onBook={handleBooking}
        isPremiumUser={currentUser.isPremium || false}
        onUpgrade={onShowUpgrade}
        currentUser={currentUser}
      />
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-3 md:p-6 border-b flex-shrink-0">
        <div className="flex flex-col space-y-3 md:space-y-4">
          {/* Title and Stats Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
            <div>
              <h1 className="text-lg md:text-xl">Media Booking</h1>
              <p className="text-muted-foreground text-sm">
                {filteredMediaSpaces.filter(m => m.available).length} available • {filteredMediaSpaces.filter(m => !m.available).length} purchased
                {getActiveFiltersCount() > 0 && (
                  <span className="ml-2 text-blue-600">
                    • {getActiveFiltersCount()} filters active
                  </span>
                )}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={cartActions.toggleCart}
                className="relative"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart
              </Button>
            </div>
          </div>

          {/* Search and Quick Filters Row */}
          <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-4">
            <div className="flex items-center space-x-2 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              {isMobile ? (
                <MobileFiltersSheet />
              ) : (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleAdvancedSearch}
                  className="relative"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Advanced Search
                  {getActiveFiltersCount() > 5 && (
                    <Badge 
                      variant="destructive" 
                      className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs"
                    >
                      {getActiveFiltersCount()}
                    </Badge>
                  )}
                </Button>
              )}
            </div>
          </div>

          {/* Desktop Filters Row */}
          {!isMobile && (
            <div className="flex flex-wrap items-center gap-2 md:gap-4">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-24 md:w-32">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="static">Static</SelectItem>
                  <SelectItem value="digital">Digital</SelectItem>
                </SelectContent>
              </Select>

              <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                <SelectTrigger className="w-28 md:w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="unavailable">Purchased</SelectItem>
                </SelectContent>
              </Select>

              <Select value={venueTypeFilter} onValueChange={setVenueTypeFilter}>
                <SelectTrigger className="w-40 md:w-48">
                  <SelectValue placeholder="Venue Types" />
                </SelectTrigger>
                <SelectContent>
                  <div className="p-2">
                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-2 top-2.5 text-muted-foreground" />
                      <Input
                        placeholder="Search for a venue type"
                        value={venueSearchQuery}
                        onChange={(e) => setVenueSearchQuery(e.target.value)}
                        className="pl-8"
                      />
                    </div>
                  </div>
                  <SelectItem value="all">All Venue Types</SelectItem>
                  {['A - C', 'D - F', 'G - I', 'J - L', 'M - O', 'P - Q', 'R - T', 'U - W', 'X - Z'].map((section) => (
                    <div key={section}>
                      {filteredVenueTypes.some(venue => venue.section === section) && (
                        <>
                          <div className="px-2 py-1 text-xs text-muted-foreground bg-gray-50">
                            {section}
                          </div>
                          {filteredVenueTypes
                            .filter(venue => venue.section === section)
                            .map((venue) => (
                              <SelectItem key={venue.id} value={venue.id}>
                                {venue.name}
                              </SelectItem>
                            ))}
                        </>
                      )}
                    </div>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedAudience} onValueChange={setSelectedAudience}>
                <SelectTrigger className="w-40 md:w-48">
                  <SelectValue placeholder="Audience" />
                </SelectTrigger>
                <SelectContent>
                  {savedAudiences.map((audience) => (
                    <SelectItem key={audience.id} value={audience.id}>
                      {audience.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Active Filters */}
          {getActiveFiltersCount() > 0 && (
            <Collapsible open={filtersExpanded} onOpenChange={setFiltersExpanded}>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Active filters ({getActiveFiltersCount()})</span>
                  {!filtersExpanded && getActiveFilterLabels().slice(0, isMobile ? 1 : 3).map((filter) => (
                    <Badge
                      key={filter.key}
                      variant="secondary"
                      className="text-xs"
                    >
                      {filter.label}
                    </Badge>
                  ))}
                  {getActiveFilterLabels().length > (isMobile ? 1 : 3) && !filtersExpanded && (
                    <Badge variant="outline" className="text-xs">
                      +{getActiveFilterLabels().length - (isMobile ? 1 : 3)} more
                    </Badge>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={clearAllFilters}
                    className="text-xs h-7 px-2"
                  >
                    Clear all
                  </Button>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                      {filtersExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                </div>
              </div>
              <CollapsibleContent>
                <div className="flex flex-wrap gap-2 mt-2">
                  {getActiveFilterLabels().map((filter) => (
                    <Badge
                      key={filter.key}
                      variant="secondary"
                      className="flex items-center space-x-1 pr-1"
                    >
                      <span className="text-xs">{filter.label}</span>
                      <button
                        onClick={filter.onRemove}
                        className="ml-1 hover:bg-background rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          )}

          {/* View Toggle */}
          <div className="flex justify-center md:justify-start">
            <div className="flex rounded-lg border bg-muted p-1 w-full md:w-auto">
              <Button
                variant={view === 'map' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setView('map')}
                className="flex-1 md:flex-none h-8"
              >
                <Map className="w-4 h-4 mr-2" />
                Map View
              </Button>
              <Button
                variant={view === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setView('list')}
                className="flex-1 md:flex-none h-8"
              >
                <Grid className="w-4 h-4 mr-2" />
                List View
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {view === 'map' ? (
          <InteractiveMediaMap
            mediaSpaces={filteredMediaSpaces}
            onMediaClick={handleMediaSelect}
            onAddToCart={handleAddToCart}
            isInCart={cartActions.isInCart}
            onNotifyWhenAvailable={handleNotifyWhenAvailable}
            currentUser={currentUser}
          />
        ) : (
          <MediaListView
            mediaSpaces={filteredMediaSpaces}
            onMediaClick={handleMediaSelect}
            onAddToCart={handleAddToCart}
            isInCart={cartActions.isInCart}
            onNotifyWhenAvailable={handleNotifyWhenAvailable}
          />
        )}
      </div>

      {/* Media Detail Modal */}
      {isModalOpen && selectedMedia && (
        <MediaDetailModal
          media={selectedMedia}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedMedia(null);
          }}
          onAddToCart={handleAddToCart}
          onViewDetails={handleViewDetails}
          onReserve={handleReserve}
          onNotifyWhenAvailable={handleNotifyWhenAvailable}
          isInCart={cartActions.isInCart(selectedMedia.id)}
          currentUser={currentUser}
        />
      )}

      {/* Advanced Search Modal */}
      {showAdvancedSearch && (
        <AdvancedSearchModal
          isOpen={showAdvancedSearch}
          onClose={() => setShowAdvancedSearch(false)}
          onApplyFilters={handleApplyAdvancedFilters}
          currentFilters={advancedFilters}
        />
      )}
    </div>
  );
}