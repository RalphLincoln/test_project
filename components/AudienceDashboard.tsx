import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { 
  ChevronRight, 
  ChevronDown, 
  Plus,
  Building2,
  Users,
  Target
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface AudienceProfile {
  id: string;
  name: string;
  businessType: 'b2c' | 'b2b';
  industry?: string;
  productCategory?: string;
  demographics: {
    gender: string[];
    age: string[];
    maritalStatus: string[];
    socialClass: string[];
    income: string[];
    household: string[];
    commute: string[];
    language: string[];
  };
  interests: string[];
  market: string[];
  createdAt: Date;
}

interface AudienceDashboardProps {
  onAudienceSelect?: (audience: AudienceProfile) => void;
}

export function AudienceDashboard({ onAudienceSelect }: AudienceDashboardProps) {
  const [activeTab, setActiveTab] = useState('create');
  const [selectedAudience, setSelectedAudience] = useState<AudienceProfile | null>(null);
  const [audienceName, setAudienceName] = useState('');
  const [businessType, setBusinessType] = useState<'b2c' | 'b2b'>('b2c');
  const [expandedSections, setExpandedSections] = useState<string[]>(['demographics']);
  
  const [currentAudience, setCurrentAudience] = useState<Partial<AudienceProfile>>({
    businessType: 'b2c',
    demographics: {
      gender: [],
      age: [],
      maritalStatus: [],
      socialClass: [],
      income: [],
      household: [],
      commute: [],
      language: []
    },
    interests: [],
    market: []
  });

  // Mock saved audiences
  const [savedAudiences, setSavedAudiences] = useState<AudienceProfile[]>([
    {
      id: '1',
      name: 'Sprout Social Audience',
      businessType: 'b2b',
      demographics: {
        gender: ['Female', 'Male'],
        age: ['25-34', '35-44'],
        maritalStatus: [],
        socialClass: [],
        income: [],
        household: [],
        commute: [],
        language: []
      },
      interests: [],
      market: [],
      createdAt: new Date()
    },
    {
      id: '2',
      name: 'FOF Small Business',
      businessType: 'b2b',
      demographics: {
        gender: ['Female', 'Male'],
        age: ['25-34', '35-44'],
        maritalStatus: [],
        socialClass: [],
        income: [],
        household: [],
        commute: [],
        language: []
      },
      interests: [],
      market: [],
      createdAt: new Date()
    },
    {
      id: '3',
      name: 'Podcast Listeners',
      businessType: 'b2c',
      demographics: {
        gender: ['Female', 'Male'],
        age: ['18-24', '25-34'],
        maritalStatus: [],
        socialClass: [],
        income: [],
        household: [],
        commute: [],
        language: []
      },
      interests: ['Technology', 'Entertainment'],
      market: [],
      createdAt: new Date()
    },
    {
      id: '4',
      name: 'Newly Wedded',
      businessType: 'b2c',
      demographics: {
        gender: ['Female', 'Male'],
        age: ['25-34'],
        maritalStatus: ['Newly Married'],
        socialClass: [],
        income: [],
        household: [],
        commute: [],
        language: []
      },
      interests: [],
      market: [],
      createdAt: new Date()
    }
  ]);

  const demographicOptions = {
    gender: ['Female', 'Male', 'Non-binary', 'Other'],
    age: ['18-24', '25-34', '35-44', '45-54', '55-64', '65+'],
    maritalStatus: ['Single', 'Married', 'Newly Married', 'Divorced', 'Widowed'],
    socialClass: ['Upper Class', 'Upper Middle Class', 'Middle Class', 'Working Class', 'Lower Class'],
    income: ['Under ₦50,000', '₦50,000-₦100,000', '₦100,000-₦200,000', '₦200,000-₦500,000', '₦500,000+'],
    household: ['Single Person', '2 People', '3-4 People', '5+ People'],
    commute: ['Walking', 'Bicycle', 'Public Transport', 'Car', 'Motorcycle'],
    language: ['English', 'Yoruba', 'Igbo', 'Hausa', 'Other']
  };

  const industryOptions = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'Retail', 'Manufacturing',
    'Real Estate', 'Automotive', 'Food & Beverage', 'Fashion', 'Entertainment'
  ];

  const productCategories = [
    'Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Beauty', 'Books',
    'Automotive', 'Food', 'Health', 'Travel', 'Software', 'Services'
  ];

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleDemographicChange = (category: keyof typeof demographicOptions, value: string, checked: boolean) => {
    setCurrentAudience(prev => ({
      ...prev,
      demographics: {
        ...prev.demographics!,
        [category]: checked 
          ? [...(prev.demographics![category] || []), value]
          : (prev.demographics![category] || []).filter(v => v !== value)
      }
    }));
  };

  const handleSaveAudience = () => {
    if (!audienceName.trim()) {
      toast.error('Please enter an audience name');
      return;
    }

    const newAudience: AudienceProfile = {
      id: Date.now().toString(),
      name: audienceName,
      businessType: currentAudience.businessType || 'b2c',
      demographics: currentAudience.demographics!,
      interests: currentAudience.interests || [],
      market: currentAudience.market || [],
      createdAt: new Date()
    };

    setSavedAudiences(prev => [newAudience, ...prev]);
    toast.success('Audience saved successfully!');
    setAudienceName('');
  };

  const handleAudienceSelection = (audience: AudienceProfile) => {
    setSelectedAudience(audience);
    setActiveTab('selected');
    if (onAudienceSelect) {
      onAudienceSelect(audience);
    }
  };

  const renderDemographicSection = () => (
    <div className="space-y-4">
      <button
        onClick={() => toggleSection('demographics')}
        className="flex items-center justify-between w-full p-3 bg-gray-50 rounded-lg"
      >
        <span className="font-medium">Demography</span>
        {expandedSections.includes('demographics') ? (
          <ChevronDown className="w-4 h-4" />
        ) : (
          <ChevronRight className="w-4 h-4" />
        )}
      </button>

      {expandedSections.includes('demographics') && (
        <div className="space-y-4 pl-4">
          {Object.entries(demographicOptions).map(([category, options]) => (
            <div key={category}>
              <button
                onClick={() => toggleSection(category)}
                className="flex items-center justify-between w-full p-2 text-left"
              >
                <span className="capitalize">{category.replace(/([A-Z])/g, ' $1').toLowerCase()}</span>
                {expandedSections.includes(category) ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>

              {expandedSections.includes(category) && (
                <div className="mt-2 space-y-2">
                  {category === 'gender' && (
                    <div className="flex space-x-4 mb-2">
                      <label className="flex items-center space-x-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                        <Checkbox
                          checked={currentAudience.demographics?.[category]?.includes('Female') || false}
                          onCheckedChange={(checked) => handleDemographicChange(category as keyof typeof demographicOptions, 'Female', checked as boolean)}
                        />
                        <span className="text-sm">Female</span>
                        <Plus className="w-3 h-3" />
                      </label>
                      <label className="flex items-center space-x-2">
                        <Checkbox
                          checked={currentAudience.demographics?.[category]?.includes('Male') || false}
                          onCheckedChange={(checked) => handleDemographicChange(category as keyof typeof demographicOptions, 'Male', checked as boolean)}
                        />
                        <span className="text-sm">Male</span>
                      </label>
                    </div>
                  )}
                  
                  {category !== 'gender' && (
                    <div className="grid grid-cols-2 gap-2">
                      {options.map((option) => (
                        <label key={option} className="flex items-center space-x-2">
                          <Checkbox
                            checked={currentAudience.demographics?.[category]?.includes(option) || false}
                            onCheckedChange={(checked) => handleDemographicChange(category as keyof typeof demographicOptions, option, checked as boolean)}
                          />
                          <span className="text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl mb-2">Audience</h1>
      </div>

      <Card className="p-6">
        <div className="mb-6">
          <h2 className="text-xl mb-2">Audience Profile</h2>
          <p className="text-gray-600 text-sm">
            Choose your target audience and discover boards in locations where target audience can be found
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="create">Create New Audience</TabsTrigger>
            <TabsTrigger value="saved">Saved Audience</TabsTrigger>
            <TabsTrigger value="selected">Selected Audience</TabsTrigger>
          </TabsList>

          <TabsContent value="create" className="space-y-6 mt-6">
            <div>
              <p className="text-sm mb-4">Select the best which describes you.</p>
              
              {/* Business Type Selection */}
              <div className="flex space-x-4 mb-6">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <Checkbox
                    checked={currentAudience.businessType === 'b2c'}
                    onCheckedChange={() => setCurrentAudience(prev => ({ ...prev, businessType: 'b2c' }))}
                  />
                  <Building2 className="w-4 h-4" />
                  <span>Business to Consumer</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <Checkbox
                    checked={currentAudience.businessType === 'b2b'}
                    onCheckedChange={() => setCurrentAudience(prev => ({ ...prev, businessType: 'b2b' }))}
                  />
                  <Building2 className="w-4 h-4" />
                  <span>Business to Business</span>
                </label>
              </div>

              {/* Industry Dropdown */}
              <button
                onClick={() => toggleSection('industry')}
                className="flex items-center justify-between w-full p-3 border rounded-lg mb-4"
              >
                <span>Industry</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Product/Service Category */}
              <button
                onClick={() => toggleSection('product')}
                className="flex items-center justify-between w-full p-3 border rounded-lg mb-6"
              >
                <span>Product / Service Category</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Demographics Section */}
              {renderDemographicSection()}

              {/* Interests Section */}
              <button
                onClick={() => toggleSection('interests')}
                className="flex items-center justify-between w-full p-3 border rounded-lg mt-4"
              >
                <span>Interests</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Market Section */}
              <button
                onClick={() => toggleSection('market')}
                className="flex items-center justify-between w-full p-3 border rounded-lg mt-4"
              >
                <span>Market</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Save Audience */}
              <div className="mt-6">
                <Input
                  placeholder="Save selected audience for your next campaign"
                  value={audienceName}
                  onChange={(e) => setAudienceName(e.target.value)}
                  className="mb-4"
                />
                <Button onClick={handleSaveAudience} className="w-full mb-4">
                  Save
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="saved" className="space-y-4 mt-6">
            <div className="space-y-3">
              {savedAudiences.map((audience) => (
                <button
                  key={audience.id}
                  onClick={() => handleAudienceSelection(audience)}
                  className={`w-full p-4 text-left border rounded-lg transition-colors ${
                    selectedAudience?.id === audience.id 
                      ? 'bg-blue-50 border-blue-200' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{audience.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {audience.businessType.toUpperCase()}
                        </Badge>
                        {audience.demographics.gender.length > 0 && (
                          <span className="text-xs text-gray-500">
                            {audience.demographics.gender.join(', ')}
                          </span>
                        )}
                      </div>
                    </div>
                    {selectedAudience?.id === audience.id && (
                      <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="selected" className="mt-6">
            {selectedAudience ? (
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-medium mb-2">{selectedAudience.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">{selectedAudience.businessType.toUpperCase()}</Badge>
                    {selectedAudience.demographics.gender.map(gender => (
                      <Badge key={gender} variant="outline">{gender}</Badge>
                    ))}
                    {selectedAudience.demographics.age.map(age => (
                      <Badge key={age} variant="outline">{age}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>No audience selected</p>
                <p className="text-sm">Select an audience from saved audiences or create a new one</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Show Available Boards Button */}
        <div className="mt-8">
          <Button 
            className="w-full bg-blue-600 hover:bg-blue-700"
            onClick={() => {
              if (selectedAudience) {
                toast.success(`Showing boards for ${selectedAudience.name}`);
              } else {
                toast.error('Please select an audience first');
              }
            }}
          >
            Show available boards
          </Button>
        </div>
      </Card>
    </div>
  );
}