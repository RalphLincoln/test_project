import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  FileText,
  Users,
  Building2,
  Calendar,
  TrendingUp,
  TrendingDown,
  Flag,
  Search,
  Download,
  Bell,
  Settings,
  BarChart3,
  Target,
  Clock,
  DollarSign,
  Scale
} from 'lucide-react';

interface ComplianceViolation {
  id: string;
  advertiser: string;
  agency: string;
  adTitle: string;
  violationType: 'pre-exposure' | 'content-violation' | 'foreign-model' | 'false-claims' | 'cultural-insensitivity';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  detectionDate: string;
  status: 'open' | 'investigating' | 'resolved' | 'appealed';
  penalty: number;
  reportedBy: string;
}

interface RegulatoryAgency {
  name: string;
  acronym: string;
  focus: string;
  collaborationLevel: number;
  recentUpdates: number;
  contactPerson: string;
}

const mockViolations: ComplianceViolation[] = [
  {
    id: 'VIO-001',
    advertiser: 'Quick Loans Ltd',
    agency: 'Fast Media',
    adTitle: 'Instant Cash Loans',
    violationType: 'pre-exposure',
    severity: 'high',
    description: 'Advertisement aired without APCON vetting certificate',
    detectionDate: '2024-07-20',
    status: 'investigating',
    penalty: 500000,
    reportedBy: 'APCON Monitoring Unit'
  },
  {
    id: 'VIO-002',
    advertiser: 'Fashion House X',
    agency: 'Creative Solutions',
    adTitle: 'Summer Collection',
    violationType: 'foreign-model',
    severity: 'medium',
    description: 'Use of non-Nigerian models without additional fee payment',
    detectionDate: '2024-07-18',
    status: 'open',
    penalty: 500000,
    reportedBy: 'ASP Review Panel'
  },
  {
    id: 'VIO-003',
    advertiser: 'MegaBank',
    agency: 'Elite Advertising',
    adTitle: 'Zero Interest Loans',
    violationType: 'false-claims',
    severity: 'critical',
    description: 'Misleading claims about loan terms and conditions',
    detectionDate: '2024-07-15',
    status: 'resolved',
    penalty: 750000,
    reportedBy: 'Consumer Protection Council'
  }
];

const regulatoryAgencies: RegulatoryAgency[] = [
  {
    name: 'National Broadcasting Commission',
    acronym: 'NBC',
    focus: 'Broadcast Media Regulation',
    collaborationLevel: 95,
    recentUpdates: 3,
    contactPerson: 'Dr. Balarabe Ilelah'
  },
  {
    name: 'National Agency for Food and Drug Administration',
    acronym: 'NAFDAC',
    focus: 'Food, Drug & Healthcare Ads',
    collaborationLevel: 88,
    recentUpdates: 7,
    contactPerson: 'Prof. Mojisola Adeyeye'
  },
  {
    name: 'Nigerian Communications Commission',
    acronym: 'NCC',
    focus: 'Telecommunications Advertising',
    collaborationLevel: 92,
    recentUpdates: 2,
    contactPerson: 'Prof. Umar Danbatta'
  },
  {
    name: 'Consumer Protection Council',
    acronym: 'CPC',
    focus: 'Consumer Rights & Fair Trading',
    collaborationLevel: 85,
    recentUpdates: 5,
    contactPerson: 'Babatunde Irukera'
  },
  {
    name: 'Standards Organization of Nigeria',
    acronym: 'SON',
    focus: 'Product Standards & Quality',
    collaborationLevel: 78,
    recentUpdates: 1,
    contactPerson: 'Farouk Salim'
  }
];

export function VettingCompliance() {
  const [violations] = useState(mockViolations);
  const [selectedViolation, setSelectedViolation] = useState<ComplianceViolation | null>(null);
  const [showViolationModal, setShowViolationModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-red-100 text-red-800';
      case 'investigating':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'appealed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getViolationTypeLabel = (type: string) => {
    const labels = {
      'pre-exposure': 'Pre-Exposure Violation',
      'content-violation': 'Content Violation',
      'foreign-model': 'Foreign Model Usage',
      'false-claims': 'False/Misleading Claims',
      'cultural-insensitivity': 'Cultural Insensitivity'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const handleViewViolation = (violation: ComplianceViolation) => {
    setSelectedViolation(violation);
    setShowViolationModal(true);
  };

  // Calculate metrics
  const totalViolations = violations.length;
  const openViolations = violations.filter(v => v.status === 'open' || v.status === 'investigating').length;
  const totalPenalties = violations.reduce((sum, v) => sum + v.penalty, 0);
  const avgCollaborationLevel = Math.round(regulatoryAgencies.reduce((sum, a) => sum + a.collaborationLevel, 0) / regulatoryAgencies.length);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Compliance Monitoring & Regulatory Oversight</h1>
          <p className="text-muted-foreground">
            Monitor compliance violations and coordinate with regulatory agencies
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Compliance Report</span>
          </Button>
          <Badge className="bg-green-600 text-white">
            <Shield className="w-3 h-3 mr-1" />
            Active Monitoring
          </Badge>
        </div>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Violations</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{openViolations}</div>
            <p className="text-xs text-muted-foreground">
              <Clock className="inline w-3 h-3 mr-1" />
              Require attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Penalties</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">₦{totalPenalties.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              Collected this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Agency Collaboration</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{avgCollaborationLevel}%</div>
            <Progress value={avgCollaborationLevel} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">Average collaboration level</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">87%</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              +5% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="violations">Violations</TabsTrigger>
          <TabsTrigger value="agencies">Regulatory Agencies</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Violation Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Pre-Exposure Violations</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={45} className="w-20" />
                      <span className="text-sm font-medium">45%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Foreign Model Usage</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={30} className="w-20" />
                      <span className="text-sm font-medium">30%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">False Claims</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={15} className="w-20" />
                      <span className="text-sm font-medium">15%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Cultural Issues</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={10} className="w-20" />
                      <span className="text-sm font-medium">10%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>APCON Monitoring Objectives</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-sm">Ensure Decent & Honest Ads</div>
                      <div className="text-xs text-muted-foreground">Protect public from deceitful advertisements</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-sm">Consumer Protection</div>
                      <div className="text-xs text-muted-foreground">High sense of social responsibility</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-sm">Fair Competition</div>
                      <div className="text-xs text-muted-foreground">Principles accepted in business</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-sm">Public Confidence</div>
                      <div className="text-xs text-muted-foreground">Enhance trust and value of advertising</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Violations Tab */}
        <TabsContent value="violations" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Compliance Violations</CardTitle>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                  <Button variant="outline" size="sm">
                    <Flag className="w-4 h-4 mr-2" />
                    Report Violation
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {violations.map((violation) => (
                  <div
                    key={violation.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-medium">{violation.adTitle}</h4>
                        <Badge className={getSeverityColor(violation.severity)}>
                          {violation.severity.toUpperCase()}
                        </Badge>
                        <Badge className={getStatusColor(violation.status)}>
                          {violation.status.replace('-', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span><Building2 className="w-3 h-3 inline mr-1" />{violation.advertiser}</span>
                        <span>{violation.agency}</span>
                        <span>{getViolationTypeLabel(violation.violationType)}</span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">{violation.description}</p>
                      
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span><Calendar className="w-3 h-3 inline mr-1" />Detected: {violation.detectionDate}</span>
                        <span>Reported by: {violation.reportedBy}</span>
                      </div>
                    </div>

                    <div className="text-right space-y-2">
                      <div className="text-lg font-semibold text-red-600">
                        ₦{violation.penalty.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground">Penalty</div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleViewViolation(violation)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Review
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Regulatory Agencies Tab */}
        <TabsContent value="agencies" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regulatoryAgencies.map((agency) => (
              <Card key={agency.acronym}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{agency.acronym}</CardTitle>
                      <div className="text-sm text-muted-foreground">{agency.name}</div>
                    </div>
                    <Badge variant="outline">{agency.collaborationLevel}%</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm">Focus Area</Label>
                    <p className="text-sm text-muted-foreground">{agency.focus}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm">Collaboration Level</Label>
                    <Progress value={agency.collaborationLevel} className="mt-1" />
                  </div>
                  
                  <div>
                    <Label className="text-sm">Contact Person</Label>
                    <p className="text-sm text-muted-foreground">{agency.contactPerson}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Recent Updates</span>
                    <Badge variant="secondary">{agency.recentUpdates}</Badge>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    <Scale className="w-4 h-4 mr-2" />
                    Collaborate
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Monitoring Tab */}
        <TabsContent value="monitoring" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monitoring Sources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">APCON Monitoring Unit</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Media Monitoring Agencies</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">ASP Members</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Public Reports (Ad-Check)</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Alert Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="pre-exposure">Pre-exposure violations</Label>
                    <Button variant="outline" size="sm">
                      <Bell className="w-4 h-4 mr-1" />
                      Instant
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="foreign-model">Foreign model usage</Label>
                    <Button variant="outline" size="sm">
                      <Bell className="w-4 h-4 mr-1" />
                      Daily
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="false-claims">False claims</Label>
                    <Button variant="outline" size="sm">
                      <Bell className="w-4 h-4 mr-1" />
                      Instant
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="cultural">Cultural violations</Label>
                    <Button variant="outline" size="sm">
                      <Bell className="w-4 h-4 mr-1" />
                      Weekly
                    </Button>
                  </div>
                </div>
                
                <Button className="w-full">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure Alerts
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Violation Detail Modal */}
      <Dialog open={showViolationModal} onOpenChange={setShowViolationModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <span>Compliance Violation Details</span>
            </DialogTitle>
            <DialogDescription>
              Review and manage compliance violation
            </DialogDescription>
          </DialogHeader>
          
          {selectedViolation && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm font-medium">Advertisement Title</Label>
                    <p className="text-sm text-muted-foreground">{selectedViolation.adTitle}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Advertiser</Label>
                    <p className="text-sm text-muted-foreground">{selectedViolation.advertiser}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Agency</Label>
                    <p className="text-sm text-muted-foreground">{selectedViolation.agency}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm font-medium">Violation Type</Label>
                    <p className="text-sm text-muted-foreground">
                      {getViolationTypeLabel(selectedViolation.violationType)}
                    </p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Severity</Label>
                    <Badge className={getSeverityColor(selectedViolation.severity)}>
                      {selectedViolation.severity.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Status</Label>
                    <Badge className={getStatusColor(selectedViolation.status)}>
                      {selectedViolation.status.replace('-', ' ').toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Description</Label>
                <p className="text-sm text-muted-foreground mt-1">{selectedViolation.description}</p>
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
                <div className="text-center">
                  <div className="text-sm font-medium">Detection Date</div>
                  <div className="text-sm text-muted-foreground">{selectedViolation.detectionDate}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium">Penalty Amount</div>
                  <div className="text-lg font-semibold text-red-600">₦{selectedViolation.penalty.toLocaleString()}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium">Reported By</div>
                  <div className="text-sm text-muted-foreground">{selectedViolation.reportedBy}</div>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Investigation Notes</Label>
                <Textarea 
                  placeholder="Enter investigation notes and actions taken..."
                  rows={3}
                />
              </div>

              <div className="flex justify-end space-x-3">
                <Button variant="outline">
                  <Flag className="w-4 h-4 mr-2" />
                  Escalate
                </Button>
                <Button variant="outline">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Resolve
                </Button>
                <Button className="bg-red-600 hover:bg-red-700">
                  <XCircle className="w-4 h-4 mr-2" />
                  Penalize
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}