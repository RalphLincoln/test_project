import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { africaRegulatoryBodies, vettingFees, documentRequirements } from '../data/regulatoryBodies';
import { RegulatoryBody, VettingFee, DocumentRequirement, VettingApplication } from '../types/vettingApplication';
import {
  Upload,
  X,
  Check,
  AlertTriangle,
  FileText,
  DollarSign,
  Calendar,
  MapPin,
  Building2,
  Users,
  Target,
  Clock,
  Download,
  ExternalLink,
  Globe,
  Mail,
  Shield,
  CreditCard,
  FileCheck,
  Info
} from 'lucide-react';

interface VettingApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  creativeId: string;
  creativeTitle: string;
  creativePreview?: string;
}

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadProgress: number;
  isUploading: boolean;
}

export function VettingApplicationModal({
  isOpen,
  onClose,
  creativeId,
  creativeTitle,
  creativePreview
}: VettingApplicationModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRegulatoryBody, setSelectedRegulatoryBody] = useState<RegulatoryBody | null>(null);
  const [selectedFees, setSelectedFees] = useState<string[]>([]);
  const [expeditedProcessing, setExpeditedProcessing] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, UploadedFile[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Application form data
  const [applicationData, setApplicationData] = useState({
    mediaType: 'billboard' as const,
    advertiser: '',
    agency: '',
    targetAudience: '',
    campaignDuration: '',
    estimatedImpressions: '',
    locations: '',
    additionalNotes: ''
  });

  const steps = [
    { id: 'regulatory-body', title: 'Select Regulatory Body', description: 'Choose the African regulatory body for vetting' },
    { id: 'campaign-details', title: 'Campaign Details', description: 'Provide campaign and advertiser information' },
    { id: 'fees', title: 'Vetting Fees', description: 'Select applicable vetting fees and options' },
    { id: 'documents', title: 'Document Upload', description: 'Upload required documentation' },
    { id: 'review', title: 'Review & Submit', description: 'Review your application before submission' }
  ];

  const getAvailableFees = useCallback(() => {
    if (!selectedRegulatoryBody) return [];
    return vettingFees.filter(fee => fee.regulatoryBodyId === selectedRegulatoryBody.id);
  }, [selectedRegulatoryBody]);

  const getRequiredDocuments = useCallback(() => {
    if (!selectedRegulatoryBody) return [];
    return documentRequirements.filter(doc => doc.regulatoryBodyId === selectedRegulatoryBody.id);
  }, [selectedRegulatoryBody]);

  const calculateTotalFee = useCallback(() => {
    const availableFees = getAvailableFees();
    let total = 0;
    
    selectedFees.forEach(feeId => {
      const fee = availableFees.find(f => f.id === feeId);
      if (fee) {
        total += expeditedProcessing && fee.expeditedAmount ? fee.expeditedAmount : fee.baseAmount;
        if (fee.additionalFees) {
          fee.additionalFees.forEach(additionalFee => {
            total += additionalFee.amount;
          });
        }
      }
    });
    
    return total;
  }, [selectedFees, expeditedProcessing, getAvailableFees]);

  const handleFileUpload = useCallback((requirementId: string, files: FileList) => {
    Array.from(files).forEach(file => {
      const requirement = getRequiredDocuments().find(req => req.id === requirementId);
      if (!requirement) return;

      // Validate file
      if (!requirement.acceptedFormats.some(format => 
        file.name.toLowerCase().endsWith(format.toLowerCase())
      )) {
        toast.error(`File format not accepted. Please use: ${requirement.acceptedFormats.join(', ')}`);
        return;
      }

      if (file.size > requirement.maxSize * 1024 * 1024) {
        toast.error(`File size exceeds ${requirement.maxSize}MB limit`);
        return;
      }

      const newFile: UploadedFile = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type,
        uploadProgress: 0,
        isUploading: true
      };

      setUploadedFiles(prev => ({
        ...prev,
        [requirementId]: [...(prev[requirementId] || []), newFile]
      }));

      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadedFiles(prev => ({
          ...prev,
          [requirementId]: prev[requirementId]?.map(f => 
            f.id === newFile.id 
              ? { ...f, uploadProgress: Math.min(f.uploadProgress + Math.random() * 25, 100) }
              : f
          ) || []
        }));
      }, 200);

      // Complete upload
      setTimeout(() => {
        clearInterval(interval);
        setUploadedFiles(prev => ({
          ...prev,
          [requirementId]: prev[requirementId]?.map(f => 
            f.id === newFile.id 
              ? { ...f, uploadProgress: 100, isUploading: false }
              : f
          ) || []
        }));
        toast.success(`${file.name} uploaded successfully`);
      }, 2000);
    });
  }, [getRequiredDocuments]);

  const handleRemoveFile = (requirementId: string, fileId: string) => {
    setUploadedFiles(prev => ({
      ...prev,
      [requirementId]: prev[requirementId]?.filter(f => f.id !== fileId) || []
    }));
  };

  const validateStep = (step: number) => {
    switch (step) {
      case 0:
        return !!selectedRegulatoryBody;
      case 1:
        return !!(applicationData.advertiser && applicationData.agency && applicationData.targetAudience);
      case 2:
        return selectedFees.length > 0;
      case 3:
        const requiredDocs = getRequiredDocuments().filter(doc => doc.isRequired);
        return requiredDocs.every(doc => uploadedFiles[doc.id]?.length > 0);
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    } else {
      toast.error('Please complete all required fields before proceeding');
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) {
      toast.error('Please complete all required information');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Vetting application submitted successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    const symbols: Record<string, string> = {
      'NGN': '₦',
      'GHS': '₵',
      'ZAR': 'R',
      'KES': 'KSh'
    };
    return `${symbols[currency] || currency} ${amount.toLocaleString()}`;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-blue-600" />
            <span>Apply for Advertisement Vetting</span>
          </DialogTitle>
          <DialogDescription>
            Submit your creative for regulatory approval across African markets
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                index <= currentStep 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {index < currentStep ? <Check className="w-4 h-4" /> : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-12 h-1 mx-2 ${
                  index < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="mb-4">
          <h3 className="font-medium">{steps[currentStep].title}</h3>
          <p className="text-sm text-muted-foreground">{steps[currentStep].description}</p>
        </div>

        {/* Creative Info */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              {creativePreview && (
                <img 
                  src={creativePreview} 
                  alt={creativeTitle}
                  className="w-16 h-16 object-cover rounded-lg"
                />
              )}
              <div>
                <h4 className="font-medium">{creativeTitle}</h4>
                <p className="text-sm text-muted-foreground">Creative ID: {creativeId}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step Content */}
        <div className="space-y-6">
          {/* Step 1: Regulatory Body Selection */}
          {currentStep === 0 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {africaRegulatoryBodies.filter(body => body.isActive).map((body) => (
                  <Card 
                    key={body.id} 
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedRegulatoryBody?.id === body.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-border'
                    }`}
                    onClick={() => setSelectedRegulatoryBody(body)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="text-2xl">{body.logo}</div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium">{body.acronym}</h4>
                            <Badge variant="outline" className="text-xs">{body.country}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {body.description}
                          </p>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              <span>{body.processingTime}</span>
                            </div>
                            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                              <Mail className="w-3 h-3" />
                              <span>{body.contactEmail}</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {body.specializations.slice(0, 2).map((spec) => (
                              <Badge key={spec} variant="secondary" className="text-xs">
                                {spec}
                              </Badge>
                            ))}
                            {body.specializations.length > 2 && (
                              <Badge variant="secondary" className="text-xs">
                                +{body.specializations.length - 2} more
                              </Badge>
                            )}
                          </div>
                        </div>
                        {selectedRegulatoryBody?.id === body.id && (
                          <Check className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {selectedRegulatoryBody && (
                <Card className="border-blue-200 bg-blue-50">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Info className="w-4 h-4 text-blue-600" />
                      <span className="font-medium text-blue-900">Selected Regulatory Body</span>
                    </div>
                    <p className="text-sm text-blue-800 mb-3">
                      You have selected {selectedRegulatoryBody.name} ({selectedRegulatoryBody.acronym}) 
                      for vetting your advertisement in {selectedRegulatoryBody.country}.
                    </p>
                    <div className="flex items-center space-x-4 text-sm">
                      <a 
                        href={`https://${selectedRegulatoryBody.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-blue-600 hover:text-blue-800"
                      >
                        <Globe className="w-3 h-3" />
                        <span>Visit Website</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Step 2: Campaign Details */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Media Type *</Label>
                  <Select 
                    value={applicationData.mediaType} 
                    onValueChange={(value) => setApplicationData(prev => ({ ...prev, mediaType: value as any }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="billboard">Billboard</SelectItem>
                      <SelectItem value="digital-display">Digital Display</SelectItem>
                      <SelectItem value="transit">Transit Media</SelectItem>
                      <SelectItem value="street-furniture">Street Furniture</SelectItem>
                      <SelectItem value="aerial">Aerial Advertising</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Estimated Impressions</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 50000"
                    value={applicationData.estimatedImpressions}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, estimatedImpressions: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Advertiser Name *</Label>
                  <Input
                    placeholder="e.g., Coca-Cola Nigeria"
                    value={applicationData.advertiser}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, advertiser: e.target.value }))}
                  />
                </div>

                <div>
                  <Label>Advertising Agency *</Label>
                  <Input
                    placeholder="e.g., McCann Lagos"
                    value={applicationData.agency}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, agency: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <Label>Target Audience *</Label>
                <Input
                  placeholder="e.g., Adults 18-45, urban professionals"
                  value={applicationData.targetAudience}
                  onChange={(e) => setApplicationData(prev => ({ ...prev, targetAudience: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Campaign Duration</Label>
                  <Input
                    placeholder="e.g., 3 months"
                    value={applicationData.campaignDuration}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, campaignDuration: e.target.value }))}
                  />
                </div>

                <div>
                  <Label>Planned Locations</Label>
                  <Input
                    placeholder="e.g., Lagos, Abuja, Port Harcourt"
                    value={applicationData.locations}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, locations: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <Label>Additional Notes</Label>
                <Textarea
                  placeholder="Any additional information about the campaign..."
                  value={applicationData.additionalNotes}
                  onChange={(e) => setApplicationData(prev => ({ ...prev, additionalNotes: e.target.value }))}
                  rows={3}
                />
              </div>
            </div>
          )}

          {/* Step 3: Vetting Fees */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Available Vetting Fees</h4>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={expeditedProcessing}
                    onCheckedChange={setExpeditedProcessing}
                  />
                  <Label className="text-sm">Expedited Processing</Label>
                </div>
              </div>

              <div className="space-y-3">
                {getAvailableFees().map((fee) => (
                  <Card 
                    key={fee.id}
                    className={`cursor-pointer transition-all ${
                      selectedFees.includes(fee.id) 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-border hover:border-blue-300'
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <Checkbox
                            checked={selectedFees.includes(fee.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedFees(prev => [...prev, fee.id]);
                              } else {
                                setSelectedFees(prev => prev.filter(id => id !== fee.id));
                              }
                            }}
                          />
                          <div className="flex-1">
                            <h5 className="font-medium">{fee.category}</h5>
                            <p className="text-sm text-muted-foreground mb-2">
                              {fee.description}
                            </p>
                            {fee.additionalFees && fee.additionalFees.length > 0 && (
                              <div className="space-y-1">
                                <p className="text-xs font-medium text-muted-foreground">Additional Fees:</p>
                                {fee.additionalFees.map((additionalFee) => (
                                  <div key={additionalFee.name} className="text-xs text-muted-foreground">
                                    • {additionalFee.name}: {formatCurrency(additionalFee.amount, fee.currency)}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">
                            {formatCurrency(
                              expeditedProcessing && fee.expeditedAmount ? fee.expeditedAmount : fee.baseAmount,
                              fee.currency
                            )}
                          </div>
                          {expeditedProcessing && fee.expeditedAmount && (
                            <div className="text-xs text-muted-foreground line-through">
                              {formatCurrency(fee.baseAmount, fee.currency)}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {selectedFees.length > 0 && (
                <Card className="border-green-200 bg-green-50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <CreditCard className="w-4 h-4 text-green-600" />
                        <span className="font-medium text-green-900">Total Vetting Fee</span>
                      </div>
                      <div className="text-lg font-semibold text-green-900">
                        {selectedRegulatoryBody && formatCurrency(calculateTotalFee(), getAvailableFees()[0]?.currency || 'USD')}
                      </div>
                    </div>
                    {expeditedProcessing && (
                      <p className="text-sm text-green-700 mt-2">
                        Expedited processing selected - faster review time
                      </p>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Step 4: Document Upload */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                {getRequiredDocuments().map((requirement) => (
                  <Card key={requirement.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4" />
                          <CardTitle className="text-base">{requirement.name}</CardTitle>
                          {requirement.isRequired && (
                            <Badge variant="destructive" className="text-xs">Required</Badge>
                          )}
                        </div>
                        <Badge variant="outline" className="text-xs">
                          Max {requirement.maxSize}MB
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{requirement.description}</p>
                      <p className="text-xs text-muted-foreground">
                        Accepted formats: {requirement.acceptedFormats.join(', ')}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {/* Upload Area */}
                      <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                        <input
                          type="file"
                          multiple
                          accept={requirement.acceptedFormats.map(f => `.${f.toLowerCase()}`).join(',')}
                          onChange={(e) => e.target.files && handleFileUpload(requirement.id, e.target.files)}
                          className="hidden"
                          id={`file-upload-${requirement.id}`}
                        />
                        <label 
                          htmlFor={`file-upload-${requirement.id}`}
                          className="cursor-pointer flex flex-col items-center space-y-2"
                        >
                          <Upload className="w-6 h-6 text-muted-foreground" />
                          <span className="text-sm">Click to upload or drag files here</span>
                        </label>
                      </div>

                      {/* Uploaded Files */}
                      {uploadedFiles[requirement.id]?.map((file) => (
                        <div key={file.id} className="flex items-center space-x-3 p-2 border rounded">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">{file.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {formatFileSize(file.size)}
                              </span>
                            </div>
                            {file.isUploading && (
                              <Progress value={file.uploadProgress} className="h-1 mt-1" />
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveFile(requirement.id, file.id)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Review & Submit */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Application Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">Regulatory Body</Label>
                      <p className="font-medium">{selectedRegulatoryBody?.name}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Country</Label>
                      <p className="font-medium">{selectedRegulatoryBody?.country}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Advertiser</Label>
                      <p className="font-medium">{applicationData.advertiser}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Agency</Label>
                      <p className="font-medium">{applicationData.agency}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Media Type</Label>
                      <p className="font-medium capitalize">{applicationData.mediaType.replace('-', ' ')}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Processing</Label>
                      <p className="font-medium">{expeditedProcessing ? 'Expedited' : 'Standard'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CreditCard className="w-4 h-4" />
                    <span>Fee Breakdown</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {selectedFees.map(feeId => {
                      const fee = getAvailableFees().find(f => f.id === feeId);
                      if (!fee) return null;
                      
                      const amount = expeditedProcessing && fee.expeditedAmount ? fee.expeditedAmount : fee.baseAmount;
                      return (
                        <div key={feeId} className="flex justify-between">
                          <span>{fee.category}</span>
                          <span>{formatCurrency(amount, fee.currency)}</span>
                        </div>
                      );
                    })}
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>
                        {selectedRegulatoryBody && formatCurrency(calculateTotalFee(), getAvailableFees()[0]?.currency || 'USD')}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileCheck className="w-4 h-4" />
                    <span>Uploaded Documents</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {getRequiredDocuments().map(requirement => (
                      <div key={requirement.id} className="flex items-center justify-between">
                        <span className="text-sm">{requirement.name}</span>
                        <div className="flex items-center space-x-2">
                          {uploadedFiles[requirement.id]?.length > 0 ? (
                            <>
                              <Check className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-green-600">
                                {uploadedFiles[requirement.id].length} file(s)
                              </span>
                            </>
                          ) : requirement.isRequired ? (
                            <span className="text-sm text-red-600">Required</span>
                          ) : (
                            <span className="text-sm text-muted-foreground">Optional</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            Previous
          </Button>

          <div className="flex space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            {currentStep === steps.length - 1 ? (
              <Button
                onClick={handleSubmit}
                disabled={!validateStep(currentStep) || isSubmitting}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!validateStep(currentStep)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Next
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}