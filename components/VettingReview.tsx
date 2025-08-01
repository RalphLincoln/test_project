import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockVettingItems } from '../data/vettingData';
import { VettingItem, APCON_MEDIA_TYPES, APCON_CATEGORIES } from '../types/vetting';
import {
  CheckCircle,
  XCircle,
  Eye,
  Download,
  FileText,
  Calendar,
  Clock,
  AlertTriangle,
  Shield,
  Play,
  Volume2,
  Flag,
  Award,
  Users,
  Building2,
  Search,
  Filter,
  X,
  RotateCcw,
  User,
  Star,
  Globe,
  Phone,
  Mail,
  MapPin,
  QrCode,
  Share,
  Printer
} from 'lucide-react';

// Predefined rejection reasons organized by category
const REJECTION_REASONS = {
  'Legal & Regulatory': [
    'Misleading or false claims about product benefits',
    'Non-compliance with NAFDAC regulations for food/drug products',
    'Violation of intellectual property rights',
    'Missing mandatory regulatory approvals',
    'Inappropriate claims for medical products',
    'Violation of tobacco advertising restrictions'
  ],
  'Cultural & Social': [
    'Cultural insensitivity or inappropriate content',
    'Offensive language or imagery',
    'Inappropriate depiction of Nigerian culture',
    'Content that may cause social unrest',
    'Discriminatory content based on gender, religion, or ethnicity',
    'Inappropriate use of religious or cultural symbols'
  ],
  'Content Standards': [
    'Inappropriate content for target audience',
    'Excessive violence or disturbing imagery',
    'Sexually explicit or suggestive content',
    'Promotion of harmful behavior',
    'Poor production quality affecting message clarity',
    'Content that may negatively influence children'
  ],
  'Technical & Compliance': [
    'Inadequate documentation provided',
    'Non-compliance with technical specifications',
    'Missing APCON practitioner certification',
    'Incomplete submission materials',
    'Failure to meet priority processing requirements',
    'Non-payment of required vetting fees'
  ],
  'Competitive & Fair Practice': [
    'Unfair competitive practices',
    'Comparative advertising without substantiation',
    'Violation of fair competition principles',
    'Misleading price comparisons',
    'Unsubstantiated superiority claims',
    'Disparaging competitor products without basis'
  ],
  'Other': [
    'Does not meet APCON advertising standards',
    'Requires significant modifications before approval',
    'Inappropriate for intended media type',
    'Custom reason (specify below)'
  ]
};

export function VettingReview() {
  const [selectedItem, setSelectedItem] = useState<VettingItem | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [decision, setDecision] = useState<'approve' | 'reject' | ''>('');
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedReviewedItem, setSelectedReviewedItem] = useState<VettingItem | null>(null);
  const [activeTab, setActiveTab] = useState('pending');
  
  // Rejection modal states
  const [selectedRejectionReason, setSelectedRejectionReason] = useState('');
  const [customRejectionReason, setCustomRejectionReason] = useState('');
  const [rejectionCategory, setRejectionCategory] = useState('');
  const [additionalRejectionNotes, setAdditionalRejectionNotes] = useState('');
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [mediaFilter, setMediaFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all'); // For reviewed tab

  const handleReview = (item: VettingItem) => {
    setSelectedItem(item);
    setReviewNotes('');
    setDecision('');
  };

  const handleViewDetails = (item: VettingItem) => {
    setSelectedReviewedItem(item);
    setShowDetailsModal(true);
  };

  const handleApprove = () => {
    setDecision('approve');
    setShowApprovalModal(true);
  };

  const handleReject = () => {
    setDecision('reject');
    setShowRejectionModal(true);
    // Reset rejection modal states
    setSelectedRejectionReason('');
    setCustomRejectionReason('');
    setRejectionCategory('');
    setAdditionalRejectionNotes('');
  };

  const handleFinalRejection = () => {
    const finalReason = selectedRejectionReason === 'Custom reason (specify below)' 
      ? customRejectionReason 
      : selectedRejectionReason;
    
    console.log('Rejecting item:', selectedItem?.id, {
      category: rejectionCategory,
      reason: finalReason,
      additionalNotes: additionalRejectionNotes,
      reviewNotes: reviewNotes
    });
    
    setShowRejectionModal(false);
    setSelectedItem(null);
    
    // Reset states
    setSelectedRejectionReason('');
    setCustomRejectionReason('');
    setRejectionCategory('');
    setAdditionalRejectionNotes('');
    setReviewNotes('');
  };

  const handleFinalApproval = () => {
    console.log('Approving item:', selectedItem?.id);
    setShowApprovalModal(false);
    setSelectedItem(null);
  };

  const getMediaTypeIcon = (type: string) => {
    switch (type) {
      case 'broadcast':
        return <Play className="w-4 h-4" />;
      case 'print':
        return <FileText className="w-4 h-4" />;
      case 'internet':
        return <Eye className="w-4 h-4" />;
      default:
        return <Eye className="w-4 h-4" />;
    }
  };

  const getMediaTypeLabel = (mediaType: string) => {
    const media = APCON_MEDIA_TYPES?.find(m => m.value === mediaType);
    return media ? media.label : mediaType;
  };

  const getCategoryLabel = (category: string) => {
    const cat = APCON_CATEGORIES?.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'accelerated-8h':
        return 'bg-orange-100 text-orange-800';
      case 'accelerated-16h':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getReviewStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'under-review':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getReviewStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      case 'under-review':
        return <Clock className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getComplianceStatus = (checks: any) => {
    if (!checks || typeof checks !== 'object') {
      return { status: 'Unknown', color: 'text-gray-600', icon: AlertTriangle };
    }
    
    const totalChecks = Object.keys(checks).length;
    const passedChecks = Object.values(checks).filter(Boolean).length;
    const percentage = totalChecks > 0 ? (passedChecks / totalChecks) * 100 : 0;
    
    if (percentage === 100) return { status: 'Compliant', color: 'text-green-600', icon: CheckCircle };
    if (percentage >= 80) return { status: 'Minor Issues', color: 'text-yellow-600', icon: AlertTriangle };
    return { status: 'Non-Compliant', color: 'text-red-600', icon: XCircle };
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setMediaFilter('all');
    setCategoryFilter('all');
    setPriorityFilter('all');
    setStatusFilter('all');
  };

  const hasActiveFilters = searchTerm || mediaFilter !== 'all' || categoryFilter !== 'all' || priorityFilter !== 'all' || statusFilter !== 'all';

  const getPendingItems = () => {
    return Array.isArray(mockVettingItems) ? mockVettingItems.filter(item => 
      item && (item.reviewStatus === 'pending' || item.reviewStatus === 'under-review')
    ) : [];
  };

  const getReviewedItems = () => {
    return Array.isArray(mockVettingItems) ? mockVettingItems.filter(item => 
      item && (item.reviewStatus === 'approved' || item.reviewStatus === 'rejected')
    ) : [];
  };

  const getFilteredItems = () => {
    const items = activeTab === 'pending' ? getPendingItems() : getReviewedItems();
    
    return Array.isArray(items) ? items.filter(item => {
      if (!item) return false;
      
      const matchesSearch = (item.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (item.advertiser || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (item.agency || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMedia = mediaFilter === 'all' || item.mediaType === mediaFilter;
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
      const matchesPriority = priorityFilter === 'all' || item.priority === priorityFilter;
      const matchesStatus = activeTab === 'pending' || statusFilter === 'all' || item.reviewStatus === statusFilter;
      
      return matchesSearch && matchesMedia && matchesCategory && matchesPriority && matchesStatus;
    }) : [];
  };

  const filteredItems = getFilteredItems();
  const pendingCount = getPendingItems().length;
  const reviewedCount = getReviewedItems().length;

  const isRejectionFormValid = () => {
    const hasValidReason = selectedRejectionReason && 
      (selectedRejectionReason !== 'Custom reason (specify below)' || customRejectionReason.trim());
    return rejectionCategory && hasValidReason;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Advertisement Review Management</h1>
          <p className="text-muted-foreground">
            Review and approve advertising materials according to APCON guidelines
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Guidelines
          </Button>
          <Badge className="bg-blue-600 text-white">
            <Shield className="w-3 h-3 mr-1" />
            ASP Certified
          </Badge>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pending" className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>Pending Review ({pendingCount})</span>
          </TabsTrigger>
          <TabsTrigger value="reviewed" className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4" />
            <span>Reviewed ({reviewedCount})</span>
          </TabsTrigger>
        </TabsList>

        {/* Pending Review Tab */}
        <TabsContent value="pending">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Review Queue */}
            <div className="lg:col-span-1 space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Review Queue ({filteredItems.length})</CardTitle>
                    {hasActiveFilters && (
                      <Button variant="outline" size="sm" onClick={clearAllFilters}>
                        <X className="w-3 h-3 mr-1" />
                        Clear
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Filters */}
                  <div className="space-y-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="Search submissions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <Select value={mediaFilter} onValueChange={setMediaFilter}>
                        <SelectTrigger>
                          <SelectValue placeholder="Media Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Media</SelectItem>
                          {Array.isArray(APCON_MEDIA_TYPES) && APCON_MEDIA_TYPES.map((media) => (
                            <SelectItem key={media.value} value={media.value}>
                              {media.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                        <SelectTrigger>
                          <SelectValue placeholder="Priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Priority</SelectItem>
                          <SelectItem value="standard">Standard</SelectItem>
                          <SelectItem value="accelerated-8h">8H Rush</SelectItem>
                          <SelectItem value="accelerated-16h">16H Rush</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="Product/Service Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {Array.isArray(APCON_CATEGORIES) && APCON_CATEGORIES.map((category) => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Items List */}
                  <div className="space-y-3">
                    {Array.isArray(filteredItems) && filteredItems.map((item) => {
                      const compliance = getComplianceStatus(item.complianceChecks);
                      const ComplianceIcon = compliance.icon;
                      
                      return (
                        <div
                          key={item.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors hover:bg-muted/50 ${
                            selectedItem?.id === item.id ? 'border-blue-500 bg-blue-50' : 'border-border'
                          }`}
                          onClick={() => handleReview(item)}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-sm line-clamp-1">{item.title}</span>
                              <Badge className={getPriorityColor(item.priority)} variant="secondary">
                                {item.priority === 'standard' ? 'STD' : item.priority.toUpperCase()}
                              </Badge>
                            </div>
                            
                            <div className="text-xs text-muted-foreground">
                              {item.advertiser} • {getCategoryLabel(item.category)}
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-1">
                                {getMediaTypeIcon(item.mediaType)}
                                <span className="text-xs">{getMediaTypeLabel(item.mediaType)}</span>
                              </div>
                              <div className={`flex items-center space-x-1 ${compliance.color}`}>
                                <ComplianceIcon className="w-3 h-3" />
                                <span className="text-xs">{compliance.status}</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">
                                <Calendar className="w-3 h-3 inline mr-1" />
                                {item.submissionDate}
                              </span>
                              <span className="font-medium">₦{item.fee.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Empty State */}
                  {(!Array.isArray(filteredItems) || filteredItems.length === 0) && (
                    <div className="text-center py-8">
                      <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                        <Clock className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <h3 className="font-medium mb-1">No pending reviews</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {hasActiveFilters 
                          ? 'Try adjusting your filters'
                          : 'All submissions have been reviewed'
                        }
                      </p>
                      {hasActiveFilters && (
                        <Button variant="outline" size="sm" onClick={clearAllFilters}>
                          <X className="w-3 h-3 mr-1" />
                          Clear Filters
                        </Button>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Review Details */}
            <div className="lg:col-span-2">
              {selectedItem ? (
                <div className="space-y-6">
                  {/* Item Header */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="flex items-center space-x-2">
                            {getMediaTypeIcon(selectedItem.mediaType)}
                            <span>{selectedItem.title}</span>
                          </CardTitle>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                            <span><Building2 className="w-3 h-3 inline mr-1" />{selectedItem.advertiser}</span>
                            <span><Users className="w-3 h-3 inline mr-1" />{selectedItem.agency}</span>
                            <span>Fee: ₦{selectedItem.fee.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge variant="outline" className="text-xs">
                              {getMediaTypeLabel(selectedItem.mediaType)}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {getCategoryLabel(selectedItem.category)}
                            </Badge>
                          </div>
                        </div>
                        <Badge className={getPriorityColor(selectedItem.priority)}>
                          {selectedItem.priority.replace('-', ' ').toUpperCase()}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <ImageWithFallback
                            src={selectedItem.content.thumbnail}
                            alt={selectedItem.title}
                            className="w-full h-40 object-cover rounded-lg"
                          />
                        </div>
                        <div className="space-y-3">
                          <div>
                            <Label className="text-sm font-medium">Description</Label>
                            <p className="text-sm text-muted-foreground mt-1">
                              {selectedItem.content.description}
                            </p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Target Audience</Label>
                            <p className="text-sm text-muted-foreground mt-1">
                              {selectedItem.content.targetAudience}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Compliance Checklist */}
                  <Card>
                    <CardHeader>
                      <CardTitle>APCON Compliance Assessment</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedItem.complianceChecks && Object.entries(selectedItem.complianceChecks).map(([key, value]) => {
                          const labels: Record<string, string> = {
                            legalCompliance: 'Legal & Regulatory Compliance',
                            culturalSensitivity: 'Cultural Sensitivity',
                            truthfulness: 'Truthfulness & Accuracy',
                            socialResponsibility: 'Social Responsibility',
                            fairCompetition: 'Fair Competition Principles'
                          };
                          
                          return (
                            <div key={key} className="flex items-center space-x-3 p-3 border rounded-lg">
                              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                                value ? 'bg-green-100' : 'bg-red-100'
                              }`}>
                                {value ? (
                                  <CheckCircle className="w-3 h-3 text-green-600" />
                                ) : (
                                  <XCircle className="w-3 h-3 text-red-600" />
                                )}
                              </div>
                              <span className="text-sm">{labels[key] || key}</span>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Claims Review */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Advertisement Claims</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {Array.isArray(selectedItem.content.claims) && selectedItem.content.claims.map((claim, index) => (
                          <div key={index} className="flex items-center space-x-3 p-2 border rounded">
                            <Checkbox />
                            <span className="text-sm">{claim}</span>
                            <Button variant="ghost" size="sm" className="ml-auto">
                              <Flag className="w-3 h-3 mr-1" />
                              Flag
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Review Notes */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Review Notes & Decision</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="review-notes">Review Comments</Label>
                        <Textarea
                          id="review-notes"
                          placeholder="Enter your review comments, compliance notes, and recommendations..."
                          value={reviewNotes}
                          onChange={(e) => setReviewNotes(e.target.value)}
                          rows={4}
                        />
                      </div>
                      
                      <div className="flex justify-end space-x-3">
                        <Button 
                          variant="outline" 
                          className="text-red-600 border-red-600 hover:bg-red-50"
                          onClick={handleReject}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                        <Button 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={handleApprove}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card className="h-96 flex items-center justify-center">
                  <div className="text-center">
                    <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Select an Item to Review</h3>
                    <p className="text-muted-foreground">
                      Choose an advertisement from the queue to begin the vetting process
                    </p>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Reviewed Tab */}
        <TabsContent value="reviewed">
          <div className="space-y-6">
            {/* Reviewed Items Filters */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Reviewed Advertisements</CardTitle>
                  {hasActiveFilters && (
                    <Button variant="outline" size="sm" onClick={clearAllFilters}>
                      <X className="w-4 h-4 mr-2" />
                      Clear All Filters
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {/* Filters for reviewed items */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search reviewed items..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Review Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={mediaFilter} onValueChange={setMediaFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Media Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Media</SelectItem>
                      {Array.isArray(APCON_MEDIA_TYPES) && APCON_MEDIA_TYPES.map((media) => (
                        <SelectItem key={media.value} value={media.value}>
                          {media.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {Array.isArray(APCON_CATEGORIES) && APCON_CATEGORIES.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Reviewed Items Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Array.isArray(filteredItems) && filteredItems.map((item) => (
                    <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                            <ImageWithFallback
                              src={item.content.thumbnail}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium text-sm line-clamp-1">{item.title}</h4>
                              <Badge className={getReviewStatusColor(item.reviewStatus)} variant="secondary">
                                {getReviewStatusIcon(item.reviewStatus)}
                                <span className="ml-1 capitalize">{item.reviewStatus}</span>
                              </Badge>
                            </div>
                            
                            <div className="text-xs text-muted-foreground">
                              {item.advertiser} • {getCategoryLabel(item.category)}
                            </div>
                            
                            <div className="flex items-center justify-between text-xs">
                              <span>
                                <Calendar className="w-3 h-3 inline mr-1" />
                                {item.reviewDate || item.submissionDate}
                              </span>
                              <span className="font-medium">₦{item.fee.toLocaleString()}</span>
                            </div>
                            
                            {item.reviewer && (
                              <div className="text-xs text-muted-foreground">
                                <User className="w-3 h-3 inline mr-1" />
                                {item.reviewer}
                              </div>
                            )}
                            
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full"
                              onClick={() => handleViewDetails(item)}
                            >
                              <Eye className="w-3 h-3 mr-1" />
                              View Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Empty State for Reviewed Tab */}
                {(!Array.isArray(filteredItems) || filteredItems.length === 0) && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-medium mb-2">No reviewed items found</h3>
                    <p className="text-muted-foreground mb-4">
                      {hasActiveFilters 
                        ? 'Try adjusting your search criteria' 
                        : 'Reviewed advertisements will appear here'
                      }
                    </p>
                    {hasActiveFilters && (
                      <Button variant="outline" onClick={clearAllFilters}>
                        <X className="w-4 h-4 mr-2" />
                        Clear All Filters
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Approval Modal */}
      <Dialog open={showApprovalModal} onOpenChange={setShowApprovalModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>Approve Advertisement</span>
            </DialogTitle>
            <DialogDescription>
              Confirm approval of this advertisement for publication
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-medium text-green-900">{selectedItem?.title}</h4>
              <p className="text-sm text-green-700 mt-1">
                This advertisement meets APCON standards and is approved for publication.
              </p>
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowApprovalModal(false)}>
                Cancel
              </Button>
              <Button className="bg-green-600 hover:bg-green-700" onClick={handleFinalApproval}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Confirm Approval
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Rejection Modal */}
      <Dialog open={showRejectionModal} onOpenChange={setShowRejectionModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <XCircle className="w-5 h-5 text-red-600" />
              <span>Reject Advertisement</span>
            </DialogTitle>
            <DialogDescription>
              Select rejection category and reason for non-compliance
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-medium text-red-900">{selectedItem?.title}</h4>
              <p className="text-sm text-red-700 mt-1">
                Please specify the reason for rejection to help the advertiser understand compliance requirements.
              </p>
            </div>

            {/* Rejection Category */}
            <div>
              <Label>Rejection Category *</Label>
              <Select value={rejectionCategory} onValueChange={setRejectionCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select violation category" />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(REJECTION_REASONS).map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Rejection Reasons */}
            {rejectionCategory && (
              <div>
                <Label>Specific Reason *</Label>
                <RadioGroup value={selectedRejectionReason} onValueChange={setSelectedRejectionReason}>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {REJECTION_REASONS[rejectionCategory as keyof typeof REJECTION_REASONS]?.map((reason) => (
                      <div key={reason} className="flex items-center space-x-2">
                        <RadioGroupItem value={reason} id={reason} />
                        <label htmlFor={reason} className="text-sm">{reason}</label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Custom Reason */}
            {selectedRejectionReason === 'Custom reason (specify below)' && (
              <div>
                <Label>Custom Rejection Reason *</Label>
                <Textarea
                  placeholder="Please specify the custom rejection reason..."
                  value={customRejectionReason}
                  onChange={(e) => setCustomRejectionReason(e.target.value)}
                  rows={3}
                />
              </div>
            )}

            {/* Additional Notes */}
            <div>
              <Label>Additional Notes (Optional)</Label>
              <Textarea
                placeholder="Provide additional guidance or recommendations for the advertiser..."
                value={additionalRejectionNotes}
                onChange={(e) => setAdditionalRejectionNotes(e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowRejectionModal(false)}>
                Cancel
              </Button>
              <Button 
                className="bg-red-600 hover:bg-red-700" 
                onClick={handleFinalRejection}
                disabled={!isRejectionFormValid()}
              >
                <XCircle className="w-4 h-4 mr-2" />
                Confirm Rejection
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Eye className="w-5 h-5" />
              <span>Advertisement Review Details</span>
            </DialogTitle>
          </DialogHeader>
          
          {selectedReviewedItem && (
            <div className="space-y-6">
              {/* Header Info */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <ImageWithFallback
                    src={selectedReviewedItem.content.thumbnail}
                    alt={selectedReviewedItem.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-3">
                  <div>
                    <h3 className="font-medium">{selectedReviewedItem.title}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge className={getReviewStatusColor(selectedReviewedItem.reviewStatus)}>
                        {getReviewStatusIcon(selectedReviewedItem.reviewStatus)}
                        <span className="ml-1 capitalize">{selectedReviewedItem.reviewStatus}</span>
                      </Badge>
                      <Badge variant="outline">{getCategoryLabel(selectedReviewedItem.category)}</Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div><strong>Advertiser:</strong> {selectedReviewedItem.advertiser}</div>
                    <div><strong>Agency:</strong> {selectedReviewedItem.agency}</div>
                    <div><strong>Media Type:</strong> {getMediaTypeLabel(selectedReviewedItem.mediaType)}</div>
                    <div><strong>Submission Date:</strong> {selectedReviewedItem.submissionDate}</div>
                    <div><strong>Review Date:</strong> {selectedReviewedItem.reviewDate}</div>
                    <div><strong>Fee:</strong> ₦{selectedReviewedItem.fee.toLocaleString()}</div>
                    {selectedReviewedItem.reviewer && (
                      <div><strong>Reviewer:</strong> {selectedReviewedItem.reviewer}</div>
                    )}
                    {selectedReviewedItem.certificateId && (
                      <div><strong>Certificate ID:</strong> {selectedReviewedItem.certificateId}</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Compliance Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Compliance Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedReviewedItem.complianceChecks && Object.entries(selectedReviewedItem.complianceChecks).map(([key, value]) => {
                      const labels: Record<string, string> = {
                        legalCompliance: 'Legal & Regulatory Compliance',
                        culturalSensitivity: 'Cultural Sensitivity',
                        truthfulness: 'Truthfulness & Accuracy',
                        socialResponsibility: 'Social Responsibility',
                        fairCompetition: 'Fair Competition Principles'
                      };
                      
                      return (
                        <div key={key} className="flex items-center space-x-2">
                          {value ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600" />
                          )}
                          <span className="text-sm">{labels[key] || key}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Rejection Reason (if rejected) */}
              {selectedReviewedItem.reviewStatus === 'rejected' && selectedReviewedItem.rejectionReason && (
                <Card className="border-red-200 bg-red-50">
                  <CardHeader>
                    <CardTitle className="text-base text-red-900">Rejection Reason</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-red-700">{selectedReviewedItem.rejectionReason}</p>
                  </CardContent>
                </Card>
              )}

              {/* Certificate Info (if approved) */}
              {selectedReviewedItem.reviewStatus === 'approved' && selectedReviewedItem.certificateId && (
                <Card className="border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="text-base text-green-900">Certificate Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-green-700">
                          Certificate ID: <strong>{selectedReviewedItem.certificateId}</strong>
                        </p>
                        <p className="text-sm text-green-600 mt-1">
                          This advertisement has been approved for publication
                        </p>
                      </div>
                      <Button variant="outline" size="sm" className="text-green-700 border-green-300">
                        <Download className="w-3 h-3 mr-1" />
                        Download Certificate
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
                  Close
                </Button>
                <Button variant="outline">
                  <Printer className="w-4 h-4 mr-2" />
                  Print Details
                </Button>
                <Button variant="outline">
                  <Share className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}