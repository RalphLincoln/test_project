import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { DateRange } from 'react-day-picker';
import { format, subDays, startOfMonth, endOfMonth, subMonths } from 'date-fns';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  ComposedChart, Legend
} from 'recharts';
import { 
  TrendingUp, TrendingDown, DollarSign, Eye, MapPin, Calendar as CalendarIcon,
  Download, Filter, RefreshCw, FileText, Mail, Settings, Share2,
  BarChart3, PieChart as PieChartIcon, Activity, Users
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: 'performance' | 'financial' | 'inventory' | 'campaign';
  frequency?: 'daily' | 'weekly' | 'monthly';
  enabled?: boolean;
}

export function MediaOwnerAnalytics() {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(new Date(), 30),
    to: new Date(),
  });
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedMediaType, setSelectedMediaType] = useState('all');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [selectedReportType, setSelectedReportType] = useState('performance');

  // Sample data for analytics
  const performanceData = [
    { month: 'Jan', revenue: 45000, impressions: 2500000, bookings: 12, fillRate: 85 },
    { month: 'Feb', revenue: 52000, impressions: 2800000, bookings: 15, fillRate: 88 },
    { month: 'Mar', revenue: 48000, impressions: 2600000, bookings: 13, fillRate: 82 },
    { month: 'Apr', revenue: 67000, impressions: 3200000, bookings: 18, fillRate: 92 },
    { month: 'May', revenue: 71000, impressions: 3400000, bookings: 20, fillRate: 95 },
    { month: 'Jun', revenue: 85000, impressions: 3800000, bookings: 23, fillRate: 97 },
  ];

  const locationPerformance = [
    { name: 'Times Square', revenue: 125000, impressions: 5200000, bookings: 35, utilization: 98 },
    { name: 'Highway 101', revenue: 89000, impressions: 3800000, bookings: 28, utilization: 87 },
    { name: 'Downtown Mall', revenue: 67000, impressions: 2900000, bookings: 22, utilization: 92 },
    { name: 'Airport Terminal', revenue: 95000, impressions: 4100000, bookings: 31, utilization: 89 },
  ];

  const mediaTypeDistribution = [
    { name: 'Static Billboard', value: 45, revenue: 180000 },
    { name: 'Digital Display', value: 35, revenue: 240000 },
    { name: 'Transit Ads', value: 15, revenue: 95000 },
    { name: 'Street Furniture', value: 5, revenue: 35000 },
  ];

  const reportTemplates: ReportTemplate[] = [
    {
      id: 'performance',
      name: 'Performance Summary',
      description: 'Revenue, impressions, and booking metrics',
      type: 'performance',
      frequency: 'monthly',
      enabled: true
    },
    {
      id: 'financial',
      name: 'Financial Report',
      description: 'Revenue breakdown and payment analysis',
      type: 'financial',
      frequency: 'monthly',
      enabled: true
    },
    {
      id: 'inventory',
      name: 'Inventory Analysis',
      description: 'Media space utilization and availability',
      type: 'inventory',
      frequency: 'weekly',
      enabled: false
    },
    {
      id: 'campaign',
      name: 'Campaign Performance',
      description: 'Individual campaign effectiveness metrics',
      type: 'campaign',
      frequency: 'weekly',
      enabled: true
    }
  ];

  const handleGenerateReport = async (reportType: string, exportFormat: 'pdf' | 'csv' | 'excel') => {
    setIsGeneratingReport(true);
    
    try {
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const reportName = reportTemplates.find(t => t.id === reportType)?.name || 'Analytics Report';
      const dateStr = format(new Date(), 'yyyy-MM-dd');
      const fileName = `${reportName.replace(/\s+/g, '_')}_${dateStr}.${exportFormat}`;
      
      toast.success(`${reportName} generated successfully as ${fileName}`);
    } catch (error) {
      toast.error('Failed to generate report');
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const handleScheduleReport = (templateId: string, enabled: boolean) => {
    const template = reportTemplates.find(t => t.id === templateId);
    if (template) {
      template.enabled = enabled;
      toast.success(`${template.name} ${enabled ? 'scheduled' : 'unscheduled'} successfully`);
    }
  };

  const handleEmailReport = (reportType: string) => {
    const reportName = reportTemplates.find(t => t.id === reportType)?.name || 'Analytics Report';
    toast.success(`${reportName} will be emailed to your registered address`);
  };

  const calculateGrowth = (current: number, previous: number) => {
    return ((current - previous) / previous * 100).toFixed(1);
  };

  const currentMonthRevenue = 85000;
  const previousMonthRevenue = 71000;
  const currentMonthImpressions = 3800000;
  const previousMonthImpressions = 3400000;
  const currentMonthBookings = 23;
  const previousMonthBookings = 20;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl">Analytics & Reports</h1>
          <p className="text-muted-foreground">
            Comprehensive insights and reporting for your media inventory
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateRange?.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, "LLL dd, y")} -{" "}
                      {format(dateRange.to, "LLL dd, y")}
                    </>
                  ) : (
                    format(dateRange.from, "LLL dd, y")
                  )
                ) : (
                  <span>Pick a date range</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={dateRange?.from}
                selected={dateRange}
                onSelect={setDateRange}
                numberOfMonths={2}
              />
              <div className="p-3 border-t">
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setDateRange({
                      from: subDays(new Date(), 7),
                      to: new Date()
                    })}
                  >
                    Last 7 days
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setDateRange({
                      from: subDays(new Date(), 30),
                      to: new Date()
                    })}
                  >
                    Last 30 days
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setDateRange({
                      from: startOfMonth(new Date()),
                      to: endOfMonth(new Date())
                    })}
                  >
                    This month
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setDateRange({
                      from: startOfMonth(subMonths(new Date(), 1)),
                      to: endOfMonth(subMonths(new Date(), 1))
                    })}
                  >
                    Last month
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          
          <Button variant="outline" onClick={() => toast.info('Refreshing data...')}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filters:</span>
        </div>
        
        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Locations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="times-square">Times Square</SelectItem>
            <SelectItem value="highway-101">Highway 101</SelectItem>
            <SelectItem value="downtown-mall">Downtown Mall</SelectItem>
            <SelectItem value="airport-terminal">Airport Terminal</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedMediaType} onValueChange={setSelectedMediaType}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Media Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Media Types</SelectItem>
            <SelectItem value="static">Static Billboard</SelectItem>
            <SelectItem value="digital">Digital Display</SelectItem>
            <SelectItem value="transit">Transit Ads</SelectItem>
            <SelectItem value="street-furniture">Street Furniture</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm">
          <Settings className="w-4 h-4 mr-2" />
          Advanced Filters
        </Button>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <h3 className="text-2xl font-semibold">${currentMonthRevenue.toLocaleString()}</h3>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                      <span className="text-sm text-green-600">
                        +{calculateGrowth(currentMonthRevenue, previousMonthRevenue)}%
                      </span>
                    </div>
                  </div>
                  <DollarSign className="w-8 h-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Impressions</p>
                    <h3 className="text-2xl font-semibold">{(currentMonthImpressions / 1000000).toFixed(1)}M</h3>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-blue-600 mr-1" />
                      <span className="text-sm text-blue-600">
                        +{calculateGrowth(currentMonthImpressions, previousMonthImpressions)}%
                      </span>
                    </div>
                  </div>
                  <Eye className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Bookings</p>
                    <h3 className="text-2xl font-semibold">{currentMonthBookings}</h3>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-purple-600 mr-1" />
                      <span className="text-sm text-purple-600">
                        +{calculateGrowth(currentMonthBookings, previousMonthBookings)}%
                      </span>
                    </div>
                  </div>
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Fill Rate</p>
                    <h3 className="text-2xl font-semibold">94%</h3>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-orange-600 mr-1" />
                      <span className="text-sm text-orange-600">+2.1%</span>
                    </div>
                  </div>
                  <Activity className="w-8 h-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
                    <Area type="monotone" dataKey="revenue" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Media Type Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={mediaTypeDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {mediaTypeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <ComposedChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="revenue" name="Revenue ($)" fill="#8884d8" />
                    <Line yAxisId="right" type="monotone" dataKey="fillRate" name="Fill Rate (%)" stroke="#ff7300" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Location Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {locationPerformance.map((location, index) => (
                    <div key={location.name} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{location.name}</h4>
                        <Badge variant="outline">{location.utilization}% utilized</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Revenue</p>
                          <p className="font-semibold">${location.revenue.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Impressions</p>
                          <p className="font-semibold">{(location.impressions / 1000000).toFixed(1)}M</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Bookings</p>
                          <p className="font-semibold">{location.bookings}</p>
                        </div>
                      </div>
                      <Progress value={location.utilization} className="mt-3" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Report Generation */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Generate Custom Report</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Create detailed reports for your media inventory performance
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Report Type</label>
                    <Select value={selectedReportType} onValueChange={setSelectedReportType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {reportTemplates.map((template) => (
                          <SelectItem key={template.id} value={template.id}>
                            {template.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button 
                      onClick={() => handleGenerateReport(selectedReportType, 'pdf')}
                      disabled={isGeneratingReport}
                      className="flex-1"
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      {isGeneratingReport ? 'Generating...' : 'Generate PDF'}
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => handleGenerateReport(selectedReportType, 'csv')}
                      disabled={isGeneratingReport}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      CSV
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => handleGenerateReport(selectedReportType, 'excel')}
                      disabled={isGeneratingReport}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Excel
                    </Button>
                  </div>

                  <div className="pt-4 border-t">
                    <Button 
                      variant="outline" 
                      onClick={() => handleEmailReport(selectedReportType)}
                      className="w-full"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Email Report
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Reports */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Recent Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: 'Performance Summary - June 2024', date: '2024-06-30', type: 'PDF', size: '2.3 MB' },
                      { name: 'Financial Report - May 2024', date: '2024-05-31', type: 'Excel', size: '1.8 MB' },
                      { name: 'Inventory Analysis - Q2 2024', date: '2024-06-15', type: 'PDF', size: '3.1 MB' },
                    ].map((report, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-sm">{report.name}</h4>
                          <p className="text-xs text-muted-foreground">
                            {report.date} • {report.type} • {report.size}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Scheduled Reports */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Scheduled Reports</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Automate report generation and delivery
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {reportTemplates.map((template) => (
                    <div key={template.id} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-sm">{template.name}</h4>
                          <p className="text-xs text-muted-foreground">{template.description}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {template.frequency}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {template.enabled ? 'Active' : 'Inactive'}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleScheduleReport(template.id, !template.enabled)}
                        >
                          {template.enabled ? 'Disable' : 'Enable'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Export Options</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Performance Dashboard
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <PieChartIcon className="w-4 h-4 mr-2" />
                    Revenue Analysis
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <MapPin className="w-4 h-4 mr-2" />
                    Location Insights
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    Campaign Summary
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-medium text-blue-900">Revenue Growth</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Your revenue increased by 19.7% this month, primarily driven by higher fill rates 
                    in premium locations like Times Square and Highway 101.
                  </p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <h4 className="font-medium text-green-900">Top Performing Location</h4>
                  <p className="text-sm text-green-700 mt-1">
                    Times Square continues to be your best performer with 98% utilization rate 
                    and $125k in monthly revenue.
                  </p>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                  <h4 className="font-medium text-orange-900">Optimization Opportunity</h4>
                  <p className="text-sm text-orange-700 mt-1">
                    Consider increasing rates for digital displays during peak hours (6-9 PM) 
                    when demand is 40% higher than average.
                  </p>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                  <h4 className="font-medium text-purple-900">Seasonal Trend</h4>
                  <p className="text-sm text-purple-700 mt-1">
                    Summer months show 25% higher booking rates. Plan inventory expansion 
                    for next summer season.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium text-sm">Expand Digital Inventory</h4>
                      <p className="text-xs text-muted-foreground">
                        Digital displays show 35% higher revenue per impression. Consider converting 
                        2-3 static billboards in high-traffic areas.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium text-sm">Optimize Pricing Strategy</h4>
                      <p className="text-xs text-muted-foreground">
                        Implement dynamic pricing based on demand patterns. Peak hours could 
                        support 15-20% premium rates.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium text-sm">Improve Fill Rate</h4>
                      <p className="text-xs text-muted-foreground">
                        Downtown Mall location has 92% fill rate. Focus marketing efforts 
                        on local businesses to reach 95%+ target.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium text-sm">Seasonal Planning</h4>
                      <p className="text-xs text-muted-foreground">
                        Prepare for Q4 holiday season with 30% increase in demand. 
                        Consider temporary installations in retail areas.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}