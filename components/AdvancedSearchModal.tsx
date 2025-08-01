import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { 
  Search, Filter, MapPin, DollarSign, Users, Eye, 
  Calendar, Target, Zap, X, RotateCcw, CheckCircle, Save, Bookmark
} from 'lucide-react';
import { useIsMobile } from './ui/use-mobile';

export interface AdvancedSearchFilters {
  // Basic Search
  searchQuery: string;
  
  // Location Filters
  locationRadius: number;
  specificLocations: string[];
  venueTypes: string[];
  
  // Media Filters
  mediaTypes: string[];
  availabilityStatus: string[];
  boardSizes: string[];
  orientations: string[];
  
  // Performance Filters
  impressionsMin: number;
  impressionsMax: number;
  engagementRateMin: number;
  engagementRateMax: number;
  
  // Pricing Filters
  priceMin: number;
  priceMax: number;
  budgetAllocation: string;
  
  // Demographics
  ageGroups: string[];
  genderPreference: string;
  incomeLevel: string[];
  interests: string[];
  
  // Timing
  availabilityStart: string;
  availabilityEnd: string;
  preferredHours: string[];
  
  // Attribution
  attributionTypes: string[];
  performanceHistory: string;
  competitiveBenchmark: string;
}

interface AdvancedSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: AdvancedSearchFilters) => void;
  currentFilters?: Partial<AdvancedSearchFilters>;
}

export function AdvancedSearchModal({ 
  isOpen, 
  onClose, 
  onApplyFilters, 
  currentFilters = {} 
}: AdvancedSearchModalProps) {
  const isMobile = useIsMobile();
  const [filters, setFilters] = useState<AdvancedSearchFilters>({
    searchQuery: currentFilters.searchQuery || '',
    locationRadius: currentFilters.locationRadius || 10,
    specificLocations: currentFilters.specificLocations || [],
    venueTypes: currentFilters.venueTypes || [],
    mediaTypes: currentFilters.mediaTypes || [],
    availabilityStatus: currentFilters.availabilityStatus || [],
    boardSizes: currentFilters.boardSizes || [],
    orientations: currentFilters.orientations || [],
    impressionsMin: currentFilters.impressionsMin || 0,
    impressionsMax: currentFilters.impressionsMax || 1000000,
    engagementRateMin: currentFilters.engagementRateMin || 0,
    engagementRateMax: currentFilters.engagementRateMax || 10,
    priceMin: currentFilters.priceMin || 0,
    priceMax: currentFilters.priceMax || 10000000,
    budgetAllocation: currentFilters.budgetAllocation || 'flexible',
    ageGroups: currentFilters.ageGroups || [],
    genderPreference: currentFilters.genderPreference || 'any',
    incomeLevel: currentFilters.incomeLevel || [],
    interests: currentFilters.interests || [],
    availabilityStart: currentFilters.availabilityStart || '',
    availabilityEnd: currentFilters.availabilityEnd || '',
    preferredHours: currentFilters.preferredHours || [],
    attributionTypes: currentFilters.attributionTypes || [],
    performanceHistory: currentFilters.performanceHistory || 'any',
    competitiveBenchmark: currentFilters.competitiveBenchmark || 'market-average'
  });

  const [activeTab, setActiveTab] = useState('location');
  const [showSavePreset, setShowSavePreset] = useState(false);
  const [presetName, setPresetName] = useState('');
  
  // Mock saved presets
  const [savedPresets] = useState([
    { name: 'Premium Lagos Locations', filters: { locationRadius: 5, priceMin: 1000000, venueTypes: ['Shopping Malls', 'Airports'] } },
    { name: 'Budget Campaign', filters: { priceMax: 500000, impressionsMin: 50000 } },
    { name: 'Tech Audience', filters: { interests: ['Technology'], ageGroups: ['25-34', '35-44'] } }
  ]);

  // Options data
  const venueTypeOptions = [
    'Airports', 'Shopping Malls', 'Highway', 'Bus Stops', 'Train Stations',
    'Office Buildings', 'Retail Stores', 'Restaurants', 'Gas Stations', 'Hospitals'
  ];

  const ageGroupOptions = [
    '13-17', '18-24', '25-34', '35-44', '45-54', '55-64', '65+'
  ];

  const interestOptions = [
    'Technology', 'Automotive', 'Fashion', 'Food & Beverage', 'Travel',
    'Finance', 'Healthcare', 'Education', 'Entertainment', 'Sports'
  ];

  const attributionTypeOptions = [
    'Footfall Attribution', 'Website Attribution', 'App Attribution', 
    'Purchase Attribution', 'QR Code Scans', 'Social Media Engagement'
  ];

  const updateFilters = (key: keyof AdvancedSearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleArrayFilter = (key: keyof AdvancedSearchFilters, value: string) => {
    setFilters(prev => {
      const currentArray = prev[key] as string[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value];
      return { ...prev, [key]: newArray };
    });
  };

  const resetFilters = () => {
    setFilters({
      searchQuery: '',
      locationRadius: 10,
      specificLocations: [],
      venueTypes: [],
      mediaTypes: [],
      availabilityStatus: [],
      boardSizes: [],
      orientations: [],
      impressionsMin: 0,
      impressionsMax: 1000000,
      engagementRateMin: 0,
      engagementRateMax: 10,
      priceMin: 0,
      priceMax: 10000000,
      budgetAllocation: 'flexible',
      ageGroups: [],
      genderPreference: 'any',
      incomeLevel: [],
      interests: [],
      availabilityStart: '',
      availabilityEnd: '',
      preferredHours: [],
      attributionTypes: [],
      performanceHistory: 'any',
      competitiveBenchmark: 'market-average'
    });
  };

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
  };

  const handleSavePreset = () => {
    if (presetName.trim()) {
      console.log('Saving preset:', presetName, filters);
      setShowSavePreset(false);
      setPresetName('');
      // In a real app, this would save to backend/localStorage
    }
  };

  const loadPreset = (presetFilters: any) => {
    setFilters(prev => ({ ...prev, ...presetFilters }));
  };

  const getAppliedFiltersCount = () => {
    let count = 0;
    if (filters.searchQuery) count++;
    if (filters.locationRadius !== 10) count++;
    if (filters.specificLocations.length > 0) count++;
    if (filters.venueTypes.length > 0) count++;
    if (filters.mediaTypes.length > 0) count++;
    if (filters.availabilityStatus.length > 0) count++;
    if (filters.impressionsMin > 0 || filters.impressionsMax < 1000000) count++;
    if (filters.priceMin > 0 || filters.priceMax < 10000000) count++;
    if (filters.ageGroups.length > 0) count++;
    if (filters.genderPreference !== 'any') count++;
    if (filters.interests.length > 0) count++;
    if (filters.availabilityStart || filters.availabilityEnd) count++;
    if (filters.attributionTypes.length > 0) count++;
    return count;
  };

  const getFilterSummary = () => {
    const summary: string[] = [];
    
    if (filters.searchQuery) summary.push(`Search: "${filters.searchQuery}"`);
    if (filters.locationRadius !== 10) summary.push(`Radius: ${filters.locationRadius}km`);
    if (filters.venueTypes.length > 0) summary.push(`Venues: ${filters.venueTypes.length} selected`);
    if (filters.mediaTypes.length > 0) summary.push(`Media: ${filters.mediaTypes.length} types`);
    if (filters.priceMin > 0 || filters.priceMax < 10000000) {
      summary.push(`Price: ₦${filters.priceMin.toLocaleString()} - ₦${filters.priceMax.toLocaleString()}`);
    }
    if (filters.impressionsMin > 0 || filters.impressionsMax < 1000000) {
      summary.push(`Impressions: ${filters.impressionsMin.toLocaleString()} - ${filters.impressionsMax.toLocaleString()}`);
    }
    if (filters.ageGroups.length > 0) summary.push(`Ages: ${filters.ageGroups.length} groups`);
    if (filters.genderPreference !== 'any') summary.push(`Gender: ${filters.genderPreference}`);
    if (filters.interests.length > 0) summary.push(`Interests: ${filters.interests.length} selected`);
    if (filters.attributionTypes.length > 0) summary.push(`Attribution: ${filters.attributionTypes.length} types`);
    
    return summary.slice(0, 3); // Show first 3 for preview
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`${isMobile ? 'max-w-[95vw] h-[95vh]' : 'max-w-4xl max-h-[90vh]'} overflow-hidden flex flex-col`}>
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="flex items-center space-x-2">
                <Filter className="w-5 h-5" />
                <span>Advanced Search</span>
                {getAppliedFiltersCount() > 0 && (
                  <Badge variant="secondary">
                    {getAppliedFiltersCount()} filters applied
                  </Badge>
                )}
              </DialogTitle>
              <DialogDescription className="sr-only">
                Configure advanced search filters for media spaces including location, performance, pricing, and audience targeting options.
              </DialogDescription>
            </div>
            <div className="flex items-center space-x-2">
              {getAppliedFiltersCount() > 0 && (
                <Button variant="ghost" size="sm" onClick={() => setShowSavePreset(true)}>
                  <Save className="w-4 h-4 mr-1" />
                  Save Preset
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          {/* Saved Presets */}
          {savedPresets.length > 0 && (
            <div className="mb-4">
              <Label className="text-sm font-medium mb-2 flex items-center">
                <Bookmark className="w-4 h-4 mr-1" />
                Quick Presets
              </Label>
              <div className="flex flex-wrap gap-2">
                {savedPresets.map((preset, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => loadPreset(preset.filters)}
                    className="text-xs"
                  >
                    {preset.name}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <TabsList className={`flex-shrink-0 ${isMobile ? 'grid grid-cols-3 grid-rows-2 h-20' : 'grid grid-cols-6'} w-full`}>
              <TabsTrigger value="location" className="text-xs">
                {isMobile ? 'Location' : 'Location'}
              </TabsTrigger>
              <TabsTrigger value="media" className="text-xs">
                {isMobile ? 'Media' : 'Media'}
              </TabsTrigger>
              <TabsTrigger value="performance" className="text-xs">
                {isMobile ? 'Performance' : 'Performance'}
              </TabsTrigger>
              <TabsTrigger value="pricing" className="text-xs">
                {isMobile ? 'Pricing' : 'Pricing'}
              </TabsTrigger>
              <TabsTrigger value="audience" className="text-xs">
                {isMobile ? 'Audience' : 'Audience'}
              </TabsTrigger>
              <TabsTrigger value="attribution" className="text-xs">
                {isMobile ? 'Attribution' : 'Attribution'}
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto mt-4">
              {/* Location Tab */}
              <TabsContent value="location" className="space-y-6 mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>Location Filters</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Search Query */}
                    <div className="space-y-2">
                      <Label>Search Query</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          placeholder="Search locations, areas, landmarks..."
                          value={filters.searchQuery}
                          onChange={(e) => updateFilters('searchQuery', e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    {/* Location Radius */}
                    <div className="space-y-3">
                      <Label>Search Radius: {filters.locationRadius}km</Label>
                      <Slider
                        value={[filters.locationRadius]}
                        onValueChange={(value) => updateFilters('locationRadius', value[0])}
                        max={50}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>1km</span>
                        <span>50km</span>
                      </div>
                    </div>

                    {/* Venue Types */}
                    <div className="space-y-3">
                      <Label>Venue Types</Label>
                      <div className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-2'} gap-2 max-h-40 overflow-y-auto`}>
                        {venueTypeOptions.map(venue => (
                          <div key={venue} className="flex items-center space-x-2">
                            <Checkbox
                              id={`venue-${venue}`}
                              checked={filters.venueTypes.includes(venue)}
                              onCheckedChange={() => toggleArrayFilter('venueTypes', venue)}
                            />
                            <Label htmlFor={`venue-${venue}`} className="text-sm">
                              {venue}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Media Tab */}
              <TabsContent value="media" className="space-y-6 mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Media Specifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Media Types */}
                    <div className="space-y-3">
                      <Label>Media Types</Label>
                      <div className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-2'} gap-2`}>
                        {['Static Billboard', 'Digital Display', 'LED Screen', 'Transit Ad', 'Street Furniture'].map(type => (
                          <div key={type} className="flex items-center space-x-2">
                            <Checkbox
                              id={`media-${type}`}
                              checked={filters.mediaTypes.includes(type)}
                              onCheckedChange={() => toggleArrayFilter('mediaTypes', type)}
                            />
                            <Label htmlFor={`media-${type}`} className="text-sm">
                              {type}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Availability Status */}
                    <div className="space-y-3">
                      <Label>Availability Status</Label>
                      <div className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-2'} gap-2`}>
                        {['Available Now', 'Available Soon', 'Booking Required', 'Premium Only'].map(status => (
                          <div key={status} className="flex items-center space-x-2">
                            <Checkbox
                              id={`status-${status}`}
                              checked={filters.availabilityStatus.includes(status)}
                              onCheckedChange={() => toggleArrayFilter('availabilityStatus', status)}
                            />
                            <Label htmlFor={`status-${status}`} className="text-sm">
                              {status}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Board Orientations */}
                    <div className="space-y-3">
                      <Label>Board Orientations</Label>
                      <div className={`${isMobile ? 'space-y-2' : 'flex space-x-4'}`}>
                        {['Landscape', 'Portrait', 'Square'].map(orientation => (
                          <div key={orientation} className="flex items-center space-x-2">
                            <Checkbox
                              id={`orientation-${orientation}`}
                              checked={filters.orientations.includes(orientation)}
                              onCheckedChange={() => toggleArrayFilter('orientations', orientation)}
                            />
                            <Label htmlFor={`orientation-${orientation}`} className="text-sm">
                              {orientation}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Performance Tab */}
              <TabsContent value="performance" className="space-y-6 mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Eye className="w-4 h-4" />
                      <span>Performance Metrics</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Impressions Range */}
                    <div className="space-y-3">
                      <Label>Daily Impressions Range</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="impressions-min" className="text-xs text-muted-foreground">
                            Minimum
                          </Label>
                          <Input
                            id="impressions-min"
                            type="number"
                            value={filters.impressionsMin}
                            onChange={(e) => updateFilters('impressionsMin', parseInt(e.target.value) || 0)}
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <Label htmlFor="impressions-max" className="text-xs text-muted-foreground">
                            Maximum
                          </Label>
                          <Input
                            id="impressions-max"
                            type="number"
                            value={filters.impressionsMax}
                            onChange={(e) => updateFilters('impressionsMax', parseInt(e.target.value) || 1000000)}
                            placeholder="1,000,000"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Engagement Rate */}
                    <div className="space-y-3">
                      <Label>Minimum Engagement Rate: {filters.engagementRateMin}%</Label>
                      <Slider
                        value={[filters.engagementRateMin]}
                        onValueChange={(value) => updateFilters('engagementRateMin', value[0])}
                        max={10}
                        min={0}
                        step={0.1}
                        className="w-full"
                      />
                    </div>

                    {/* Performance History */}
                    <div className="space-y-2">
                      <Label>Performance History</Label>
                      <Select value={filters.performanceHistory} onValueChange={(value) => updateFilters('performanceHistory', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">Any Performance Level</SelectItem>
                          <SelectItem value="high-performing">High Performing Only</SelectItem>
                          <SelectItem value="above-average">Above Average</SelectItem>
                          <SelectItem value="consistent">Consistent Performance</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Pricing Tab */}
              <TabsContent value="pricing" className="space-y-6 mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4" />
                      <span>Pricing Filters</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Price Range */}
                    <div className="space-y-3">
                      <Label>Price Range (Monthly)</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="price-min" className="text-xs text-muted-foreground">
                            Minimum (₦)
                          </Label>
                          <Input
                            id="price-min"
                            type="number"
                            value={filters.priceMin}
                            onChange={(e) => updateFilters('priceMin', parseInt(e.target.value) || 0)}
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <Label htmlFor="price-max" className="text-xs text-muted-foreground">
                            Maximum (₦)
                          </Label>
                          <Input
                            id="price-max"
                            type="number"
                            value={filters.priceMax}
                            onChange={(e) => updateFilters('priceMax', parseInt(e.target.value) || 10000000)}
                            placeholder="10,000,000"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Budget Allocation */}
                    <div className="space-y-3">
                      <Label>Budget Allocation Preference</Label>
                      <RadioGroup value={filters.budgetAllocation} onValueChange={(value) => updateFilters('budgetAllocation', value)}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="flexible" id="flexible" />
                          <Label htmlFor="flexible">Flexible - Best value for budget</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="premium" id="premium" />
                          <Label htmlFor="premium">Premium - Highest impact locations</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="volume" id="volume" />
                          <Label htmlFor="volume">Volume - Maximum reach</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="targeted" id="targeted" />
                          <Label htmlFor="targeted">Targeted - Specific demographics</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Audience Tab */}
              <TabsContent value="audience" className="space-y-6 mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>Audience Targeting</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Age Groups */}
                    <div className="space-y-3">
                      <Label>Target Age Groups</Label>
                      <div className="grid grid-cols-4 gap-2">
                        {ageGroupOptions.map(age => (
                          <div key={age} className="flex items-center space-x-2">
                            <Checkbox
                              id={`age-${age}`}
                              checked={filters.ageGroups.includes(age)}
                              onCheckedChange={() => toggleArrayFilter('ageGroups', age)}
                            />
                            <Label htmlFor={`age-${age}`} className="text-sm">
                              {age}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Gender Preference */}
                    <div className="space-y-3">
                      <Label>Gender Preference</Label>
                      <RadioGroup value={filters.genderPreference} onValueChange={(value) => updateFilters('genderPreference', value)}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="any" id="gender-any" />
                          <Label htmlFor="gender-any">Any</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="male" id="gender-male" />
                          <Label htmlFor="gender-male">Primarily Male</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="female" id="gender-female" />
                          <Label htmlFor="gender-female">Primarily Female</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Interests */}
                    <div className="space-y-3">
                      <Label>Target Interests</Label>
                      <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                        {interestOptions.map(interest => (
                          <div key={interest} className="flex items-center space-x-2">
                            <Checkbox
                              id={`interest-${interest}`}
                              checked={filters.interests.includes(interest)}
                              onCheckedChange={() => toggleArrayFilter('interests', interest)}
                            />
                            <Label htmlFor={`interest-${interest}`} className="text-sm">
                              {interest}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Attribution Tab */}
              <TabsContent value="attribution" className="space-y-6 mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="w-4 h-4" />
                      <span>Attribution & Analytics</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Attribution Types */}
                    <div className="space-y-3">
                      <Label>Required Attribution Types</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {attributionTypeOptions.map(type => (
                          <div key={type} className="flex items-center space-x-2">
                            <Checkbox
                              id={`attribution-${type}`}
                              checked={filters.attributionTypes.includes(type)}
                              onCheckedChange={() => toggleArrayFilter('attributionTypes', type)}
                            />
                            <Label htmlFor={`attribution-${type}`} className="text-sm">
                              {type}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Competitive Benchmark */}
                    <div className="space-y-2">
                      <Label>Competitive Benchmark</Label>
                      <Select value={filters.competitiveBenchmark} onValueChange={(value) => updateFilters('competitiveBenchmark', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="market-average">Market Average</SelectItem>
                          <SelectItem value="top-quartile">Top Quartile</SelectItem>
                          <SelectItem value="industry-leader">Industry Leader</SelectItem>
                          <SelectItem value="category-best">Category Best</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Availability Dates */}
                    <div className="space-y-3">
                      <Label>Campaign Dates</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="start-date" className="text-xs text-muted-foreground">
                            Start Date
                          </Label>
                          <Input
                            id="start-date"
                            type="date"
                            value={filters.availabilityStart}
                            onChange={(e) => updateFilters('availabilityStart', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="end-date" className="text-xs text-muted-foreground">
                            End Date
                          </Label>
                          <Input
                            id="end-date"
                            type="date"
                            value={filters.availabilityEnd}
                            onChange={(e) => updateFilters('availabilityEnd', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Filter Preview */}
        {getAppliedFiltersCount() > 0 && (
          <div className="flex-shrink-0 p-3 bg-muted/50 rounded-lg mb-4">
            <div className="text-sm font-medium mb-2">Filter Preview:</div>
            <div className="text-xs text-muted-foreground space-y-1">
              {getFilterSummary().map((summary, index) => (
                <div key={index}>• {summary}</div>
              ))}
              {getAppliedFiltersCount() > getFilterSummary().length && (
                <div>• +{getAppliedFiltersCount() - getFilterSummary().length} more filters</div>
              )}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex-shrink-0 flex items-center justify-between pt-4 border-t">
          <div className="text-sm text-muted-foreground">
            {getAppliedFiltersCount() > 0 ? (
              <span className="flex items-center space-x-1">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>{getAppliedFiltersCount()} filters applied</span>
              </span>
            ) : (
              'No filters applied'
            )}
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleApply} className="bg-blue-600 hover:bg-blue-700">
              Apply Filters ({getAppliedFiltersCount()})
            </Button>
          </div>
        </div>

        {/* Save Preset Modal */}
        <Dialog open={showSavePreset} onOpenChange={setShowSavePreset}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Save Filter Preset</DialogTitle>
              <DialogDescription>
                Save your current filter settings for quick access later.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="preset-name">Preset Name</Label>
                <Input
                  id="preset-name"
                  value={presetName}
                  onChange={(e) => setPresetName(e.target.value)}
                  placeholder="e.g., High-end Lagos Campaign"
                />
              </div>

              <div className="flex items-center justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowSavePreset(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSavePreset} disabled={!presetName.trim()}>
                  Save Preset
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </DialogContent>
    </Dialog>
  );
}