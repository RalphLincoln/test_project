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
  Target,
  Palette,
  CreditCard,
  Crown,
  Zap,
  Play,
  Pause,
  Edit,
  Plus,
  BarChart3,
  PieChart as PieChartIcon,
  Filter,
  Download,
  RefreshCw,
  Activity
} from 'lucide-react';

interface DashboardProps {
  userRole?: 'media-buyer' | 'media-owner' | 'vetting-panel';
}

// Mock data for Media Buyer dashboard
const campaignPerformanceData = [
  { month: 'JAN', impressions: 850000, clicks: 12400, spend: 850000 },
  { month: 'FEB', impressions: 920000, clicks: 15200, spend: 920000 },
  { month: 'MAR', impressions: 1100000, clicks: 18700, spend: 1100000 },
  { month: 'APR', impressions: 1350000, clicks: 22100, spend: 1350000 },
  { month: 'MAY', impressions: 1280000, clicks: 20800, spend: 1280000 },
  { month: 'JUN', impressions: 1450000, clicks: 24300, spend: 1450000 },
  { month: 'JUL', impressions: 1680000, clicks: 28900, spend: 1680000 }
];

const budgetData = [
  { name: 'Used', value: 68.5, color: '#3b82f6' },
  { name: 'Remaining', value: 31.5, color: '#e5e7eb' }
];

const creativeStatusData = [
  { status: 'Approved', count: 24, color: '#10b981' },
  { status: 'Pending', count: 8, color: '#f59e0b' },
  { status: 'Rejected', count: 3, color: '#ef4444' },
  { status: 'Draft', count: 12, color: '#6b7280' }
];

const activeCampaigns = [
  { 
    id: 'CMP-001', 
    name: 'Tesla Model Y Launch', 
    budget: 2500000, 
    spent: 1850000, 
    impressions: 2850000, 
    status: 'active',
    performance: 'excellent',
    endDate: '2024-08-15'
  },
  { 
    id: 'CMP-002', 
    name: 'Nike Air Max Summer', 
    budget: 1800000, 
    spent: 1200000, 
    impressions: 1950000, 
    status: 'active',
    performance: 'good',
    endDate: '2024-08-20'
  },
  { 
    id: 'CMP-003', 
    name: 'Samsung Galaxy S24', 
    budget: 3200000, 
    spent: 2100000, 
    impressions: 3200000, 
    status: 'active',
    performance: 'excellent',
    endDate: '2024-08-25'
  },
  { 
    id: 'CMP-004', 
    name: 'Coca Cola Refresh', 
    budget: 1500000, 
    spent: 450000, 
    impressions: 780000, 
    status: 'paused',
    performance: 'average',
    endDate: '2024-09-01'
  }
];

const recentOrders = [
  { id: 'ORD-2024-089', location: 'Lekki-Ikoyi Link Bridge', amount: 850000, status: 'confirmed', date: '2024-07-25' },
  { id: 'ORD-2024-088', location: 'Victoria Island Digital Board', amount: 1200000, status: 'processing', date: '2024-07-24' },
  { id: 'ORD-2024-087', location: 'Allen Avenue Billboard', amount: 650000, status: 'confirmed', date: '2024-07-23' },
  { id: 'ORD-2024-086', location: 'Ikeja Bus Stop Display', amount: 450000, status: 'pending', date: '2024-07-22' }
];

const topPerformingLocations = [
  { name: 'Lekki-Ikoyi Link Bridge', impressions: 2850000, engagement: 4.2, cost: 850000 },
  { name: 'Victoria Island Central', impressions: 2100000, engagement: 3.8, cost: 1200000 },
  { name: 'Allen Avenue Junction', impressions: 1850000, engagement: 3.5, cost: 650000 },
  { name: 'Ikeja Computer Village', impressions: 1650000, engagement: 3.2, cost: 450000 },
  { name: 'Surulere Stadium Road', impressions: 1450000, engagement: 2.9, cost: 380000 }
];

export function Dashboard({ userRole = 'media-buyer' }: DashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('7days');
  const [selectedMetric, setSelectedMetric] = useState('impressions');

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
      case 'active': return 'text-green-600 bg-green-100';
      case 'paused': return 'text-yellow-600 bg-yellow-100';
      case 'completed': return 'text-blue-600 bg-blue-100';
      case 'draft': return 'text-gray-600 bg-gray-100';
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

  const getOrderStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-green-600 bg-green-100';
      case 'processing': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Media Buyer Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's what's happening with your campaigns today.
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
                <p className="text-sm text-muted-foreground">Total Spend (MTD)</p>
                <p className="text-2xl font-medium mt-1">₦8.4M</p>
                <div className="flex items-center mt-2 text-sm">
                  <ArrowUp className="w-3 h-3 text-green-500 mr-1" />
                  <span className="text-green-500">12.5%</span>
                  <span className="text-muted-foreground ml-1">vs last month</span>
                </div>
              </div>
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Campaigns</p>
                <p className="text-2xl font-medium mt-1">12</p>
                <div className="flex items-center mt-2 text-sm">
                  <ArrowUp className="w-3 h-3 text-green-500 mr-1" />
                  <span className="text-green-500">3 new</span>
                  <span className="text-muted-foreground ml-1">this week</span>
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
                <p className="text-sm text-muted-foreground">Total Impressions</p>
                <p className="text-2xl font-medium mt-1">24.8M</p>
                <div className="flex items-center mt-2 text-sm">
                  <ArrowUp className="w-3 h-3 text-green-500 mr-1" />
                  <span className="text-green-500">18.3%</span>
                  <span className="text-muted-foreground ml-1">from last period</span>
                </div>
              </div>
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <Eye className="w-4 h-4 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Engagement</p>
                <p className="text-2xl font-medium mt-1">3.2%</p>
                <div className="flex items-center mt-2 text-sm">
                  <ArrowUp className="w-3 h-3 text-green-500 mr-1" />
                  <span className="text-green-500">0.4%</span>
                  <span className="text-muted-foreground ml-1">improvement</span>
                </div>
              </div>
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaign Performance Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Campaign Performance</CardTitle>
              <div className="flex items-center space-x-2">
                <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="impressions">Impressions</SelectItem>
                    <SelectItem value="clicks">Clicks</SelectItem>
                    <SelectItem value="spend">Spend</SelectItem>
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
                <AreaChart data={campaignPerformanceData}>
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
                    tickFormatter={(value) => selectedMetric === 'spend' ? formatCurrency(value) : formatNumber(value)}
                  />
                  <Tooltip 
                    formatter={(value) => [
                      selectedMetric === 'spend' ? formatCurrency(Number(value)) : formatNumber(Number(value)), 
                      selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)
                    ]}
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
                    stroke="#3b82f6" 
                    fill="#3b82f6"
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Budget Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-medium">₦12.5M</div>
                <p className="text-sm text-muted-foreground">Total allocated</p>
              </div>
              
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={budgetData}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={60}
                      dataKey="value"
                      startAngle={90}
                      endAngle={450}
                    >
                      {budgetData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Used (68.5%)</span>
                  <span className="font-medium">₦8.6M</span>
                </div>
                <Progress value={68.5} className="h-2" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Remaining</span>
                  <span>₦3.9M</span>
                </div>
              </div>

              <div className="pt-2 border-t">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Burn rate</span>
                  <span className="text-red-600 font-medium">₦285K/day</span>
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
              <CardTitle>Active Campaigns</CardTitle>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                New Campaign
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeCampaigns.slice(0, 4).map((campaign) => (
                <div key={campaign.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-sm">{campaign.name}</h4>
                      <Badge variant="outline" className={getStatusColor(campaign.status)}>
                        {campaign.status}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span>{formatCurrency(campaign.spent)} / {formatCurrency(campaign.budget)}</span>
                      <span>{formatNumber(campaign.impressions)} impressions</span>
                      <span className={getPerformanceColor(campaign.performance)}>
                        {campaign.performance}
                      </span>
                    </div>
                    <Progress 
                      value={(campaign.spent / campaign.budget) * 100} 
                      className="h-1.5 mt-2" 
                    />
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      {campaign.status === 'active' ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Creative Status & Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Creative Status & Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="creatives" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="creatives">Creatives</TabsTrigger>
                <TabsTrigger value="orders">Orders</TabsTrigger>
              </TabsList>
              
              <TabsContent value="creatives" className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  {creativeStatusData.map((status) => (
                    <div key={status.status} className="text-center p-3 border rounded-lg">
                      <div className="text-lg font-medium" style={{ color: status.color }}>
                        {status.count}
                      </div>
                      <div className="text-xs text-muted-foreground">{status.status}</div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full">
                  <Palette className="w-4 h-4 mr-2" />
                  Manage Creatives
                </Button>
              </TabsContent>
              
              <TabsContent value="orders" className="space-y-3 mt-4">
                {recentOrders.slice(0, 4).map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex-1">
                      <div className="text-sm font-medium">{order.id}</div>
                      <div className="text-xs text-muted-foreground">{order.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{formatCurrency(order.amount)}</div>
                      <Badge variant="outline" className={getOrderStatusColor(order.status) + " text-xs"}>
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  <CreditCard className="w-4 h-4 mr-2" />
                  View All Orders
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Top Performing Locations */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Top Performing Locations</CardTitle>
              <Button variant="outline" size="sm">
                <MapPin className="w-4 h-4 mr-2" />
                View Map
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topPerformingLocations.map((location, index) => (
                <div key={location.name} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-600">#{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{location.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {formatNumber(location.impressions)} impressions • {location.engagement}% engagement
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{formatCurrency(location.cost)}</div>
                    <div className="text-xs text-muted-foreground">monthly</div>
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
                New Campaign
              </Button>
              <Button variant="outline" className="w-full" size="sm">
                <MapPin className="w-4 h-4 mr-2" />
                Browse Locations
              </Button>
              <Button variant="outline" className="w-full" size="sm">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Reports
              </Button>
              <Button variant="outline" className="w-full" size="sm">
                <Crown className="w-4 h-4 mr-2" />
                Upgrade Plan
              </Button>
            </CardContent>
          </Card>

          <NotificationDemo userRole={userRole} />
        </div>
      </div>
    </div>
  );
}