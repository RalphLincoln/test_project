import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { NotificationDemo } from './NotificationDemo';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  DollarSign, 
  MapPin, 
  Users, 
  Eye,
  ArrowUp,
  ArrowDown,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Package,
  Building2,
  Wrench,
  PlayCircle,
  PauseCircle,
  Edit,
  Plus,
  BarChart3,
  Download,
  RefreshCw,
  Activity,
  Monitor,
  Printer,
  Target,
  Star,
  TrendingDown
} from 'lucide-react';

// Mock data for Media Owner dashboard
const revenueData = [
  { month: 'JAN', revenue: 2850000, bookings: 12, utilization: 75 },
  { month: 'FEB', revenue: 3200000, bookings: 15, utilization: 82 },
  { month: 'MAR', revenue: 2950000, bookings: 13, utilization: 78 },
  { month: 'APR', revenue: 3850000, bookings: 18, utilization: 89 },
  { month: 'MAY', revenue: 4200000, bookings: 21, utilization: 94 },
  { month: 'JUN', revenue: 3950000, bookings: 19, utilization: 91 },
  { month: 'JUL', revenue: 4650000, bookings: 24, utilization: 98 }
];

const mediaSpaceOccupancy = [
  { status: 'Occupied', count: 18, percentage: 75, color: '#10b981' },
  { status: 'Available', count: 4, percentage: 17, color: '#3b82f6' },
  { status: 'Maintenance', count: 2, percentage: 8, color: '#f59e0b' }
];

const mediaSpaceTypes = [
  { type: 'Digital Billboards', count: 8, revenue: 2850000, utilization: 92 },
  { type: 'Static Billboards', count: 12, revenue: 1950000, utilization: 78 },
  { type: 'Transit Advertising', count: 4, revenue: 850000, utilization: 85 }
];

const activeCampaigns = [
  { 
    id: 'CMP-001', 
    client: 'Premium Ad Agency',
    campaign: 'Tesla Model Y Launch',
    mediaSpace: 'Lekki-Ikoyi Link Bridge',
    revenue: 850000,
    startDate: '2024-07-15',
    endDate: '2024-08-15',
    status: 'live',
    productionStatus: 'completed',
    performance: 'excellent'
  },
  { 
    id: 'CMP-002', 
    client: 'Nike Marketing Ltd',
    campaign: 'Air Max Summer Campaign',
    mediaSpace: 'Victoria Island Central',
    revenue: 1200000,
    startDate: '2024-07-20',
    endDate: '2024-08-20',
    status: 'live',
    productionStatus: 'completed',
    performance: 'good'
  },
  { 
    id: 'CMP-003', 
    client: 'Samsung Nigeria',
    campaign: 'Galaxy S24 Launch',
    mediaSpace: 'Allen Avenue Junction',
    revenue: 650000,
    startDate: '2024-07-25',
    endDate: '2024-08-25',
    status: 'production',
    productionStatus: 'printing',
    performance: 'pending'
  },
  { 
    id: 'CMP-004', 
    client: 'Coca Cola Nigeria',
    campaign: 'Summer Refresh',
    mediaSpace: 'Ikeja Computer Village',
    revenue: 450000,
    startDate: '2024-08-01',
    endDate: '2024-09-01',
    status: 'scheduled',
    productionStatus: 'pending',
    performance: 'pending'
  }
];

const recentBookings = [
  { id: 'BKG-2024-089', client: 'Global Media Corp', location: 'Surulere Stadium Road', amount: 750000, status: 'confirmed', date: '2024-07-25' },
  { id: 'BKG-2024-088', client: 'AdVantage Agency', location: 'Marina Business District', amount: 950000, status: 'processing', date: '2024-07-24' },
  { id: 'BKG-2024-087', client: 'Creative Solutions Ltd', location: 'Yaba Tech Hub', amount: 580000, status: 'confirmed', date: '2024-07-23' },
  { id: 'BKG-2024-086', client: 'Digital Marketing Pro', location: 'Festac Town Center', amount: 420000, status: 'pending', date: '2024-07-22' }
];

const productionPipeline = [
  { id: 'PROD-001', campaign: 'Samsung Galaxy Launch', stage: 'Printing', progress: 75, eta: '2 days' },
  { id: 'PROD-002', campaign: 'MTN 5G Campaign', stage: 'Installation', progress: 30, eta: '4 days' },
  { id: 'PROD-003', campaign: 'Dangote Cement Promo', stage: 'Design Review', progress: 90, eta: '1 day' },
  { id: 'PROD-004', campaign: 'Indomie New Flavor', stage: 'Scheduled', progress: 0, eta: '7 days' }
];

const topPerformingSpaces = [
  { name: 'Lekki-Ikoyi Link Bridge', revenue: 2850000, utilization: 98, bookings: 12, rating: 4.9 },
  { name: 'Victoria Island Central', revenue: 2100000, utilization: 95, bookings: 9, rating: 4.7 },
  { name: 'Allen Avenue Junction', revenue: 1850000, utilization: 88, bookings: 8, rating: 4.5 },
  { name: 'Marina Business District', revenue: 1650000, utilization: 85, bookings: 7, rating: 4.3 },
  { name: 'Ikeja Computer Village', revenue: 1450000, utilization: 82, bookings: 6, rating: 4.1 }
];

export function MediaOwnerDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('30days');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `₦${(value / 1000000).toFixed(1)}M`;
    }
    return `₦${value.toLocaleString()}`;
  };

  const formatNumber = (value: number) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}k`;
    }
    return value.toString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'text-green-600 bg-green-100';
      case 'production': return 'text-blue-600 bg-blue-100';
      case 'scheduled': return 'text-yellow-600 bg-yellow-100';
      case 'completed': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getProductionStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'printing': return 'text-blue-600 bg-blue-100';
      case 'installation': return 'text-purple-600 bg-purple-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getBookingStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-green-600 bg-green-100';
      case 'processing': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'excellent': return 'text-green-600';
      case 'good': return 'text-blue-600';
      case 'average': return 'text-yellow-600';
      case 'poor': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Media Owner Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Monitor your media spaces, track revenue, and manage campaigns.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="year">This year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-medium mt-1">₦4.6M</p>
                <div className="flex items-center mt-2 text-sm">
                  <ArrowUp className="w-3 h-3 text-green-500 mr-1" />
                  <span className="text-green-500">17.8%</span>
                  <span className="text-muted-foreground ml-1">vs last month</span>
                </div>
              </div>
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Media Spaces</p>
                <p className="text-2xl font-medium mt-1">24</p>
                <div className="flex items-center mt-2 text-sm">
                  <span className="text-green-500">18 occupied</span>
                  <span className="text-muted-foreground ml-1">• 75% rate</span>
                </div>
              </div>
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Campaigns</p>
                <p className="text-2xl font-medium mt-1">15</p>
                <div className="flex items-center mt-2 text-sm">
                  <ArrowUp className="w-3 h-3 text-green-500 mr-1" />
                  <span className="text-green-500">5 new</span>
                  <span className="text-muted-foreground ml-1">this month</span>
                </div>
              </div>
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Utilization</p>
                <p className="text-2xl font-medium mt-1">89%</p>
                <div className="flex items-center mt-2 text-sm">
                  <ArrowUp className="w-3 h-3 text-green-500 mr-1" />
                  <span className="text-green-500">+7%</span>
                  <span className="text-muted-foreground ml-1">improvement</span>
                </div>
              </div>
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Performance Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Revenue Performance</CardTitle>
              <div className="flex items-center space-x-2">
                <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="revenue">Revenue</SelectItem>
                    <SelectItem value="bookings">Bookings</SelectItem>
                    <SelectItem value="utilization">Utilization</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    tickFormatter={(value) => {
                      if (selectedMetric === 'revenue') return formatCurrency(value);
                      if (selectedMetric === 'utilization') return `${value}%`;
                      return value.toString();
                    }}
                  />
                  <Tooltip 
                    formatter={(value) => {
                      let formattedValue = value;
                      if (selectedMetric === 'revenue') formattedValue = formatCurrency(Number(value));
                      if (selectedMetric === 'utilization') formattedValue = `${value}%`;
                      return [formattedValue, selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)];
                    }}
                    labelStyle={{ color: '#374151' }}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey={selectedMetric}
                    stroke="#10b981" 
                    fill="#10b981"
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Media Space Occupancy */}
        <Card>
          <CardHeader>
            <CardTitle>Media Space Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-medium">24</div>
                <p className="text-sm text-muted-foreground">Total spaces</p>
              </div>
              
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mediaSpaceOccupancy}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={60}
                      dataKey="count"
                      startAngle={90}
                      endAngle={450}
                    >
                      {mediaSpaceOccupancy.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-3">
                {mediaSpaceOccupancy.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.status}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{item.count}</div>
                      <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Occupancy rate</span>
                  <span className="text-green-600 font-medium">75%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Campaigns */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Campaign Management</CardTitle>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Campaign
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeCampaigns.slice(0, 4).map((campaign) => (
                <div key={campaign.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-sm">{campaign.campaign}</h4>
                      <Badge variant="outline" className={getStatusColor(campaign.status)}>
                        {campaign.status}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mb-1">
                      {campaign.client} • {campaign.mediaSpace}
                    </div>
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-green-600 font-medium">
                        {formatCurrency(campaign.revenue)}
                      </span>
                      <Badge variant="outline" className={getProductionStatusColor(campaign.productionStatus)}>
                        {campaign.productionStatus}
                      </Badge>
                      {campaign.performance !== 'pending' && (
                        <span className={getPerformanceColor(campaign.performance)}>
                          {campaign.performance}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      {campaign.status === 'live' ? (
                        <PauseCircle className="w-4 h-4" />
                      ) : (
                        <PlayCircle className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Bookings & Production Pipeline */}
        <Card>
          <CardHeader>
            <CardTitle>Bookings & Production</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="bookings" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="bookings">Recent Bookings</TabsTrigger>
                <TabsTrigger value="production">Production</TabsTrigger>
              </TabsList>
              
              <TabsContent value="bookings" className="space-y-3 mt-4">
                {recentBookings.slice(0, 4).map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex-1">
                      <div className="text-sm font-medium">{booking.client}</div>
                      <div className="text-xs text-muted-foreground">{booking.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{formatCurrency(booking.amount)}</div>
                      <Badge variant="outline" className={getBookingStatusColor(booking.status) + " text-xs"}>
                        {booking.status}
                      </Badge>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  <Calendar className="w-4 h-4 mr-2" />
                  View All Bookings
                </Button>
              </TabsContent>
              
              <TabsContent value="production" className="space-y-3 mt-4">
                {productionPipeline.slice(0, 4).map((item) => (
                  <div key={item.id} className="p-2 border rounded">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm font-medium">{item.campaign}</div>
                      <div className="text-xs text-muted-foreground">ETA: {item.eta}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-xs text-muted-foreground flex-1">{item.stage}</div>
                      <div className="text-xs font-medium">{item.progress}%</div>
                    </div>
                    <Progress value={item.progress} className="h-1.5 mt-1" />
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  <Printer className="w-4 h-4 mr-2" />
                  Production Dashboard
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Top Performing Media Spaces */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Top Performing Media Spaces</CardTitle>
              <Button variant="outline" size="sm">
                <Package className="w-4 h-4 mr-2" />
                Manage Inventory
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topPerformingSpaces.map((space, index) => (
                <div key={space.name} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-green-600">#{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{space.name}</h4>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>{space.utilization}% utilized</span>
                        <span>{space.bookings} bookings</span>
                        <div className="flex items-center">
                          <Star className="w-3 h-3 text-yellow-500 mr-1" />
                          <span>{space.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-green-600">{formatCurrency(space.revenue)}</div>
                    <div className="text-xs text-muted-foreground">monthly revenue</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions & Notification Demo */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Media Space
              </Button>
              <Button variant="outline" className="w-full" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                View Bookings
              </Button>
              <Button variant="outline" className="w-full" size="sm">
                <Wrench className="w-4 h-4 mr-2" />
                Schedule Maintenance
              </Button>
              <Button variant="outline" className="w-full" size="sm">
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics Report
              </Button>
            </CardContent>
          </Card>

          <NotificationDemo userRole="media-owner" />
        </div>
      </div>

      {/* Media Space Types Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Media Space Portfolio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mediaSpaceTypes.map((type, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium">{type.type}</h3>
                  <Badge variant="secondary">{type.count} spaces</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Revenue</span>
                    <span className="font-medium text-green-600">{formatCurrency(type.revenue)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Utilization</span>
                    <span className="font-medium">{type.utilization}%</span>
                  </div>
                  <Progress value={type.utilization} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}