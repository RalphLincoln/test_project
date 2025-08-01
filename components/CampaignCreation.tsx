import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { toast } from 'sonner@2.0.3';
import { 
  ChevronLeft, 
  ChevronRight,
  Target,
  TrendingUp,
  Calendar,
  Share2,
  Download,
  Globe,
  Monitor,
  CheckCircle2,
  Upload
} from 'lucide-react';

interface CampaignData {
  id?: string;
  name: string;
  description: string;
  goals: string[];
  mediaSpaces: any[];
  creatives: any[];
  status: 'draft' | 'complete' | 'not-running';
  createdAt: Date;
  campaignNo?: string;
  flightDate?: string;
  expiringDate?: string;
  type?: 'static' | 'digital';
}

interface CampaignCreationProps {
  onClose: () => void;
  onCampaignSaved: (campaign: CampaignData) => void;
  editCampaign?: CampaignData | null;
}

const campaignGoals = [
  {
    id: 'brand-awareness',
    title: 'Brand Awareness',
    icon: Target,
    description: 'Increase brand recognition and recall'
  },
  {
    id: 'in-store-sales',
    title: 'In-Store Sales',
    icon: TrendingUp,
    description: 'Drive customers to physical locations'
  },
  {
    id: 'event-attendance',
    title: 'Event Attendance',
    icon: Calendar,
    description: 'Promote events and increase attendance'
  },
  {
    id: 'social-shares',
    title: 'Social Shares',
    icon: Share2,
    description: 'Encourage social media engagement'
  },
  {
    id: 'app-download',
    title: 'App Download',
    icon: Download,
    description: 'Increase mobile app installations'
  },
  {
    id: 'website-traffic',
    title: 'Website Traffic',
    icon: Globe,
    description: 'Drive visitors to your website'
  }
];

export function CampaignCreation({ onClose, onCampaignSaved, editCampaign }: CampaignCreationProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [campaignData, setCampaignData] = useState<CampaignData>({
    name: '',
    description: '',
    goals: [],
    mediaSpaces: [],
    creatives: [],
    status: 'draft',
    createdAt: new Date(),
    ...editCampaign
  });

  useEffect(() => {
    if (editCampaign) {
      setCampaignData(editCampaign);
      // Determine which step to start on based on completion
      if (!editCampaign.name || !editCampaign.description) {
        setCurrentStep(1);
      } else if (editCampaign.goals.length === 0) {
        setCurrentStep(2);
      } else if (editCampaign.mediaSpaces.length === 0) {
        setCurrentStep(3);
      } else if (editCampaign.creatives.length === 0) {
        setCurrentStep(4);
      }
    }
  }, [editCampaign]);

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const isStep1Valid = campaignData.name.trim() !== '' && campaignData.description.trim() !== '';
  const isStep2Valid = campaignData.goals.length > 0;
  const isStep3Valid = campaignData.mediaSpaces.length > 0;
  const isStep4Valid = campaignData.creatives.length > 0;

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      // Save as draft when going back from first step
      if (campaignData.name || campaignData.description) {
        saveDraft();
      }
      onClose();
    }
  };

  const handleContinue = () => {
    const isCurrentStepValid = getCurrentStepValid();
    
    if (!isCurrentStepValid) {
      showValidationError();
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final step - save campaign
      saveCampaign();
    }
  };

  const getCurrentStepValid = () => {
    switch (currentStep) {
      case 1: return isStep1Valid;
      case 2: return isStep2Valid;
      case 3: return isStep3Valid;
      case 4: return isStep4Valid;
      default: return false;
    }
  };

  const showValidationError = () => {
    switch (currentStep) {
      case 1:
        toast.error('Please fill in both campaign name and description');
        break;
      case 2:
        toast.error('Please select at least one campaign goal');
        break;
      case 3:
        toast.error('Please select at least one media space');
        break;
      case 4:
        toast.error('Please choose a creative for your campaign');
        break;
    }
  };

  const saveDraft = () => {
    const draftCampaign = {
      ...campaignData,
      id: campaignData.id || Date.now().toString(),
      status: 'draft' as const,
    };
    onCampaignSaved(draftCampaign);
    toast.success('Campaign saved as draft');
  };

  const saveCampaign = () => {
    const completeCampaign = {
      ...campaignData,
      id: campaignData.id || Date.now().toString(),
      status: 'not-running' as const,
      campaignNo: `80CS1054`,
      flightDate: 'Thursday 8 Mar 23 13:30',
      expiringDate: 'Friday 8 Dec 23 23:59',
      type: 'static' as const,
    };
    
    onCampaignSaved(completeCampaign);
    toast.success('Campaign created successfully!');
    onClose();
  };

  const updateCampaignData = (updates: Partial<CampaignData>) => {
    setCampaignData(prev => ({ ...prev, ...updates }));
  };

  const renderProgressRoadmap = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        {[1, 2, 3, 4].map((step) => (
          <div key={step} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
              step <= currentStep 
                ? 'bg-blue-600 border-blue-600 text-white' 
                : 'border-gray-300 text-gray-400'
            }`}>
              {step < currentStep ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <span className="text-sm">{step}</span>
              )}
            </div>
            {step < 4 && (
              <div className={`h-1 w-16 mx-2 transition-colors ${
                step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-500">
        <span>Campaign Info</span>
        <span>Goals</span>
        <span>Media Selection</span>
        <span>Creative</span>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl mb-2">Campaign Information</h2>
        <p className="text-gray-600 text-sm">Start by giving your campaign a name and description</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-2">Campaign Name *</label>
          <Input
            placeholder="e.g. Tesla Campaign"
            value={campaignData.name}
            onChange={(e) => updateCampaignData({ name: e.target.value })}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">Campaign Description *</label>
          <Textarea
            placeholder="Describe your campaign..."
            value={campaignData.description}
            onChange={(e) => updateCampaignData({ description: e.target.value })}
            rows={4}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl mb-2">Campaign Goals</h2>
        <p className="text-gray-600 text-sm">Select the primary goal for your campaign</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {campaignGoals.map((goal) => {
          const Icon = goal.icon;
          const isSelected = campaignData.goals.includes(goal.id);
          
          return (
            <Card
              key={goal.id}
              className={`p-4 cursor-pointer transition-all border-2 ${
                isSelected 
                  ? 'border-blue-600 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => {
                const newGoals = isSelected
                  ? campaignData.goals.filter(g => g !== goal.id)
                  : [...campaignData.goals, goal.id];
                updateCampaignData({ goals: newGoals });
              }}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${
                  isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-sm">{goal.title}</h3>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{goal.description}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl mb-2">Select Media Space</h2>
        <p className="text-gray-600 text-sm">Choose the media spaces for your campaign</p>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <Monitor className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600 mb-4">No media spaces selected</p>
        <Button
          onClick={() => {
            // Mock adding a media space
            const mockMediaSpace = {
              id: 'media-1',
              name: 'Iyana-Ipaja Signboard 1',
              location: 'Iyana-Ipaja, Lagos, Nigeria',
              image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
              dimensions: '48ft x 14ft',
              type: 'Static',
              impressions: '89K',
              expiration: '8 months subscription'
            };
            updateCampaignData({ mediaSpaces: [mockMediaSpace] });
            toast.success('Media space added successfully');
          }}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Add Media Space
        </Button>
      </div>

      {campaignData.mediaSpaces.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-medium">Selected Media Spaces</h3>
          {campaignData.mediaSpaces.map((media) => (
            <Card key={media.id} className="p-4">
              <div className="flex items-center space-x-4">
                <img 
                  src={media.image} 
                  alt={media.name}
                  className="w-16 h-12 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{media.name}</h4>
                  <p className="text-xs text-gray-500">{media.location}</p>
                  <div className="flex items-center space-x-4 mt-1 text-xs text-gray-600">
                    <span>{media.dimensions}</span>
                    <span>{media.type}</span>
                    <span>{media.impressions} impressions</span>
                  </div>
                </div>
                <Badge variant="secondary">{media.expiration}</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl mb-2">Add Creative</h2>
        <p className="text-gray-600 text-sm">Upload or select a creative for your campaign</p>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600 mb-4">No creative selected</p>
        <Button
          onClick={() => {
            // Mock adding a creative
            const mockCreative = {
              id: 'creative-1',
              name: 'Tesla ad.jpg',
              preview: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop',
              size: '1500w x 500h pixels',
              status: 'approved'
            };
            updateCampaignData({ creatives: [mockCreative] });
            toast.success('Creative added successfully');
          }}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Choose File
        </Button>
      </div>

      {campaignData.creatives.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-medium">Selected Creative</h3>
          {campaignData.creatives.map((creative) => (
            <Card key={creative.id} className="p-4">
              <div className="flex items-center space-x-4">
                <img 
                  src={creative.preview} 
                  alt={creative.name}
                  className="w-16 h-12 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{creative.name}</h4>
                  <p className="text-xs text-gray-500">{creative.size}</p>
                </div>
                <Badge variant="default" className="bg-green-100 text-green-800">
                  {creative.status}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r">
          <div className="p-4 border-b">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">F</span>
              </div>
              <span>Flashboard</span>
            </div>
          </div>
          
          <div className="p-4">
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <span>🚗</span>
              </div>
              <div>
                <h3 className="text-sm">Tesla Promotion</h3>
                <p className="text-xs text-gray-500">Campaign Project</p>
              </div>
            </div>
          </div>

          <div className="px-4 space-y-1">
            {[
              { label: 'Dashboard', active: false },
              { label: 'Location', active: false },
              { label: 'Audience', active: false },
              { label: 'Campaign', active: true },
              { label: 'Orders', active: false },
              { label: 'Creative', active: false },
              { label: 'Reports', active: false },
              { label: 'History', active: false },
            ].map((item) => (
              <div
                key={item.label}
                className={`px-3 py-2 rounded-lg text-sm ${
                  item.active ? 'bg-blue-600 text-white' : 'text-gray-600'
                }`}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="bg-white border-b px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" onClick={handleBack} className="p-2">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <div>
                  <h1 className="text-xl">Create Campaign</h1>
                  <p className="text-sm text-gray-500">
                    Step {currentStep} of {totalSteps}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    saveDraft();
                    onClose();
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    saveDraft();
                    toast.success('Campaign saved as draft');
                  }}
                >
                  Save Campaign
                </Button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="max-w-2xl mx-auto">
              {renderProgressRoadmap()}
              
              <Card className="p-6">
                {renderCurrentStep()}
                
                <div className="flex justify-between mt-8">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={currentStep === 1}
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  
                  <Button
                    onClick={handleContinue}
                    disabled={!getCurrentStepValid()}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {currentStep === totalSteps ? 'Save Campaign' : 'Continue'}
                    {currentStep < totalSteps && <ChevronRight className="w-4 h-4 ml-2" />}
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}