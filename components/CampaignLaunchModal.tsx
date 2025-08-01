import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useSharedData, MediaSpace } from '../hooks/useSharedData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { 
  Calendar as CalendarIcon,
  Clock,
  User,
  MapPin,
  Target,
  FileCheck,
  CheckCircle,
  AlertTriangle,
  Zap,
  Monitor,
  Printer,
  Settings
} from 'lucide-react';
import { format } from 'date-fns';

interface CampaignLaunchModalProps {
  isOpen: boolean;
  onClose: () => void;
  mediaSpace: MediaSpace;
  currentUser: {
    id: string;
    name: string;
    email: string;
    company: string;
    role: string;
  };
}

interface Creative {
  id: string;
  name: string;
  type: 'image' | 'video' | 'animation';
  url: string;
  specifications: {
    width: number;
    height: number;
    format: string;
    size: number;
  };
  vettingStatus: 'approved' | 'pending' | 'rejected';
  vettingDetails?: {
    approvedBy: string;
    approvedDate: string;
    certificate: string;
    expiryDate: string;
  };
}

// Mock vetted creatives for demonstration
const mockVettedCreatives: Creative[] = [
  {
    id: 'CRT-001',
    name: 'Tesla Model Y Hero Visual',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&h=600&fit=crop',
    specifications: {
      width: 1920,
      height: 1080,
      format: 'JPEG',
      size: 2.5
    },
    vettingStatus: 'approved',
    vettingDetails: {
      approvedBy: 'APCON Nigeria',
      approvedDate: '2024-07-25T10:00:00Z',
      certificate: 'APCON-2024-001',
      expiryDate: '2024-12-31T23:59:59Z'
    }
  },
  {
    id: 'CRT-002',
    name: 'Nike Air Max Print Campaign',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&h=600&fit=crop',
    specifications: {
      width: 2880,
      height: 840,
      format: 'TIFF',
      size: 15.2
    },
    vettingStatus: 'approved',
    vettingDetails: {
      approvedBy: 'APCON Nigeria',
      approvedDate: '2024-07-24T14:00:00Z',
      certificate: 'APCON-2024-002',
      expiryDate: '2024-12-31T23:59:59Z'
    }
  },
  {
    id: 'CRT-003',
    name: 'Coca Cola Summer Campaign',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=1200&h=600&fit=crop',
    specifications: {
      width: 1920,
      height: 1080,
      format: 'PNG',
      size: 4.8
    },
    vettingStatus: 'approved',
    vettingDetails: {
      approvedBy: 'APCON Nigeria',
      approvedDate: '2024-07-23T11:00:00Z',
      certificate: 'APCON-2024-003',
      expiryDate: '2024-12-31T23:59:59Z'
    }
  }
];

export function CampaignLaunchModal({ isOpen, onClose, mediaSpace, currentUser }: CampaignLaunchModalProps) {
  const [campaignName, setCampaignName] = useState('');
  const [campaignDescription, setCampaignDescription] = useState('');
  const [selectedCreative, setSelectedCreative] = useState<Creative | null>(null);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [flightHours, setFlightHours] = useState('06:00 - 22:00');
  const [rotationDuration, setRotationDuration] = useState('15');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [tags, setTags] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { createCampaign, createOrder } = useSharedData();

  const handleLaunchCampaign = async () => {
    if (!selectedCreative || !startDate || !endDate || !campaignName) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Calculate campaign duration and cost
      const durationDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
      const campaignBudget = mediaSpace.price.monthly * Math.ceil(durationDays / 30);

      // First create an order
      const orderId = createOrder({
        mediaSpaceId: mediaSpace.id,
        mediaSpace: mediaSpace,
        buyer: {
          id: currentUser.id,
          name: currentUser.name,
          company: currentUser.company,
          email: currentUser.email
        },
        campaign: {
          name: campaignName,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          budget: campaignBudget
        },
        pricing: {
          duration: durationDays,
          rate: 'monthly',
          subtotal: campaignBudget,
          tax: campaignBudget * 0.075, // 7.5% VAT
          total: campaignBudget * 1.075
        },
        status: 'confirmed',
        paymentStatus: 'paid'
      });

      // Determine production requirements
      const isDigital = mediaSpace.type.includes('Digital');
      const printingRequired = !isDigital;
      const installationRequired = true;

      // Get personnel assignments
      const personnelAssignments = {
        printingOperator: printingRequired ? 'Michael Okafor' : '',
        printingSupervisor: printingRequired ? 'Fatima Hassan' : '',
        installationOperator: 'James Ayodeji',
        installationSupervisor: 'Sarah Ibrahim'
      };

      // Then create the campaign
      const campaignId = createCampaign({
        name: campaignName,
        description: campaignDescription || `${campaignName} running on ${mediaSpace.title}`,
        orderId: orderId,
        mediaSpaceId: mediaSpace.id,
        mediaSpace: mediaSpace,
        buyer: {
          id: currentUser.id,
          name: currentUser.name,
          company: currentUser.company,
          email: currentUser.email
        },
        creative: selectedCreative,
        schedule: {
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          flightHours: flightHours,
          rotationSettings: {
            duration: parseInt(rotationDuration),
            sequence: 1
          }
        },
        production: {
          printingRequired: printingRequired,
          installationRequired: installationRequired,
          printingStatus: 'not-started',
          installationStatus: 'not-started',
          ...personnelAssignments
        },
        status: isDigital ? 'approved' : 'approved', // Will transition to 'printing' when production starts
        budget: campaignBudget,
        spent: 0,
        performance: {
          impressions: 0,
          reach: 0,
          frequency: 0
        },
        tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0),
        priority: priority
      });

      toast.success('Campaign launched successfully!', {
        description: `${campaignName} has been created and sent to ${mediaSpace.owner.company} for production.`
      });

      onClose();
      
      // Reset form
      setCampaignName('');
      setCampaignDescription('');
      setSelectedCreative(null);
      setStartDate(undefined);
      setEndDate(undefined);
      setFlightHours('06:00 - 22:00');
      setRotationDuration('15');
      setPriority('medium');
      setTags('');

    } catch (error) {
      console.error('Error launching campaign:', error);
      toast.error('Failed to launch campaign', {
        description: 'Please try again or contact support.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateBudget = () => {
    if (!startDate || !endDate) return 0;
    const durationDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    return mediaSpace.price.monthly * Math.ceil(durationDays / 30);
  };

  const isDigitalMediaSpace = mediaSpace.type.includes('Digital');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5" />
            <span>Launch Campaign</span>
          </DialogTitle>
          <DialogDescription>
            Create and launch a new campaign using your approved creative assets
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Media Space Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Media Space Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Location</Label>
                  <p className="font-medium">{mediaSpace.title}</p>
                  <p className="text-muted-foreground text-xs">
                    <MapPin className="w-3 h-3 inline mr-1" />
                    {mediaSpace.location.address}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Type & Dimensions</Label>
                  <p className="font-medium">{mediaSpace.type}</p>
                  <p className="text-muted-foreground text-xs">
                    {mediaSpace.dimensions.width} × {mediaSpace.dimensions.height} {mediaSpace.dimensions.unit}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Owner</Label>
                  <p className="font-medium">{mediaSpace.owner.company}</p>
                  <p className="text-muted-foreground text-xs">{mediaSpace.owner.name}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Monthly Rate</Label>
                  <p className="font-medium">₦{mediaSpace.price.monthly.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Campaign Basic Information */}
          <div className="space-y-4">
            <h3 className="font-medium">Campaign Information</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="campaignName">Campaign Name *</Label>
                <Input
                  id="campaignName"
                  placeholder="e.g. Summer Product Launch 2024"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                />
              </div>
              <div>
                <Label>Priority Level</Label>
                <Select value={priority} onValueChange={(value: any) => setPriority(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="campaignDescription">Campaign Description</Label>
              <Textarea
                id="campaignDescription"
                placeholder="Describe your campaign objectives and key messaging..."
                value={campaignDescription}
                onChange={(e) => setCampaignDescription(e.target.value)}
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="tags">Campaign Tags (comma separated)</Label>
              <Input
                id="tags"
                placeholder="e.g. automotive, premium, launch"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>
          </div>

          {/* Creative Selection */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Select Approved Creative</h3>
              <Badge className="bg-green-100 text-green-800">
                <FileCheck className="w-3 h-3 mr-1" />
                APCON Approved Only
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mockVettedCreatives.map((creative) => (
                <Card 
                  key={creative.id} 
                  className={`cursor-pointer transition-all ${
                    selectedCreative?.id === creative.id 
                      ? 'ring-2 ring-blue-500 bg-blue-50' 
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setSelectedCreative(creative)}
                >
                  <CardContent className="p-4">
                    <ImageWithFallback
                      src={creative.url}
                      alt={creative.name}
                      className="w-full h-24 object-cover rounded mb-3"
                    />
                    <h4 className="font-medium text-sm mb-2">{creative.name}</h4>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>{creative.specifications.format} • {creative.specifications.size}MB</p>
                      <p>{creative.specifications.width} × {creative.specifications.height}px</p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <Badge className="bg-green-100 text-green-800 text-xs">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Approved
                      </Badge>
                      {selectedCreative?.id === creative.id && (
                        <CheckCircle className="w-4 h-4 text-blue-500" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {!selectedCreative && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800">Creative Selection Required</p>
                  <p className="text-xs text-yellow-600">
                    Please select an APCON-approved creative asset to proceed with campaign launch.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Schedule Configuration */}
          <div className="space-y-4">
            <h3 className="font-medium">Campaign Schedule</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Start Date *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${
                        !startDate && "text-muted-foreground"
                      }`}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={setStartDate}
                      disabled={(date) => date < new Date()}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div>
                <Label>End Date *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${
                        !endDate && "text-muted-foreground"
                      }`}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {endDate ? format(endDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={endDate}
                      onSelect={setEndDate}
                      disabled={(date) => date < new Date() || (startDate && date <= startDate)}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {isDigitalMediaSpace && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="flightHours">Flight Hours</Label>
                  <Select value={flightHours} onValueChange={setFlightHours}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24/7">24/7 (All Day)</SelectItem>
                      <SelectItem value="06:00 - 22:00">6 AM - 10 PM</SelectItem>
                      <SelectItem value="07:00 - 19:00">7 AM - 7 PM</SelectItem>
                      <SelectItem value="09:00 - 17:00">9 AM - 5 PM</SelectItem>
                      <SelectItem value="18:00 - 23:00">6 PM - 11 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="rotationDuration">Rotation Duration (seconds)</Label>
                  <Select value={rotationDuration} onValueChange={setRotationDuration}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10 seconds</SelectItem>
                      <SelectItem value="15">15 seconds</SelectItem>
                      <SelectItem value="20">20 seconds</SelectItem>
                      <SelectItem value="30">30 seconds</SelectItem>
                      <SelectItem value="60">60 seconds</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>

          {/* Production Requirements */}
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-sm flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Production Requirements</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-3">
                  {isDigitalMediaSpace ? (
                    <Monitor className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Printer className="w-5 h-5 text-orange-600" />
                  )}
                  <div>
                    <p className="font-medium">
                      {isDigitalMediaSpace ? 'Digital Setup Required' : 'Printing Required'}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {isDigitalMediaSpace 
                        ? 'Content upload and display configuration'
                        : 'High-quality printing and preparation'
                      }
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Settings className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">
                      {isDigitalMediaSpace ? 'System Initialization' : 'Installation Required'}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {isDigitalMediaSpace 
                        ? 'Display setup and content scheduling'
                        : 'Professional installation and mounting'
                      }
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="text-xs text-blue-800 bg-blue-100 p-2 rounded">
                <strong>Note:</strong> Your campaign will be sent to {mediaSpace.owner.company} for production. 
                They will handle all {isDigitalMediaSpace ? 'setup and initialization' : 'printing and installation'} 
                processes before your campaign goes live.
              </div>
            </CardContent>
          </Card>

          {/* Budget Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Campaign Budget</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Duration</Label>
                  <p className="font-medium">
                    {startDate && endDate 
                      ? `${Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))} days`
                      : 'Select dates'
                    }
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Media Cost</Label>
                  <p className="font-medium">₦{calculateBudget().toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Total Budget</Label>
                  <p className="font-medium text-lg">₦{(calculateBudget() * 1.075).toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Including 7.5% VAT</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleLaunchCampaign}
              disabled={isSubmitting || !selectedCreative || !startDate || !endDate || !campaignName}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isSubmitting ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Launching...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Launch Campaign
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}