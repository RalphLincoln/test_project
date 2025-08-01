import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip
} from 'recharts';
import { 
  Eye, Users, Clock, TrendingUp, TrendingDown, MapPin, 
  Target, Activity, Calendar, Filter, Download, RefreshCw
} from 'lucide-react';

interface MediaDetailsAnalyticsProps {
  mediaId: string;
  mediaName: string;
  onBookMedia?: () => void;
}

export function MediaDetailsAnalytics({ mediaId, mediaName, onBookMedia }: MediaDetailsAnalyticsProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [realTimeImpressions, setRealTimeImpressions] = useState(12547);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeImpressions(prev => prev + Math.floor(Math.random() * 15) + 1);
      setLastUpdate(new Date());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Mock data for charts
  const hourlyData = [
    { hour: '00:00', impressions: 245, engagement: 12 },
    { hour: '06:00', impressions: 892, engagement: 45 },
    { hour: '08:00', impressions: 1547, engagement: 156 },
    { hour: '12:00', impressions: 2234, engagement: 234 },
    { hour: '17:00', impressions: 2867, engagement: 289 },
    { hour: '20:00', impressions: 1956, engagement: 198 },
    { hour: '23:00', impressions: 567, engagement: 34 }
  ];

  const weeklyTrends = [
    { day: 'Mon', impressions: 18450, clicks: 234, conversions: 12 },
    { day: 'Tue', impressions: 21230, clicks: 289, conversions: 18 },
    { day: 'Wed', impressions: 19876, clicks: 267, conversions: 15 },
    { day: 'Thu', impressions: 23450, clicks: 312, conversions: 22 },
    { day: 'Fri', impressions: 26780, clicks: 398, conversions: 28 },
    { day: 'Sat', impressions: 22340, clicks: 345, conversions: 21 },
    { day: 'Sun', impressions: 16890, clicks: 198, conversions: 14 }
  ];

  const demographicData = [
    { name: '18-24', value: 28, color: '#8B5CF6' },
    { name: '25-34', value: 32, color: '#3B82F6' },
    { name: '35-44', value: 22, color: '#10B981' },
    { name: '45-54', value: 12, color: '#F59E0B' },
    { name: '55+', value: 6, color: '#EF4444' }
  ];

  const trafficPatterns = [
    { time: '6AM', footfall: 120, vehicles: 450 },
    { time: '9AM', footfall: 280, vehicles: 890 },
    { time: '12PM', footfall: 450, vehicles: 1240 },
    { time: '3PM', footfall: 380, vehicles: 1120 },
    { time: '6PM', footfall: 620, vehicles: 1580 },
    { time: '9PM', footfall: 340, vehicles: 890 }
  ];

  const kpiData = [
    {
      title: 'Real-time Impressions',
      value: realTimeImpressions.toLocaleString(),
      change: '+2.5%',
      trend: 'up',
      icon: Eye,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Peak Hour Traffic',
      value: '6-8 PM',
      change: '1,580 avg',
      trend: 'up',
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Avg. Dwell Time',
      value: '4.2 min',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Engagement Rate',
      value: '1.8%',
      change: '+0.3%',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">{mediaName}</h2>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
            <div className="flex items-center space-x-1">
              <Activity className="w-4 h-4 text-green-500" />
              <span>Live</span>
            </div>
            <span>Last update: {formatTime(lastUpdate)}</span>
            <Button variant="ghost" size="sm" className="p-0 h-auto">
              <RefreshCw className="w-3 h-3" />
            </Button>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          {onBookMedia && (
            <Button onClick={onBookMedia} className="bg-blue-600 hover:bg-blue-700">
              Book This Space
            </Button>
          )}
        </div>
      </div>

      {/* Real-time KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const TrendIcon = kpi.trend === 'up' ? TrendingUp : TrendingDown;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{kpi.title}</p>
                    <p className="text-2xl font-medium">{kpi.value}</p>
                    <div className="flex items-center mt-2">
                      <TrendIcon className={`w-3 h-3 mr-1 ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                      <span className={`text-xs ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {kpi.change}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 ${kpi.bgColor} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${kpi.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-5 w-full max-w-3xl">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="traffic">Traffic</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="attribution">Attribution</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hourly Traffic Pattern */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Traffic Pattern</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={hourlyData}>
                      <defs>
                        <linearGradient id="impressionsGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis 
                        dataKey="hour" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#9CA3AF' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#9CA3AF' }}
                      />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="impressions"
                        stroke="#3B82F6"
                        strokeWidth={2}
                        fill="url(#impressionsGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyTrends}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis 
                        dataKey="day" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#9CA3AF' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#9CA3AF' }}
                      />
                      <Tooltip />
                      <Bar dataKey="impressions" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Total Impressions (7 days)</span>
                    <span className="font-medium">148,516</span>
                  </div>
                  <Progress value={85} className="h-2" />
                  <span className="text-xs text-muted-foreground">85% of monthly target</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Peak Performance</span>
                    <span className="font-medium">Friday 6-8 PM</span>
                  </div>
                  <Progress value={92} className="h-2" />
                  <span className="text-xs text-muted-foreground">26,780 peak impressions</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Engagement Score</span>
                    <span className="font-medium">8.7/10</span>
                  </div>
                  <Progress value={87} className="h-2" />
                  <span className="text-xs text-muted-foreground">Above average performance</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Traffic Tab */}
        <TabsContent value="traffic" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Traffic Composition</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={trafficPatterns}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="footfall" fill="#10B981" name="Pedestrians" />
                      <Bar dataKey="vehicles" fill="#3B82F6" name="Vehicles" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Traffic Density Heatmap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-7 gap-1">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                      <div key={day} className="text-xs text-center p-1">{day}</div>
                    ))}
                  </div>
                  {['6AM', '12PM', '6PM'].map(time => (
                    <div key={time} className="flex items-center space-x-1">
                      <div className="w-10 text-xs">{time}</div>
                      <div className="grid grid-cols-7 gap-1 flex-1">
                        {[...Array(7)].map((_, i) => {
                          const intensity = Math.random();
                          return (
                            <div
                              key={i}
                              className={`h-6 rounded ${
                                intensity > 0.8 ? 'bg-red-500' :
                                intensity > 0.6 ? 'bg-orange-400' :
                                intensity > 0.4 ? 'bg-yellow-400' :
                                intensity > 0.2 ? 'bg-green-400' :
                                'bg-gray-200'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Demographics Tab */}
        <TabsContent value="demographics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Age Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={demographicData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {demographicData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {demographicData.map((segment, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: segment.color }}
                      />
                      <span className="text-sm">{segment.name}: {segment.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Audience Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Male</span>
                      <span className="font-medium">58%</span>
                    </div>
                    <Progress value={58} className="h-2" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Female</span>
                      <span className="font-medium">42%</span>
                    </div>
                    <Progress value={42} className="h-2" />
                  </div>

                  <div className="pt-4 space-y-2">
                    <h4 className="font-medium">Top Interests</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Technology', 'Automotive', 'Fashion', 'Food', 'Travel'].map(interest => (
                        <Badge key={interest} variant="secondary">{interest}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 space-y-2">
                    <h4 className="font-medium">Income Brackets</h4>
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span>&lt;₦500k</span>
                        <span>18%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>₦500k - ₦2M</span>
                        <span>45%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>&gt;₦2M</span>
                        <span>37%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Engagement Tab */}
        <TabsContent value="engagement" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Engagement Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-medium text-blue-600">1.8%</div>
                  <div className="text-sm text-muted-foreground">Click-through Rate</div>
                  <div className="text-xs text-green-600 mt-1">+0.3% vs avg</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-medium text-purple-600">4.2 min</div>
                  <div className="text-sm text-muted-foreground">Avg. Dwell Time</div>
                  <div className="text-xs text-green-600 mt-1">+12% vs avg</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-medium text-orange-600">2,340</div>
                  <div className="text-sm text-muted-foreground">Daily Interactions</div>
                  <div className="text-xs text-green-600 mt-1">+8% vs yesterday</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Attribution Tab */}
        <TabsContent value="attribution" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Attribution Types</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Footfall Attribution</span>
                    <Badge className="bg-green-100 text-green-800">+15.2%</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Website Visits</span>
                    <Badge className="bg-blue-100 text-blue-800">+8.7%</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">App Downloads</span>
                    <Badge className="bg-purple-100 text-purple-800">+12.3%</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">QR Code Scans</span>
                    <Badge className="bg-orange-100 text-orange-800">+22.1%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Conversion Funnel</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Impressions</span>
                      <span>12,547</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Noticed (Gaze Detection)</span>
                      <span>3,764 (30%)</span>
                    </div>
                    <Progress value={30} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Engaged</span>
                      <span>226 (1.8%)</span>
                    </div>
                    <Progress value={1.8} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Converted</span>
                      <span>34 (0.27%)</span>
                    </div>
                    <Progress value={0.27} className="h-2" />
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