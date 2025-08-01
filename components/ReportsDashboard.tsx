import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area, Legend 
} from 'recharts';
import { 
  Download, Filter, Calendar as CalendarIcon, TrendingUp, TrendingDown, 
  Users, Eye, DollarSign, Target, MapPin, Clock, FileText, Share2,
  BarChart3, PieChart as PieChartIcon, Activity, Settings, Lightbulb,
  Shield, CheckCircle, XCircle, AlertTriangle, FileCheck, Award,
  Gavel, Building, FileX, Clock3, CreditCard, TrendingDown as Trending
} from 'lucide-react';
import { ReportGenerator } from './ReportGenerator';
import { PerformanceInsights } from './PerformanceInsights';

interface ReportsDashboardProps {
  userRole: 'media-buyer' | 'media-owner' | 'vetting-panel';
}

// Mock data for media buyer/owner reports
const performanceData = [
  { month: 'Jan', impressions: 245000, clicks: 12250, conversions: 1225, spend: 25000 },
  { month: 'Feb', impressions: 280000, clicks: 15400, conversions: 1540, spend: 28000 },
  { month: 'Mar', impressions: 320000, clicks: 19200, conversions: 1920, spend: 32000 },
  { month: 'Apr', impressions: 295000, clicks: 17700, conversions: 1770, spend: 29500 },
  { month: 'May', impressions: 350000, clicks: 21000, conversions: 2100, spend: 35000 },
  { month: 'Jun', impressions: 380000, clicks: 22800, conversions: 2280, spend: 38000 },
];

// Mock data for vetting panel reports
const vettingPerformanceData = [
  { month: 'Jan', submitted: 145, approved: 120, rejected: 20, pending: 5, revenue: 145000 },
  { month: 'Feb', submitted: 168, approved: 142, rejected: 21, pending: 5, revenue: 168000 },
  { month: 'Mar', submitted: 192, approved: 165, rejected: 22, pending: 5, revenue: 192000 },
  { month: 'Apr', submitted: 176, approved: 151, rejected: 20, pending: 5, revenue: 176000 },
  { month: 'May', submitted: 203, approved: 178, rejected: 19, pending: 6, revenue: 203000 },
  { month: 'Jun', submitted: 225, approved: 198, rejected: 21, pending: 6, revenue: 225000 },
];

const vettingCategoryData = [
  { category: 'Foods & Beverages', submitted: 45, approved: 40, rejected: 4, pending: 1 },
  { category: 'Pharmaceuticals', submitted: 38, approved: 32, rejected: 5, pending: 1 },
  { category: 'Automotive', submitted: 32, approved: 29, rejected: 2, pending: 1 },
  { category: 'Telecommunications', submitted: 28, approved: 25, rejected: 2, pending: 1 },
  { category: 'Financial Services', submitted: 25, approved: 22, rejected: 2, pending: 1 },
  { category: 'Fashion & Beauty', submitted: 22, approved: 20, rejected: 1, pending: 1 },
  { category: 'Technology', submitted: 18, approved: 16, rejected: 1, pending: 1 },
  { category: 'Real Estate', submitted: 17, approved: 14, rejected: 2, pending: 1 },
];

const vettingRegionalData = [
  { region: 'Lagos', submitted: 89, approved: 78, rejected: 8, pending: 3, revenue: 89000 },
  { region: 'Abuja', submitted: 67, approved: 58, rejected: 7, pending: 2, revenue: 67000 },
  { region: 'Port Harcourt', submitted: 45, approved: 40, rejected: 4, pending: 1, revenue: 45000 },
  { region: 'Kano', submitted: 34, approved: 30, rejected: 3, pending: 1, revenue: 34000 },
  { region: 'Ibadan', submitted: 28, approved: 25, rejected: 2, pending: 1, revenue: 28000 },
  { region: 'Calabar', submitted: 22, approved: 19, rejected: 2, pending: 1, revenue: 22000 },
];

const vettingViolationData = [
  { type: 'Misleading Claims', count: 15, severity: 'High' },
  { type: 'Inappropriate Content', count: 12, severity: 'Medium' },
  { type: 'Missing Disclaimers', count: 8, severity: 'Low' },
  { type: 'Regulatory Non-compliance', count: 6, severity: 'High' },
  { type: 'Copyright Issues', count: 4, severity: 'Medium' },
  { type: 'Poor Image Quality', count: 3, severity: 'Low' },
];

const audienceData = [
  { name: '18-24', value: 18, count: 45000 },
  { name: '25-34', value: 32, count: 80000 },
  { name: '35-44', value: 25, count: 62500 },
  { name: '45-54', value: 15, count: 37500 },
  { name: '55+', value: 10, count: 25000 },
];

const locationData = [
  { location: 'Victoria Island', impressions: 85000, spend: 12000, cpm: 14.12, conversions: 850 },
  { location: 'Ikeja', impressions: 72000, spend: 9600, cpm: 13.33, conversions: 720 },
  { location: 'Lekki', impressions: 68000, spend: 10200, cpm: 15.00, conversions: 680 },
  { location: 'Surulere', impressions: 55000, spend: 7700, cpm: 14.00, conversions: 550 },
  { location: 'Yaba', impressions: 45000, spend: 6300, cpm: 14.00, conversions: 450 },
];

const creativeData = [
  { name: 'Creative A', impressions: 125000, clicks: 7500, ctr: 6.0, conversions: 750 },
  { name: 'Creative B', impressions: 98000, clicks: 4900, ctr: 5.0, conversions: 490 },
  { name: 'Creative C', impressions: 87000, clicks: 5220, ctr: 6.0, conversions: 522 },
  { name: 'Creative D', impressions: 70000, clicks: 2800, ctr: 4.0, conversions: 280 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function ReportsDashboard({ userRole }: ReportsDashboardProps) {
  const [selectedDateRange, setSelectedDateRange] = useState<Date | undefined>(new Date());
  const [selectedPeriod, setSelectedPeriod] = useState('last-30-days');
  const [selectedCampaign, setSelectedCampaign] = useState('all');

  const getKeyMetrics = () => {
    if (userRole === 'vetting-panel') {
      return [
        {
          title: 'Total Submissions',
          value: '1,109',
          change: '+12.5%',
          trend: 'up',
          icon: FileCheck,
          color: 'text-blue-600'
        },
        {
          title: 'Approved Today',
          value: '18',
          change: '+8.2%',
          trend: 'up',
          icon: CheckCircle,
          color: 'text-green-600'
        },
        {
          title: 'Pending Review',
          value: '29',
          change: '+15.3%',
          trend: 'up',
          icon: Clock,
          color: 'text-yellow-600'
        },
        {
          title: 'Total Revenue',
          value: '₦1.11M',
          change: '+6.1%',
          trend: 'up',
          icon: DollarSign,
          color: 'text-purple-600'
        }
      ];
    } else {
      return [
        {
          title: 'Total Impressions',
          value: '1.87M',
          change: '+12.5%',
          trend: 'up',
          icon: Eye,
          color: 'text-blue-600'
        },
        {
          title: 'Total Spend',
          value: '₦187,500',
          change: '+8.2%',
          trend: 'up',
          icon: DollarSign,
          color: 'text-green-600'
        },
        {
          title: 'Avg. CTR',
          value: '5.8%',
          change: '+0.3%',
          trend: 'up',
          icon: Target,
          color: 'text-purple-600'
        },
        {
          title: 'Conversions',
          value: '11,885',
          change: '-2.1%',
          trend: 'down',
          icon: TrendingUp,
          color: 'text-orange-600'
        }
      ];
    }
  };

  const getTabsList = () => {
    if (userRole === 'vetting-panel') {
      return (
        <TabsList className="grid grid-cols-8 w-full">
          <TabsTrigger value="overview" className="flex items-center space-x-1 text-xs">
            <BarChart3 className="w-3 h-3" />
            <span>Overview</span>
          </TabsTrigger>
          <TabsTrigger value="approval" className="flex items-center space-x-1 text-xs">
            <CheckCircle className="w-3 h-3" />
            <span>Approvals</span>
          </TabsTrigger>
          <TabsTrigger value="compliance" className="flex items-center space-x-1 text-xs">
            <Shield className="w-3 h-3" />
            <span>Compliance</span>
          </TabsTrigger>
          <TabsTrigger value="revenue" className="flex items-center space-x-1 text-xs">
            <DollarSign className="w-3 h-3" />
            <span>Revenue</span>
          </TabsTrigger>
          <TabsTrigger value="regional" className="flex items-center space-x-1 text-xs">
            <MapPin className="w-3 h-3" />
            <span>Regional</span>
          </TabsTrigger>
          <TabsTrigger value="category" className="flex items-center space-x-1 text-xs">
            <Activity className="w-3 h-3" />
            <span>Categories</span>
          </TabsTrigger>
          <TabsTrigger value="turnaround" className="flex items-center space-x-1 text-xs">
            <Clock3 className="w-3 h-3" />
            <span>Turnaround</span>
          </TabsTrigger>
          <TabsTrigger value="generator" className="flex items-center space-x-1 text-xs">
            <Settings className="w-3 h-3" />
            <span>Generator</span>
          </TabsTrigger>
        </TabsList>
      );
    } else {
      return (
        <TabsList className="grid grid-cols-8 w-full">
          <TabsTrigger value="performance" className="flex items-center space-x-1 text-xs">
            <BarChart3 className="w-3 h-3" />
            <span>Performance</span>
          </TabsTrigger>
          <TabsTrigger value="audience" className="flex items-center space-x-1 text-xs">
            <Users className="w-3 h-3" />
            <span>Audience</span>
          </TabsTrigger>
          <TabsTrigger value="location" className="flex items-center space-x-1 text-xs">
            <MapPin className="w-3 h-3" />
            <span>Location</span>
          </TabsTrigger>
          <TabsTrigger value="creative" className="flex items-center space-x-1 text-xs">
            <Activity className="w-3 h-3" />
            <span>Creative</span>
          </TabsTrigger>
          <TabsTrigger value="financial" className="flex items-center space-x-1 text-xs">
            <DollarSign className="w-3 h-3" />
            <span>Financial</span>
          </TabsTrigger>
          <TabsTrigger value="comparison" className="flex items-center space-x-1 text-xs">
            <BarChart3 className="w-3 h-3" />
            <span>Compare</span>
          </TabsTrigger>
          <TabsTrigger value="insights" className="flex items-center space-x-1 text-xs">
            <Lightbulb className="w-3 h-3" />
            <span>Insights</span>
          </TabsTrigger>
          <TabsTrigger value="generator" className="flex items-center space-x-1 text-xs">
            <Settings className="w-3 h-3" />
            <span>Generator</span>
          </TabsTrigger>
        </TabsList>
      );
    }
  };

  const handleExportReport = (type: string) => {
    console.log(`Exporting ${type} report`);
    // Implement export functionality
  };

  const getHeaderTitle = () => {
    switch (userRole) {
      case 'vetting-panel':
        return 'Vetting Reports & Analytics';
      case 'media-owner':
        return 'Media Owner Reports';
      default:
        return 'Reports & Analytics';
    }
  };

  const getHeaderDescription = () => {
    switch (userRole) {
      case 'vetting-panel':
        return 'Comprehensive vetting performance, compliance monitoring, and regulatory oversight analytics';
      case 'media-owner':
        return 'Media inventory performance and revenue analytics';
      default:
        return 'Comprehensive insights and performance analytics for your campaigns';
    }
  };

  const keyMetrics = getKeyMetrics();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">{getHeaderTitle()}</h1>
          <p className="text-muted-foreground">
            {getHeaderDescription()}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-7-days">Last 7 days</SelectItem>
              <SelectItem value="last-30-days">Last 30 days</SelectItem>
              <SelectItem value="last-90-days">Last 90 days</SelectItem>
              <SelectItem value="last-6-months">Last 6 months</SelectItem>
              <SelectItem value="last-year">Last year</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          
          <Button variant="outline" size="sm" onClick={() => handleExportReport('summary')}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {keyMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.title}</p>
                    <p className="text-2xl">{metric.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center ${metric.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex items-center mt-4 text-sm">
                  <TrendIcon className={`w-4 h-4 mr-1 ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                  <span className={metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                    {metric.change}
                  </span>
                  <span className="text-muted-foreground ml-1">vs last period</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Report Categories */}
      <Tabs defaultValue={userRole === 'vetting-panel' ? 'overview' : 'performance'} className="space-y-6">
        {getTabsList()}

        {/* Vetting Panel Specific Reports */}
        {userRole === 'vetting-panel' && (
          <>
            {/* Vetting Overview */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      Monthly Vetting Performance
                      <Button variant="ghost" size="sm" onClick={() => handleExportReport('vetting-performance')}>
                        <Download className="w-4 h-4" />
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={vettingPerformanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Area 
                          type="monotone" 
                          dataKey="submitted" 
                          stackId="1" 
                          stroke="#8884d8" 
                          fill="#8884d8" 
                          fillOpacity={0.6}
                          name="Submitted"
                        />
                        <Area 
                          type="monotone" 
                          dataKey="approved" 
                          stackId="1" 
                          stroke="#82ca9d" 
                          fill="#82ca9d" 
                          fillOpacity={0.6}
                          name="Approved"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Approval Rate Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={vettingPerformanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value, name, props) => [
                          `${((props.payload.approved / props.payload.submitted) * 100).toFixed(1)}%`, 
                          'Approval Rate'
                        ]} />
                        <Line 
                          type="monotone" 
                          dataKey={(data: any) => (data.approved / data.submitted * 100)}
                          stroke="#82ca9d" 
                          strokeWidth={3}
                          name="Approval Rate %"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Vetting Status Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <FileCheck className="w-8 h-8 text-blue-600" />
                      </div>
                      <p className="text-2xl">1,109</p>
                      <p className="text-sm text-muted-foreground">Total Submitted</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <p className="text-2xl">976</p>
                      <p className="text-sm text-muted-foreground">Approved</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <XCircle className="w-8 h-8 text-red-600" />
                      </div>
                      <p className="text-2xl">104</p>
                      <p className="text-sm text-muted-foreground">Rejected</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Clock className="w-8 h-8 text-yellow-600" />
                      </div>
                      <p className="text-2xl">29</p>
                      <p className="text-sm text-muted-foreground">Pending</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Approval Analysis */}
            <TabsContent value="approval" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Approval vs Rejection Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={vettingPerformanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="approved" fill="#82ca9d" name="Approved" />
                        <Bar dataKey="rejected" fill="#ff6b6b" name="Rejected" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Approval Rate by Category</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {vettingCategoryData.slice(0, 6).map((category, index) => {
                        const approvalRate = (category.approved / category.submitted * 100).toFixed(1);
                        return (
                          <div key={index} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm">{category.category}</span>
                              <span className="text-sm">{approvalRate}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-green-600 h-2 rounded-full" 
                                style={{ width: `${approvalRate}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Approval Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-6 gap-4 text-sm text-muted-foreground border-b pb-2">
                      <span>Date</span>
                      <span>Advertiser</span>
                      <span>Campaign</span>
                      <span>Category</span>
                      <span>Status</span>
                      <span>Reviewer</span>
                    </div>
                    
                    <div className="grid grid-cols-6 gap-4 text-sm items-center py-2 border-b">
                      <span>Today</span>
                      <span>Coca-Cola Nigeria</span>
                      <span>Summer Refresh</span>
                      <span>Beverages</span>
                      <Badge className="bg-green-100 text-green-800 w-fit">Approved</Badge>
                      <span>A. Johnson</span>
                    </div>
                    
                    <div className="grid grid-cols-6 gap-4 text-sm items-center py-2 border-b">
                      <span>Today</span>
                      <span>MTN Nigeria</span>
                      <span>5G Launch</span>
                      <span>Telecommunications</span>
                      <Badge className="bg-green-100 text-green-800 w-fit">Approved</Badge>
                      <span>B. Smith</span>
                    </div>
                    
                    <div className="grid grid-cols-6 gap-4 text-sm items-center py-2 border-b">
                      <span>Yesterday</span>
                      <span>First Bank</span>
                      <span>Digital Banking</span>
                      <span>Financial Services</span>
                      <Badge className="bg-red-100 text-red-800 w-fit">Rejected</Badge>
                      <span>C. Davis</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Compliance Reports */}
            <TabsContent value="compliance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Compliance Violations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {vettingViolationData.map((violation, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="text-sm">{violation.type}</p>
                            <p className="text-xs text-muted-foreground">{violation.count} violations</p>
                          </div>
                          <Badge 
                            className={
                              violation.severity === 'High' ? 'bg-red-100 text-red-800' :
                              violation.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }
                          >
                            {violation.severity}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Violation Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={vettingViolationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="type" angle={-45} textAnchor="end" height={80} />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#ff6b6b" name="Violations" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Regulatory Compliance Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl text-green-600">94%</span>
                      </div>
                      <p className="text-sm">Overall Compliance</p>
                      <p className="text-xs text-muted-foreground">Industry Leading</p>
                    </div>
                    <div className="text-center">
                      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl text-blue-600">2.4</span>
                      </div>
                      <p className="text-sm">Avg Review Time</p>
                      <p className="text-xs text-muted-foreground">Days</p>
                    </div>
                    <div className="text-center">
                      <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl text-purple-600">98%</span>
                      </div>
                      <p className="text-sm">Advertiser Satisfaction</p>
                      <p className="text-xs text-muted-foreground">Rating</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Revenue Reports */}
            <TabsContent value="revenue" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Vetting Fee Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={vettingPerformanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`₦${value?.toLocaleString()}`, 'Revenue']} />
                        <Area 
                          type="monotone" 
                          dataKey="revenue" 
                          stroke="#8884d8" 
                          fill="#8884d8" 
                          fillOpacity={0.6}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Revenue by Category</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={vettingCategoryData.slice(0, 5)}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="submitted"
                          label={({ category, submitted }) => `${category}: ${submitted}`}
                        >
                          {vettingCategoryData.slice(0, 5).map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Fee Collection Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center">
                      <p className="text-2xl text-green-600">₦1.11M</p>
                      <p className="text-sm text-muted-foreground">Total Collected</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl text-blue-600">₦187K</p>
                      <p className="text-sm text-muted-foreground">This Month</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl text-yellow-600">₦29K</p>
                      <p className="text-sm text-muted-foreground">Pending</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl text-purple-600">₦1,000</p>
                      <p className="text-sm text-muted-foreground">Avg Fee</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Regional Reports */}
            <TabsContent value="regional" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Regional Vetting Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-6 gap-4 text-sm text-muted-foreground border-b pb-2">
                      <span>Region</span>
                      <span>Submitted</span>
                      <span>Approved</span>
                      <span>Rejected</span>
                      <span>Approval Rate</span>
                      <span>Revenue</span>
                    </div>
                    
                    {vettingRegionalData.map((region, index) => {
                      const approvalRate = (region.approved / region.submitted * 100).toFixed(1);
                      return (
                        <div key={index} className="grid grid-cols-6 gap-4 text-sm items-center py-2 border-b">
                          <span>{region.region}</span>
                          <span>{region.submitted}</span>
                          <span className="text-green-600">{region.approved}</span>
                          <span className="text-red-600">{region.rejected}</span>
                          <span>{approvalRate}%</span>
                          <span>₦{region.revenue.toLocaleString()}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Regional Revenue Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={vettingRegionalData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="region" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`₦${value?.toLocaleString()}`, 'Revenue']} />
                      <Bar dataKey="revenue" fill="#8884d8" name="Revenue" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Category Analysis */}
            <TabsContent value="category" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Category Performance Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={vettingCategoryData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="category" type="category" width={120} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="submitted" fill="#8884d8" name="Submitted" />
                      <Bar dataKey="approved" fill="#82ca9d" name="Approved" />
                      <Bar dataKey="rejected" fill="#ff6b6b" name="Rejected" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>High-Risk Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {vettingCategoryData
                      .sort((a, b) => (b.rejected / b.submitted) - (a.rejected / a.submitted))
                      .slice(0, 5)
                      .map((category, index) => {
                        const rejectionRate = (category.rejected / category.submitted * 100).toFixed(1);
                        return (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <p className="text-sm">{category.category}</p>
                              <p className="text-xs text-muted-foreground">
                                {category.rejected} of {category.submitted} rejected
                              </p>
                            </div>
                            <Badge 
                              className={
                                parseFloat(rejectionRate) > 15 ? 'bg-red-100 text-red-800' :
                                parseFloat(rejectionRate) > 10 ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }
                            >
                              {rejectionRate}% rejection
                            </Badge>
                          </div>
                        );
                      })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Turnaround Time */}
            <TabsContent value="turnaround" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Average Review Time Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={vettingPerformanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value} days`, 'Avg Review Time']} />
                        <Line 
                          type="monotone" 
                          dataKey={() => Math.random() * 2 + 1.5} // Mock data
                          stroke="#8884d8" 
                          strokeWidth={3}
                          name="Review Time (Days)"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>SLA Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl text-green-600">96%</p>
                        <p className="text-sm text-muted-foreground">Reviews within SLA</p>
                        <p className="text-xs text-muted-foreground">(3 working days)</p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>&lt; 1 day</span>
                          <span>45%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                        
                        <div className="flex justify-between text-sm">
                          <span>1-2 days</span>
                          <span>35%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                        </div>
                        
                        <div className="flex justify-between text-sm">
                          <span>2-3 days</span>
                          <span>16%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '16%' }}></div>
                        </div>
                        
                        <div className="flex justify-between text-sm">
                          <span>&gt; 3 days</span>
                          <span className="text-red-600">4%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{ width: '4%' }}></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Review Time by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground border-b pb-2">
                      <span>Category</span>
                      <span>Avg Review Time</span>
                      <span>SLA Compliance</span>
                    </div>
                    
                    {vettingCategoryData.slice(0, 6).map((category, index) => {
                      const avgTime = (Math.random() * 2 + 1).toFixed(1);
                      const compliance = Math.floor(Math.random() * 10 + 90);
                      return (
                        <div key={index} className="grid grid-cols-3 gap-4 text-sm items-center py-2 border-b">
                          <span>{category.category}</span>
                          <span>{avgTime} days</span>
                          <Badge 
                            className={
                              compliance >= 95 ? 'bg-green-100 text-green-800' :
                              compliance >= 90 ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }
                          >
                            {compliance}%
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </>
        )}

        {/* Standard Reports for Media Buyers/Owners */}
        {userRole !== 'vetting-panel' && (
          <>
            {/* Performance Reports */}
            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      Campaign Performance Trends
                      <Button variant="ghost" size="sm" onClick={() => handleExportReport('performance')}>
                        <Download className="w-4 h-4" />
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Area 
                          type="monotone" 
                          dataKey="impressions" 
                          stackId="1" 
                          stroke="#8884d8" 
                          fill="#8884d8" 
                          fillOpacity={0.6}
                          name="Impressions"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Click-through Rate Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value, name, props) => [`${((props.payload.clicks / props.payload.impressions) * 100).toFixed(2)}%`, 'CTR']} />
                        <Line 
                          type="monotone" 
                          dataKey={(data: any) => (data.clicks / data.impressions * 100)}
                          stroke="#82ca9d" 
                          strokeWidth={3}
                          name="CTR %"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Conversion Funnel Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={performanceData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="month" type="category" />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="impressions" fill="#8884d8" name="Impressions" />
                      <Bar dataKey="clicks" fill="#82ca9d" name="Clicks" />
                      <Bar dataKey="conversions" fill="#ffc658" name="Conversions" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Audience Reports */}
            <TabsContent value="audience" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Audience Demographics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={audienceData}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}%`}
                        >
                          {audienceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Audience Engagement by Age Group</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {audienceData.map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded`} style={{ backgroundColor: COLORS[index] }} />
                            <span className="text-sm">{item.name} years</span>
                          </div>
                          <div className="text-right">
                            <p className="text-sm">{item.count.toLocaleString()} users</p>
                            <p className="text-xs text-muted-foreground">{item.value}% of total</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Location Reports */}
            <TabsContent value="location" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance by Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-5 gap-4 text-sm text-muted-foreground border-b pb-2">
                      <span>Location</span>
                      <span>Impressions</span>
                      <span>Spend</span>
                      <span>CPM</span>
                      <span>Conversions</span>
                    </div>
                    
                    {locationData.map((location, index) => (
                      <div key={index} className="grid grid-cols-5 gap-4 text-sm items-center py-2 border-b">
                        <span>{location.location}</span>
                        <span>{location.impressions.toLocaleString()}</span>
                        <span>₦{location.spend.toLocaleString()}</span>
                        <span>₦{location.cpm}</span>
                        <span>{location.conversions}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Creative Reports */}
            <TabsContent value="creative" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Creative Performance Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={creativeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="impressions" fill="#8884d8" name="Impressions" />
                      <Bar dataKey="clicks" fill="#82ca9d" name="Clicks" />
                      <Bar dataKey="conversions" fill="#ffc658" name="Conversions" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Financial Reports */}
            <TabsContent value="financial" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Spend Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`₦${value}`, 'Spend']} />
                        <Line type="monotone" dataKey="spend" stroke="#8884d8" strokeWidth={3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>ROI Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="text-center">
                        <p className="text-3xl text-green-600">3.2x</p>
                        <p className="text-sm text-muted-foreground">Return on Investment</p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Total Spend</span>
                          <span>₦187,500</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Total Revenue</span>
                          <span>₦600,000</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Net Profit</span>
                          <span className="text-green-600">₦412,500</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Comparison Reports */}
            <TabsContent value="comparison" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Campaign Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex space-x-4">
                      <Select>
                        <SelectTrigger className="w-48">
                          <SelectValue placeholder="Select Campaign A" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tesla">Tesla Campaign</SelectItem>
                          <SelectItem value="pepsi">Pepsi Campaign</SelectItem>
                          <SelectItem value="paystack">Paystack Campaign</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <span className="text-muted-foreground self-center">vs</span>
                      
                      <Select>
                        <SelectTrigger className="w-48">
                          <SelectValue placeholder="Select Campaign B" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tesla">Tesla Campaign</SelectItem>
                          <SelectItem value="pepsi">Pepsi Campaign</SelectItem>
                          <SelectItem value="paystack">Paystack Campaign</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-6 mt-6">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Impressions</p>
                        <p className="text-xl">750K</p>
                        <p className="text-xs text-green-600">+15% better</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">CTR</p>
                        <p className="text-xl">5.8%</p>
                        <p className="text-xs text-red-600">-0.2% lower</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Conversions</p>
                        <p className="text-xl">4,350</p>
                        <p className="text-xs text-green-600">+8% better</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Performance Insights */}
            <TabsContent value="insights" className="space-y-6">
              <PerformanceInsights />
            </TabsContent>
          </>
        )}

        {/* Report Generator - Available for all roles */}
        <TabsContent value="generator" className="space-y-6">
          <ReportGenerator userRole={userRole} />
        </TabsContent>
      </Tabs>
    </div>
  );
}