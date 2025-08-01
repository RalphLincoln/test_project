import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useSharedData, Campaign } from '../hooks/useSharedData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { 
  Filter, 
  Search, 
  MoreVertical, 
  Eye, 
  Play, 
  Pause, 
  CheckCircle,
  Calendar, 
  User, 
  MapPin, 
  FileText, 
  Printer, 
  Wrench,
  Clock,
  Target,
  DollarSign,
  Activity,
  Image as ImageIcon,
  Monitor,
  AlertCircle,
  CheckSquare,
  XCircle,
  Settings,
  FileCheck,
  Truck
} from 'lucide-react';

interface MediaOwnerCampaignsProps {
  currentUser?: {
    id: string;
    name: string;
    email: string;
    company: string;
    role: string;
  };
}

interface ProductionModalProps {
  campaign: Campaign;
  isOpen: boolean;
  onClose: () => void;
  onUpdateProduction: (campaignId: string, updates: Partial<Campaign['production']>) => void;
}

function ProductionModal({ campaign, isOpen, onClose, onUpdateProduction }: ProductionModalProps) {
  const [notes, setNotes] = useState(campaign.production.notes || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStartPrinting = async () => {
    setIsSubmitting(true);
    try {
      onUpdateProduction(campaign.id, {
        printingStatus: 'in-progress',
        startedAt: new Date().toISOString(),
        notes: notes || 'Printing process started'
      });
      toast.success('Printing started successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to start printing');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompletePrinting = async () => {
    setIsSubmitting(true);
    try {
      onUpdateProduction(campaign.id, {
        printingStatus: 'completed',
        notes: notes || 'Printing completed successfully'
      });
      toast.success('Printing completed successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to complete printing');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartInstallation = async () => {
    setIsSubmitting(true);
    try {
      onUpdateProduction(campaign.id, {
        installationStatus: 'in-progress',
        notes: notes || 'Installation process started'
      });
      toast.success('Installation started successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to start installation');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteInstallation = async () => {
    setIsSubmitting(true);
    try {
      onUpdateProduction(campaign.id, {
        installationStatus: 'completed',
        completedAt: new Date().toISOString(),
        notes: notes || 'Installation completed successfully - Campaign is now live!'
      });
      toast.success('Installation completed! Campaign is now live.');
      onClose();
    } catch (error) {
      toast.error('Failed to complete installation');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getActionButton = () => {
    const { production } = campaign;

    if (production.printingRequired && production.printingStatus === 'not-started') {
      return (
        <Button onClick={handleStartPrinting} disabled={isSubmitting} className="bg-orange-600 hover:bg-orange-700">
          <Printer className="w-4 h-4 mr-2" />
          Start Printing
        </Button>
      );
    }

    if (production.printingRequired && production.printingStatus === 'in-progress') {
      return (
        <Button onClick={handleCompletePrinting} disabled={isSubmitting} className="bg-green-600 hover:bg-green-700">
          <CheckCircle className="w-4 h-4 mr-2" />
          Complete Printing
        </Button>
      );
    }

    if (production.installationRequired && production.installationStatus === 'not-started') {
      return (
        <Button onClick={handleStartInstallation} disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700">
          <Wrench className="w-4 h-4 mr-2" />
          Start {campaign.mediaSpace.type.includes('Digital') ? 'Initialization' : 'Installation'}
        </Button>
      );
    }

    if (production.installationRequired && production.installationStatus === 'in-progress') {
      return (
        <Button onClick={handleCompleteInstallation} disabled={isSubmitting} className="bg-green-600 hover:bg-green-700">
          <CheckCircle className="w-4 h-4 mr-2" />
          Complete {campaign.mediaSpace.type.includes('Digital') ? 'Setup' : 'Installation'}
        </Button>
      );
    }

    return null;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Production Management - {campaign.name}</span>
          </DialogTitle>
          <DialogDescription>
            Manage printing, installation, and setup processes for this campaign
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Campaign Summary */}
          <div className="bg-muted p-4 rounded-lg">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <Label className="text-muted-foreground">Media Space</Label>
                <p className="font-medium">{campaign.mediaSpace.title}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Type</Label>
                <p className="font-medium">{campaign.mediaSpace.type}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Campaign Period</Label>
                <p className="font-medium">
                  {new Date(campaign.schedule.startDate).toLocaleDateString()} - 
                  {new Date(campaign.schedule.endDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <Label className="text-muted-foreground">Client</Label>
                <p className="font-medium">{campaign.buyer.company}</p>
              </div>
            </div>
          </div>

          {/* Creative Preview */}
          <div className="space-y-3">
            <Label>Creative Asset</Label>
            <div className="flex items-start space-x-4 p-4 bg-muted rounded-lg">
              <ImageWithFallback
                src={campaign.creative.url}
                alt={campaign.creative.name}
                className="w-24 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <h4 className="font-medium">{campaign.creative.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {campaign.creative.specifications.format} • 
                  {campaign.creative.specifications.width}×{campaign.creative.specifications.height}px • 
                  {campaign.creative.specifications.size}MB
                </p>
                <div className="flex items-center mt-2">
                  <Badge className="bg-green-100 text-green-800 text-xs">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    APCON Approved
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Production Status */}
          <div className="space-y-4">
            <Label>Production Status</Label>
            
            {campaign.production.printingRequired && (
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <Printer className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="font-medium">Printing</p>
                    <p className="text-sm text-muted-foreground">
                      Operator: {campaign.production.printingOperator || 'Not assigned'}
                    </p>
                  </div>
                </div>
                <Badge 
                  className={
                    campaign.production.printingStatus === 'completed' 
                      ? 'bg-green-100 text-green-800' 
                      : campaign.production.printingStatus === 'in-progress'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-gray-100 text-gray-800'
                  }
                >
                  {campaign.production.printingStatus === 'not-started' && 'Not Started'}
                  {campaign.production.printingStatus === 'in-progress' && 'In Progress'}
                  {campaign.production.printingStatus === 'completed' && 'Completed'}
                </Badge>
              </div>
            )}

            {campaign.production.installationRequired && (
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <Wrench className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">
                      {campaign.mediaSpace.type.includes('Digital') ? 'Setup & Initialization' : 'Installation'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Operator: {campaign.production.installationOperator || 'Not assigned'}
                    </p>
                  </div>
                </div>
                <Badge 
                  className={
                    campaign.production.installationStatus === 'completed' 
                      ? 'bg-green-100 text-green-800' 
                      : campaign.production.installationStatus === 'in-progress'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                  }
                >
                  {campaign.production.installationStatus === 'not-started' && 'Not Started'}
                  {campaign.production.installationStatus === 'in-progress' && 'In Progress'}
                  {campaign.production.installationStatus === 'completed' && 'Completed'}
                </Badge>
              </div>
            )}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Production Notes</Label>
            <Textarea
              id="notes"
              placeholder="Add notes about the production process..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            {getActionButton()}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function MediaOwnerCampaigns({ currentUser }: MediaOwnerCampaignsProps) {
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'completed' | 'production'>('all');
  const [sortBy, setSortBy] = useState('newest');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [showProductionModal, setShowProductionModal] = useState(false);

  const { getCampaignsByMediaOwner, updateCampaignProduction } = useSharedData();

  // Default current user if not provided
  const user = currentUser || {
    id: 'OWNER-001',
    name: 'Adebayo Ogundimu',
    email: 'adebayo@lagosmedia.ng',
    company: 'Lagos Media Networks',
    role: 'media-owner'
  };

  const campaigns = getCampaignsByMediaOwner(user.id);

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.buyer.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.mediaSpace.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesStatus = true;
    if (selectedStatus === 'active') {
      matchesStatus = ['approved', 'active'].includes(campaign.status);
    } else if (selectedStatus === 'production') {
      matchesStatus = ['printing', 'printed', 'installing', 'installed'].includes(campaign.status);
    } else if (selectedStatus === 'completed') {
      matchesStatus = ['completed', 'active'].includes(campaign.status);
    }
    
    return matchesSearch && matchesStatus;
  });

  const sortedCampaigns = [...filteredCampaigns].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'date':
        return new Date(b.schedule.startDate).getTime() - new Date(a.schedule.startDate).getTime();
      case 'status':
        return a.status.localeCompare(b.status);
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case 'newest':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const getStatusBadge = (status: Campaign['status']) => {
    const statusConfig = {
      'created': { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Created' },
      'approved': { bg: 'bg-green-100', text: 'text-green-800', label: 'Approved' },
      'printing': { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Printing' },
      'printed': { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Printed' },
      'installing': { bg: 'bg-purple-100', text: 'text-purple-800', label: 'Installing' },
      'installed': { bg: 'bg-green-100', text: 'text-green-800', label: 'Installed' },
      'active': { bg: 'bg-green-100', text: 'text-green-800', label: 'Live' },
      'completed': { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Completed' },
      'paused': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Paused' },
      'cancelled': { bg: 'bg-red-100', text: 'text-red-800', label: 'Cancelled' }
    };

    const config = statusConfig[status] || statusConfig['created'];
    
    return (
      <Badge className={`${config.bg} ${config.text} hover:${config.bg}`}>
        {config.label}
      </Badge>
    );
  };

  const getActionButton = (campaign: Campaign) => {
    const { production } = campaign;

    if (production.printingRequired && production.printingStatus === 'not-started') {
      return (
        <Button 
          size="sm" 
          onClick={(e) => {
            e.stopPropagation();
            setSelectedCampaign(campaign);
            setShowProductionModal(true);
          }}
          className="bg-orange-600 hover:bg-orange-700"
        >
          <Printer className="w-4 h-4 mr-1" />
          Start Printing
        </Button>
      );
    }

    if (production.printingRequired && production.printingStatus === 'in-progress') {
      return (
        <Button 
          size="sm" 
          onClick={(e) => {
            e.stopPropagation();
            setSelectedCampaign(campaign);
            setShowProductionModal(true);
          }}
          className="bg-green-600 hover:bg-green-700"
        >
          <CheckCircle className="w-4 h-4 mr-1" />
          Complete Printing
        </Button>
      );
    }

    if (production.installationRequired && production.installationStatus === 'not-started') {
      return (
        <Button 
          size="sm" 
          onClick={(e) => {
            e.stopPropagation();
            setSelectedCampaign(campaign);
            setShowProductionModal(true);
          }}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Wrench className="w-4 h-4 mr-1" />
          Start {campaign.mediaSpace.type.includes('Digital') ? 'Setup' : 'Installation'}
        </Button>
      );
    }

    if (production.installationRequired && production.installationStatus === 'in-progress') {
      return (
        <Button 
          size="sm" 
          onClick={(e) => {
            e.stopPropagation();
            setSelectedCampaign(campaign);
            setShowProductionModal(true);
          }}
          className="bg-green-600 hover:bg-green-700"
        >
          <CheckCircle className="w-4 h-4 mr-1" />
          Complete Setup
        </Button>
      );
    }

    return (
      <Button 
        size="sm" 
        variant="outline"
        onClick={(e) => {
          e.stopPropagation();
          setSelectedCampaign(campaign);
          setShowProductionModal(true);
        }}
      >
        <Eye className="w-4 h-4 mr-1" />
        View Details
      </Button>
    );
  };

  const handleUpdateProduction = (campaignId: string, updates: Partial<Campaign['production']>) => {
    updateCampaignProduction(campaignId, updates);
  };

  const getTotalCampaigns = () => campaigns.length;
  const getActiveCampaigns = () => campaigns.filter(c => ['approved', 'printing', 'printed', 'installing', 'installed', 'active'].includes(c.status)).length;
  const getCompletedCampaigns = () => campaigns.filter(c => c.status === 'completed').length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Campaign Management</h1>
          <p className="text-muted-foreground">
            {getTotalCampaigns()} total campaigns • {getActiveCampaigns()} active • {getCompletedCampaigns()} completed
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{getTotalCampaigns()}</div>
            <p className="text-xs text-muted-foreground">All time campaigns</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{getActiveCampaigns()}</div>
            <p className="text-xs text-muted-foreground">Currently running</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Production</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {campaigns.filter(c => ['printing', 'printed', 'installing'].includes(c.status)).length}
            </div>
            <p className="text-xs text-muted-foreground">Printing & installation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              ₦{campaigns.reduce((sum, c) => sum + c.budget, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">From active campaigns</p>
          </CardContent>
        </Card>
      </div>

      {/* Status Tabs */}
      <Tabs value={selectedStatus} onValueChange={(value) => setSelectedStatus(value as any)}>
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All Campaigns</TabsTrigger>
            <TabsTrigger value="production">In Production</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <div className="flex items-center space-x-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>

            {/* Filter Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-blue-600 text-white hover:bg-blue-700">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>By Media Type</DropdownMenuItem>
                <DropdownMenuItem>By Client</DropdownMenuItem>
                <DropdownMenuItem>By Status</DropdownMenuItem>
                <DropdownMenuItem>By Date Range</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Sort Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-blue-600 text-white hover:bg-blue-700">
                  Sort
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSortBy('name')}>Name</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('date')}>Date</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('status')}>Status</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('oldest')}>Oldest</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('newest')}>Newest</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <TabsContent value={selectedStatus} className="mt-6">
          {/* Campaigns Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-muted/50">
                    <tr className="text-left">
                      <th className="p-4 text-sm font-medium text-muted-foreground">Campaign</th>
                      <th className="p-4 text-sm font-medium text-muted-foreground">Client</th>
                      <th className="p-4 text-sm font-medium text-muted-foreground">Media Space</th>
                      <th className="p-4 text-sm font-medium text-muted-foreground">Schedule</th>
                      <th className="p-4 text-sm font-medium text-muted-foreground">Status</th>
                      <th className="p-4 text-sm font-medium text-muted-foreground">Production</th>
                      <th className="p-4 text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedCampaigns.map((campaign, index) => (
                      <tr 
                        key={campaign.id} 
                        className="border-b hover:bg-muted/25 cursor-pointer"
                        onClick={() => {
                          setSelectedCampaign(campaign);
                          setShowProductionModal(true);
                        }}
                      >
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <ImageWithFallback
                              src={campaign.creative.url}
                              alt={campaign.name}
                              className="w-12 h-8 object-cover rounded"
                            />
                            <div>
                              <p className="font-medium text-sm">{campaign.name}</p>
                              <p className="text-xs text-muted-foreground">
                                ID: {campaign.id}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="text-sm font-medium">{campaign.buyer.company}</p>
                            <p className="text-xs text-muted-foreground">{campaign.buyer.name}</p>
                          </div>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="text-sm font-medium">{campaign.mediaSpace.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {campaign.mediaSpace.type}
                            </p>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="text-xs">
                            <p className="font-medium">
                              {new Date(campaign.schedule.startDate).toLocaleDateString()}
                            </p>
                            <p className="text-muted-foreground">
                              to {new Date(campaign.schedule.endDate).toLocaleDateString()}
                            </p>
                          </div>
                        </td>
                        <td className="p-4">
                          {getStatusBadge(campaign.status)}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            {campaign.production.printingRequired && (
                              <div className="flex items-center space-x-1">
                                <Printer className="w-3 h-3" />
                                <span className={`text-xs ${
                                  campaign.production.printingStatus === 'completed' ? 'text-green-600' :
                                  campaign.production.printingStatus === 'in-progress' ? 'text-orange-600' :
                                  'text-gray-400'
                                }`}>
                                  {campaign.production.printingStatus === 'completed' ? '✓' :
                                   campaign.production.printingStatus === 'in-progress' ? '●' : '○'}
                                </span>
                              </div>
                            )}
                            {campaign.production.installationRequired && (
                              <div className="flex items-center space-x-1">
                                <Wrench className="w-3 h-3" />
                                <span className={`text-xs ${
                                  campaign.production.installationStatus === 'completed' ? 'text-green-600' :
                                  campaign.production.installationStatus === 'in-progress' ? 'text-blue-600' :
                                  'text-gray-400'
                                }`}>
                                  {campaign.production.installationStatus === 'completed' ? '✓' :
                                   campaign.production.installationStatus === 'in-progress' ? '●' : '○'}
                                </span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            {getActionButton(campaign)}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedCampaign(campaign);
                                  setShowProductionModal(true);
                                }}>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <FileText className="w-4 h-4 mr-2" />
                                  Download Creative
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <FileCheck className="w-4 h-4 mr-2" />
                                  View Certificate
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Calendar className="w-4 h-4 mr-2" />
                                  Schedule Update
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {sortedCampaigns.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">No campaigns found</h3>
                  <p className="text-muted-foreground mb-4">
                    {searchTerm || selectedStatus !== 'all' 
                      ? 'Try adjusting your search or filters'
                      : 'Campaigns from media buyers will appear here when they book your media spaces'
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Production Modal */}
      {selectedCampaign && (
        <ProductionModal
          campaign={selectedCampaign}
          isOpen={showProductionModal}
          onClose={() => {
            setShowProductionModal(false);
            setSelectedCampaign(null);
          }}
          onUpdateProduction={handleUpdateProduction}
        />
      )}
    </div>
  );
}