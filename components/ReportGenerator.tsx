import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Badge } from './ui/badge';
import { 
  Download, Calendar as CalendarIcon, Clock, Mail, FileText, 
  BarChart3, Users, MapPin, DollarSign, Target, Settings,
  Plus, Trash2, Edit, Shield, CheckCircle, XCircle,
  AlertTriangle, FileCheck, Award, Clock3, Building
} from 'lucide-react';

interface ReportTemplate {
  id: string;
  name: string;
  type: string;
  metrics: string[];
  schedule: string;
  recipients: string[];
  lastGenerated: Date;
}

interface ReportGeneratorProps {
  userRole?: 'media-buyer' | 'media-owner' | 'vetting-panel';
}

export function ReportGenerator({ userRole = 'media-buyer' }: ReportGeneratorProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [reportName, setReportName] = useState('');
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
  const [recipients, setRecipients] = useState<string[]>([]);
  const [newRecipient, setNewRecipient] = useState('');

  // Get templates based on user role
  const getInitialTemplates = (): ReportTemplate[] => {
    if (userRole === 'vetting-panel') {
      return [
        {
          id: '1',
          name: 'Weekly Vetting Performance Report',
          type: 'vetting-performance',
          metrics: ['total-submissions', 'approval-rate', 'pending-reviews', 'avg-review-time'],
          schedule: 'weekly',
          recipients: ['director@apcon.gov.ng', 'vetting-team@apcon.gov.ng'],
          lastGenerated: new Date()
        },
        {
          id: '2',
          name: 'Monthly Compliance Report',
          type: 'compliance',
          metrics: ['violation-trends', 'compliance-score', 'rejection-reasons', 'category-compliance'],
          schedule: 'monthly',
          recipients: ['compliance@apcon.gov.ng', 'management@apcon.gov.ng'],
          lastGenerated: new Date()
        },
        {
          id: '3',
          name: 'Revenue & Fee Collection Report',
          type: 'financial',
          metrics: ['vetting-revenue', 'fee-collection-rate', 'payment-status', 'revenue-by-category'],
          schedule: 'monthly',
          recipients: ['finance@apcon.gov.ng', 'director@apcon.gov.ng'],
          lastGenerated: new Date()
        },
        {
          id: '4',
          name: 'Regional Performance Analysis',
          type: 'regional',
          metrics: ['regional-submissions', 'regional-compliance', 'state-performance', 'regional-revenue'],
          schedule: 'quarterly',
          recipients: ['regional-managers@apcon.gov.ng', 'analytics@apcon.gov.ng'],
          lastGenerated: new Date()
        }
      ];
    } else if (userRole === 'media-owner') {
      return [
        {
          id: '1',
          name: 'Weekly Inventory Performance',
          type: 'inventory',
          metrics: ['inventory-utilization', 'booking-rate', 'revenue', 'availability'],
          schedule: 'weekly',
          recipients: ['operations@mediaowner.com', 'management@mediaowner.com'],
          lastGenerated: new Date()
        },
        {
          id: '2',
          name: 'Monthly Revenue Report',
          type: 'financial',
          metrics: ['total-revenue', 'booking-revenue', 'occupancy-rate', 'pricing-performance'],
          schedule: 'monthly',
          recipients: ['finance@mediaowner.com', 'ceo@mediaowner.com'],
          lastGenerated: new Date()
        }
      ];
    } else {
      return [
        {
          id: '1',
          name: 'Weekly Performance Summary',
          type: 'performance',
          metrics: ['impressions', 'clicks', 'conversions', 'spend'],
          schedule: 'weekly',
          recipients: ['manager@company.com', 'team@company.com'],
          lastGenerated: new Date()
        },
        {
          id: '2',
          name: 'Monthly ROI Report',
          type: 'financial',
          metrics: ['spend', 'revenue', 'roi', 'cpm'],
          schedule: 'monthly',
          recipients: ['cfo@company.com', 'marketing@company.com'],
          lastGenerated: new Date()
        }
      ];
    }
  };

  const [templates, setTemplates] = useState<ReportTemplate[]>(getInitialTemplates());

  // Get available metrics based on user role
  const getAvailableMetrics = () => {
    if (userRole === 'vetting-panel') {
      return [
        // Vetting Performance Metrics
        { id: 'total-submissions', label: 'Total Submissions', category: 'vetting-performance' },
        { id: 'approved-submissions', label: 'Approved Submissions', category: 'vetting-performance' },
        { id: 'rejected-submissions', label: 'Rejected Submissions', category: 'vetting-performance' },
        { id: 'pending-reviews', label: 'Pending Reviews', category: 'vetting-performance' },
        { id: 'approval-rate', label: 'Approval Rate', category: 'vetting-performance' },
        { id: 'rejection-rate', label: 'Rejection Rate', category: 'vetting-performance' },
        { id: 'avg-review-time', label: 'Average Review Time', category: 'vetting-performance' },
        { id: 'sla-compliance', label: 'SLA Compliance', category: 'vetting-performance' },
        
        // Compliance Metrics
        { id: 'violation-trends', label: 'Violation Trends', category: 'compliance' },
        { id: 'compliance-score', label: 'Overall Compliance Score', category: 'compliance' },
        { id: 'rejection-reasons', label: 'Rejection Reasons Analysis', category: 'compliance' },
        { id: 'high-risk-categories', label: 'High-Risk Categories', category: 'compliance' },
        { id: 'advertiser-compliance', label: 'Advertiser Compliance Ratings', category: 'compliance' },
        { id: 'regulatory-updates', label: 'Regulatory Updates Impact', category: 'compliance' },
        
        // Financial Metrics
        { id: 'vetting-revenue', label: 'Vetting Fee Revenue', category: 'financial' },
        { id: 'fee-collection-rate', label: 'Fee Collection Rate', category: 'financial' },
        { id: 'payment-status', label: 'Payment Status Breakdown', category: 'financial' },
        { id: 'revenue-by-category', label: 'Revenue by Category', category: 'financial' },
        { id: 'revenue-trends', label: 'Revenue Trends', category: 'financial' },
        { id: 'outstanding-payments', label: 'Outstanding Payments', category: 'financial' },
        
        // Regional Metrics
        { id: 'regional-submissions', label: 'Submissions by Region', category: 'regional' },
        { id: 'regional-compliance', label: 'Regional Compliance Rates', category: 'regional' },
        { id: 'state-performance', label: 'State-wise Performance', category: 'regional' },
        { id: 'regional-revenue', label: 'Regional Revenue Distribution', category: 'regional' },
        { id: 'regional-violations', label: 'Regional Violation Patterns', category: 'regional' },
        
        // Category Analysis
        { id: 'category-performance', label: 'Category Performance', category: 'category-analysis' },
        { id: 'category-compliance', label: 'Category Compliance Rates', category: 'category-analysis' },
        { id: 'category-trends', label: 'Category Submission Trends', category: 'category-analysis' },
        { id: 'category-violations', label: 'Category Violation Analysis', category: 'category-analysis' },
        
        // Operational Metrics
        { id: 'reviewer-performance', label: 'Reviewer Performance', category: 'operational' },
        { id: 'workload-distribution', label: 'Workload Distribution', category: 'operational' },
        { id: 'quality-metrics', label: 'Review Quality Metrics', category: 'operational' },
        { id: 'certificate-generation', label: 'Certificate Generation Stats', category: 'operational' }
      ];
    } else if (userRole === 'media-owner') {
      return [
        // Inventory Metrics
        { id: 'inventory-utilization', label: 'Inventory Utilization', category: 'inventory' },
        { id: 'booking-rate', label: 'Booking Rate', category: 'inventory' },
        { id: 'availability', label: 'Availability Rate', category: 'inventory' },
        { id: 'occupancy-rate', label: 'Occupancy Rate', category: 'inventory' },
        
        // Financial Metrics
        { id: 'total-revenue', label: 'Total Revenue', category: 'financial' },
        { id: 'booking-revenue', label: 'Booking Revenue', category: 'financial' },
        { id: 'pricing-performance', label: 'Pricing Performance', category: 'financial' },
        { id: 'revenue-trends', label: 'Revenue Trends', category: 'financial' },
        
        // Performance Metrics
        { id: 'media-performance', label: 'Media Performance', category: 'performance' },
        { id: 'customer-satisfaction', label: 'Customer Satisfaction', category: 'performance' },
        { id: 'booking-trends', label: 'Booking Trends', category: 'performance' }
      ];
    } else {
      return [
        // Standard media buyer metrics
        { id: 'impressions', label: 'Impressions', category: 'performance' },
        { id: 'clicks', label: 'Clicks', category: 'performance' },
        { id: 'conversions', label: 'Conversions', category: 'performance' },
        { id: 'ctr', label: 'Click-through Rate', category: 'performance' },
        { id: 'spend', label: 'Total Spend', category: 'financial' },
        { id: 'cpm', label: 'Cost per Mille', category: 'financial' },
        { id: 'roi', label: 'Return on Investment', category: 'financial' },
        { id: 'revenue', label: 'Revenue', category: 'financial' },
        { id: 'demographics', label: 'Demographics', category: 'audience' },
        { id: 'reach', label: 'Audience Reach', category: 'audience' },
        { id: 'engagement', label: 'Engagement Rate', category: 'audience' },
        { id: 'location-performance', label: 'Location Performance', category: 'location' },
        { id: 'creative-performance', label: 'Creative Performance', category: 'creative' }
      ];
    }
  };

  const availableMetrics = getAvailableMetrics();

  const handleMetricToggle = (metricId: string) => {
    setSelectedMetrics(prev => 
      prev.includes(metricId) 
        ? prev.filter(id => id !== metricId)
        : [...prev, metricId]
    );
  };

  const handleAddRecipient = () => {
    if (newRecipient && !recipients.includes(newRecipient)) {
      setRecipients([...recipients, newRecipient]);
      setNewRecipient('');
    }
  };

  const handleRemoveRecipient = (email: string) => {
    setRecipients(recipients.filter(r => r !== email));
  };

  const handleGenerateReport = () => {
    console.log('Generating custom report:', {
      name: reportName,
      metrics: selectedMetrics,
      recipients,
      date: selectedDate,
      userRole
    });
  };

  const handleSaveTemplate = () => {
    const newTemplate: ReportTemplate = {
      id: Date.now().toString(),
      name: reportName || 'Custom Report',
      type: 'custom',
      metrics: selectedMetrics,
      schedule: 'manual',
      recipients,
      lastGenerated: new Date()
    };
    setTemplates([...templates, newTemplate]);
  };

  const metricsByCategory = availableMetrics.reduce((acc, metric) => {
    if (!acc[metric.category]) acc[metric.category] = [];
    acc[metric.category].push(metric);
    return acc;
  }, {} as Record<string, typeof availableMetrics>);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'vetting-performance':
        return <FileCheck className="w-4 h-4" />;
      case 'compliance':
        return <Shield className="w-4 h-4" />;
      case 'financial':
        return <DollarSign className="w-4 h-4" />;
      case 'regional':
        return <MapPin className="w-4 h-4" />;
      case 'category-analysis':
        return <BarChart3 className="w-4 h-4" />;
      case 'operational':
        return <Clock3 className="w-4 h-4" />;
      case 'performance':
        return <Target className="w-4 h-4" />;
      case 'audience':
        return <Users className="w-4 h-4" />;
      case 'inventory':
        return <Building className="w-4 h-4" />;
      default:
        return <BarChart3 className="w-4 h-4" />;
    }
  };

  const getCategoryDisplayName = (category: string) => {
    switch (category) {
      case 'vetting-performance':
        return 'Vetting Performance';
      case 'compliance':
        return 'Compliance & Regulatory';
      case 'financial':
        return 'Financial & Revenue';
      case 'regional':
        return 'Regional Analysis';
      case 'category-analysis':
        return 'Category Analysis';
      case 'operational':
        return 'Operational Metrics';
      case 'performance':
        return 'Performance';
      case 'audience':
        return 'Audience';
      case 'inventory':
        return 'Inventory';
      case 'location':
        return 'Location';
      case 'creative':
        return 'Creative';
      default:
        return category.charAt(0).toUpperCase() + category.slice(1);
    }
  };

  const getReportTitle = () => {
    switch (userRole) {
      case 'vetting-panel':
        return 'Generate Vetting Report';
      case 'media-owner':
        return 'Generate Media Owner Report';
      default:
        return 'Generate Custom Report';
    }
  };

  const getDefaultRecipients = () => {
    switch (userRole) {
      case 'vetting-panel':
        return ['director@apcon.gov.ng', 'compliance@apcon.gov.ng', 'analytics@apcon.gov.ng'];
      case 'media-owner':
        return ['management@mediaowner.com', 'operations@mediaowner.com', 'finance@mediaowner.com'];
      default:
        return ['manager@company.com', 'team@company.com', 'analytics@company.com'];
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="generator" className="space-y-6">
        <TabsList className="grid grid-cols-2 w-full max-w-md">
          <TabsTrigger value="generator">Report Generator</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        {/* Custom Report Generator */}
        <TabsContent value="generator" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>{getReportTitle()}</span>
              </CardTitle>
              {userRole === 'vetting-panel' && (
                <p className="text-sm text-muted-foreground">
                  Generate comprehensive vetting and compliance reports for regulatory oversight
                </p>
              )}
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Report Name */}
              <div>
                <Label htmlFor="report-name">Report Name</Label>
                <Input
                  id="report-name"
                  placeholder={userRole === 'vetting-panel' ? 'e.g., Monthly APCON Compliance Report' : 'Enter report name'}
                  value={reportName}
                  onChange={(e) => setReportName(e.target.value)}
                />
              </div>

              {/* Date Range */}
              <div>
                <Label>Date Range</Label>
                <div className="flex space-x-4 mt-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="justify-start">
                        <CalendarIcon className="w-4 h-4 mr-2" />
                        {selectedDate ? selectedDate.toLocaleDateString() : 'Select date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <Select>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="last-7-days">Last 7 days</SelectItem>
                      <SelectItem value="last-30-days">Last 30 days</SelectItem>
                      <SelectItem value="last-90-days">Last 90 days</SelectItem>
                      <SelectItem value="last-6-months">Last 6 months</SelectItem>
                      <SelectItem value="last-year">Last year</SelectItem>
                      <SelectItem value="custom">Custom range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Metrics Selection */}
              <div>
                <Label>Select Metrics</Label>
                <div className="mt-3 space-y-4">
                  {Object.entries(metricsByCategory).map(([category, metrics]) => (
                    <div key={category} className="border rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        {getCategoryIcon(category)}
                        <h4 className="text-sm font-medium">{getCategoryDisplayName(category)}</h4>
                        <Badge variant="outline" className="text-xs">
                          {metrics.length} metrics
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {metrics.map((metric) => (
                          <div key={metric.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={metric.id}
                              checked={selectedMetrics.includes(metric.id)}
                              onCheckedChange={() => handleMetricToggle(metric.id)}
                            />
                            <Label htmlFor={metric.id} className="text-sm">
                              {metric.label}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Select Options for Vetting Panel */}
              {userRole === 'vetting-panel' && (
                <div>
                  <Label>Quick Select</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const performanceMetrics = ['total-submissions', 'approval-rate', 'avg-review-time', 'sla-compliance'];
                        setSelectedMetrics(performanceMetrics);
                      }}
                    >
                      Performance Essentials
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const complianceMetrics = ['compliance-score', 'violation-trends', 'rejection-reasons', 'high-risk-categories'];
                        setSelectedMetrics(complianceMetrics);
                      }}
                    >
                      Compliance Overview
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const financialMetrics = ['vetting-revenue', 'fee-collection-rate', 'revenue-by-category', 'outstanding-payments'];
                        setSelectedMetrics(financialMetrics);
                      }}
                    >
                      Financial Summary
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const allEssentials = ['total-submissions', 'approval-rate', 'compliance-score', 'vetting-revenue', 'regional-performance'];
                        setSelectedMetrics(allEssentials);
                      }}
                    >
                      Executive Dashboard
                    </Button>
                  </div>
                </div>
              )}

              {/* Recipients */}
              <div>
                <Label>Report Recipients</Label>
                <div className="space-y-3 mt-2">
                  <div className="flex space-x-2">
                    <Input
                      placeholder={userRole === 'vetting-panel' ? 'e.g., director@apcon.gov.ng' : 'Enter email address'}
                      value={newRecipient}
                      onChange={(e) => setNewRecipient(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddRecipient()}
                    />
                    <Button onClick={handleAddRecipient} size="sm">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Quick Add Recipients */}
                  {userRole === 'vetting-panel' && (
                    <div className="flex flex-wrap gap-2">
                      {getDefaultRecipients().map((email) => (
                        <Button
                          key={email}
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            if (!recipients.includes(email)) {
                              setRecipients([...recipients, email]);
                            }
                          }}
                          disabled={recipients.includes(email)}
                        >
                          + {email}
                        </Button>
                      ))}
                    </div>
                  )}
                  
                  {recipients.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {recipients.map((email) => (
                        <Badge key={email} variant="secondary" className="flex items-center space-x-1">
                          <span>{email}</span>
                          <button
                            onClick={() => handleRemoveRecipient(email)}
                            className="ml-1 hover:text-destructive"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                <Button 
                  onClick={handleGenerateReport}
                  className="flex-1"
                  disabled={selectedMetrics.length === 0}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
                <Button 
                  variant="outline"
                  onClick={handleSaveTemplate}
                  disabled={!reportName || selectedMetrics.length === 0}
                >
                  Save as Template
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Report Templates */}
        <TabsContent value="templates" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Saved Report Templates</span>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  New Template
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {templates.map((template) => (
                  <div key={template.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-medium">{template.name}</h3>
                        <p className="text-sm text-muted-foreground capitalize">
                          {template.type} • {template.schedule}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {template.metrics.slice(0, 4).map((metric) => (
                          <Badge key={metric} variant="outline" className="text-xs">
                            {availableMetrics.find(m => m.id === metric)?.label || metric}
                          </Badge>
                        ))}
                        {template.metrics.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{template.metrics.length - 4} more
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>
                          Recipients: {template.recipients.length} email{template.recipients.length !== 1 ? 's' : ''}
                        </span>
                        <span>
                          Last generated: {template.lastGenerated.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Scheduled Reports */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Scheduled Reports</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center py-8 text-muted-foreground">
                  <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No scheduled reports yet</p>
                  <p className="text-sm">
                    {userRole === 'vetting-panel' 
                      ? 'Create automated compliance and performance reports to be sent on a regular schedule'
                      : 'Create automated reports to be sent on a regular schedule'
                    }
                  </p>
                  <Button variant="outline" size="sm" className="mt-4">
                    <Plus className="w-4 h-4 mr-2" />
                    Schedule Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}