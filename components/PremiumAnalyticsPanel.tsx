import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip
} from 'recharts';
import { 
  Brain, Eye, Target, TrendingUp, Smartphone, Globe, 
  ShoppingBag, MapPin, Clock, Users, Zap, Star
} from 'lucide-react';

interface PremiumAnalyticsPanelProps {
  mediaId: string;
  isPremium?: boolean;
  onUpgrade?: () => void;
}

export function PremiumAnalyticsPanel({ mediaId, isPremium = false, onUpgrade }: PremiumAnalyticsPanelProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
  const [activeTab, setActiveTab] = useState('gaze-detection');

  // Mock AI Gaze Detection Data
  const gazeData = [
    { time: '06:00', totalPass: 450, gazed: 135, gazeRate: 30 },
    { time: '09:00', totalPass: 890, gazed: 356, gazeRate: 40 },
    { time: '12:00', totalPass: 1240, gazed: 558, gazeRate: 45 },
    { time: '15:00', totalPass: 1120, gazed: 448, gazeRate: 40 },
    { time: '18:00', totalPass: 1580, gazed: 711, gazeRate: 45 },
    { time: '21:00', totalPass: 890, gazed: 267, gazeRate: 30 }
  ];

  // Attribution Analytics Data
  const attributionData = [
    { 
      type: 'Footfall Attribution',
      description: 'Store visits within 7 days',
      baseline: 1200,
      exposed: 1560,
      lift: 30,
      confidence: 95
    },
    { 
      type: 'Website Attribution',
      description: 'Brand website visits',
      baseline: 890,
      exposed: 1158,
      lift: 30.1,
      confidence: 92
    },
    { 
      type: 'App Attribution',
      description: 'Mobile app installs',
      baseline: 145,
      exposed: 203,
      lift: 40,
      confidence: 89
    },
    { 
      type: 'Purchase Attribution',
      description: 'Online purchases',
      baseline: 67,
      exposed: 98,
      lift: 46.3,
      confidence: 85
    }
  ];

  // Demographics with third-party enrichment
  const enrichedDemographics = {
    ageGroups: [
      { age: '18-24', percentage: 28, income: '₦300k-800k', interests: ['Tech', 'Gaming', 'Fashion'] },
      { age: '25-34', percentage: 32, income: '₦800k-2M', interests: ['Auto', 'Travel', 'Finance'] },
      { age: '35-44', percentage: 22, income: '₦1.5M-5M', interests: ['Real Estate', 'Family', 'Health'] },
      { age: '45-54', percentage: 12, income: '₦2M-8M', interests: ['Investment', 'Luxury', 'Education'] },
      { age: '55+', percentage: 6, income: '₦1M-10M+', interests: ['Healthcare', 'Travel', 'Family'] }
    ],
    lifestyleSegments: [
      { segment: 'Tech Early Adopters', size: 23, engagement: 1.8 },
      { segment: 'Affluent Professionals', size: 31, engagement: 2.1 },
      { segment: 'Young Families', size: 19, engagement: 1.4 },
      { segment: 'Students & Graduates', size: 17, engagement: 1.2 },
      { segment: 'Senior Executives', size: 10, engagement: 2.3 }
    ]
  };

  // Competitive Intelligence
  const competitiveData = [
    { metric: 'Market Share', ourPerformance: 34, marketAverage: 28, benchmark: 'Industry Leader' },
    { metric: 'Engagement Rate', ourPerformance: 1.8, marketAverage: 1.3, benchmark: 'Above Average' },
    { metric: 'Cost Efficiency', ourPerformance: 92, marketAverage: 78, benchmark: 'Top Quartile' },
    { metric: 'Audience Quality', ourPerformance: 8.7, marketAverage: 7.2, benchmark: 'Premium' }
  ];

  const PremiumFeature = ({ children, locked = false }: { children: React.ReactNode, locked?: boolean }) => {
    if (!isPremium && locked) {
      return (
        <div className="relative">
          <div className="blur-sm pointer-events-none">
            {children}
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-lg">
            <div className="text-center">
              <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <p className="text-sm font-medium">Premium Feature</p>
              <Button size="sm" onClick={onUpgrade} className="mt-2">
                Upgrade Now
              </Button>
            </div>
          </div>
        </div>
      );
    }
    return <>{children}</>;
  };

  return (
    <div className="space-y-6">
      {/* Premium Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Brain className="w-6 h-6 text-purple-600" />
            <h2 className="text-xl font-medium">AI-Powered Analytics</h2>
          </div>
          {isPremium ? (
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              Premium
            </Badge>
          ) : (
            <Badge variant="outline">
              Trial Mode
            </Badge>
          )}
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1d">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          {!isPremium && (
            <Button onClick={onUpgrade} className="bg-gradient-to-r from-purple-600 to-pink-600">
              Upgrade to Premium
            </Button>
          )}
        </div>
      </div>

      {/* Premium Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 w-full max-w-4xl">
          <TabsTrigger value="gaze-detection">AI Gaze Detection</TabsTrigger>
          <TabsTrigger value="demographics">Demographics+</TabsTrigger>
          <TabsTrigger value="attribution">Attribution</TabsTrigger>
          <TabsTrigger value="competitive">Competitive Intel</TabsTrigger>
        </TabsList>

        {/* AI Gaze Detection Tab */}
        <TabsContent value="gaze-detection" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl font-medium">42.3%</div>
                <div className="text-sm text-muted-foreground">Avg. Gaze Rate</div>
                <div className="text-xs text-green-600 mt-1">+8.5% vs industry</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-medium">2.8s</div>
                <div className="text-sm text-muted-foreground">Avg. Attention Duration</div>
                <div className="text-xs text-green-600 mt-1">+12% vs benchmark</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl font-medium">3,475</div>
                <div className="text-sm text-muted-foreground">Daily Quality Views</div>
                <div className="text-xs text-green-600 mt-1">High confidence</div>
              </CardContent>
            </Card>
          </div>

          <PremiumFeature locked={!isPremium}>
            <Card>
              <CardHeader>
                <CardTitle>AI Gaze Detection Over Time</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Based on movement patterns, device orientation, and dwell time analysis
                </p>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={gazeData}>
                      <defs>
                        <linearGradient id="gazeGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="totalGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="totalPass"
                        stroke="#3B82F6"
                        strokeWidth={2}
                        fill="url(#totalGradient)"
                        name="Total Passersby"
                      />
                      <Area
                        type="monotone"
                        dataKey="gazed"
                        stroke="#8B5CF6"
                        strokeWidth={2}
                        fill="url(#gazeGradient)"
                        name="Gaze Detected"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </PremiumFeature>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PremiumFeature locked={!isPremium}>
              <Card>
                <CardHeader>
                  <CardTitle>Attention Heatmap</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-sm text-muted-foreground">Areas of highest attention</div>
                    <div className="grid grid-cols-3 gap-2 h-32">
                      <div className="bg-green-200 rounded flex items-center justify-center text-xs">Low</div>
                      <div className="bg-yellow-400 rounded flex items-center justify-center text-xs">Med</div>
                      <div className="bg-green-300 rounded flex items-center justify-center text-xs">Low</div>
                      <div className="bg-orange-400 rounded flex items-center justify-center text-xs">High</div>
                      <div className="bg-red-500 rounded flex items-center justify-center text-xs text-white">Peak</div>
                      <div className="bg-yellow-400 rounded flex items-center justify-center text-xs">Med</div>
                      <div className="bg-green-200 rounded flex items-center justify-center text-xs">Low</div>
                      <div className="bg-orange-300 rounded flex items-center justify-center text-xs">Med+</div>
                      <div className="bg-green-200 rounded flex items-center justify-center text-xs">Low</div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Center-right area shows highest engagement (45% gaze rate)
                    </div>
                  </div>
                </CardContent>
              </Card>
            </PremiumFeature>

            <Card>
              <CardHeader>
                <CardTitle>Gaze Optimization Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <div className="text-sm font-medium">Optimal Angle</div>
                      <div className="text-xs text-muted-foreground">
                        Current 15° tilt is perfect for driver visibility
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <div>
                      <div className="text-sm font-medium">Peak Hours</div>
                      <div className="text-xs text-muted-foreground">
                        6-8 PM shows 45% gaze rate - ideal for campaigns
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <div>
                      <div className="text-sm font-medium">Content Recommendation</div>
                      <div className="text-xs text-muted-foreground">
                        Large text and bright colors perform 23% better
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Enhanced Demographics Tab */}
        <TabsContent value="demographics" className="space-y-6">
          <PremiumFeature locked={!isPremium}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Enriched Demographics</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Enhanced with third-party data sources
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {enrichedDemographics.ageGroups.map((group, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-3">
                            <span className="text-sm font-medium">{group.age}</span>
                            <Badge variant="outline" className="text-xs">{group.income}</Badge>
                          </div>
                          <span className="text-sm">{group.percentage}%</span>
                        </div>
                        <Progress value={group.percentage} className="h-2" />
                        <div className="flex space-x-1">
                          {group.interests.map(interest => (
                            <Badge key={interest} variant="secondary" className="text-xs">
                              {interest}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Lifestyle Segments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {enrichedDemographics.lifestyleSegments.map((segment, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{segment.segment}</span>
                          <div className="text-right">
                            <div className="text-sm">{segment.size}%</div>
                            <div className="text-xs text-muted-foreground">
                              {segment.engagement}x engagement
                            </div>
                          </div>
                        </div>
                        <Progress value={segment.size} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </PremiumFeature>
        </TabsContent>

        {/* Attribution Analytics Tab */}
        <TabsContent value="attribution" className="space-y-6">
          <PremiumFeature locked={!isPremium}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="text-2xl font-medium text-green-600">+32.5%</div>
                  <div className="text-sm text-muted-foreground">Overall Attribution Lift</div>
                  <div className="text-xs mt-1">vs control group</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-2xl font-medium text-blue-600">92%</div>
                  <div className="text-sm text-muted-foreground">Attribution Confidence</div>
                  <div className="text-xs mt-1">statistical significance</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Attribution Analysis</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Comparing exposed vs control groups to measure campaign effectiveness
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {attributionData.map((item, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium">{item.type}</h4>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-medium text-green-600">+{item.lift}%</div>
                          <div className="text-xs text-muted-foreground">{item.confidence}% confidence</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-muted-foreground">Control Group</div>
                          <div className="font-medium">{item.baseline.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Exposed Group</div>
                          <div className="font-medium">{item.exposed.toLocaleString()}</div>
                        </div>
                      </div>
                      
                      <div className="mt-3">
                        <Progress value={item.confidence} className="h-2" />
                        <div className="text-xs text-muted-foreground mt-1">
                          Statistical confidence: {item.confidence}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </PremiumFeature>
        </TabsContent>

        {/* Competitive Intelligence Tab */}
        <TabsContent value="competitive" className="space-y-6">
          <PremiumFeature locked={!isPremium}>
            <Card>
              <CardHeader>
                <CardTitle>Competitive Benchmarking</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Your performance vs market averages and industry leaders
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {competitiveData.map((item, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{item.metric}</span>
                        <Badge 
                          className={
                            item.benchmark === 'Industry Leader' ? 'bg-green-100 text-green-800' :
                            item.benchmark === 'Above Average' ? 'bg-blue-100 text-blue-800' :
                            item.benchmark === 'Top Quartile' ? 'bg-purple-100 text-purple-800' :
                            'bg-orange-100 text-orange-800'
                          }
                        >
                          {item.benchmark}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Your Performance</span>
                          <span className="font-medium">
                            {typeof item.ourPerformance === 'number' && item.ourPerformance > 10 
                              ? item.ourPerformance 
                              : item.ourPerformance + (item.metric.includes('Rate') ? '%' : '')}
                          </span>
                        </div>
                        <Progress value={75} className="h-2" />
                        
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Market Average</span>
                          <span>
                            {typeof item.marketAverage === 'number' && item.marketAverage > 10 
                              ? item.marketAverage 
                              : item.marketAverage + (item.metric.includes('Rate') ? '%' : '')}
                          </span>
                        </div>
                      </div>
                      
                      <div className="text-xs text-green-600">
                        {Math.round(((item.ourPerformance - item.marketAverage) / item.marketAverage) * 100)}% above market average
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </PremiumFeature>
        </TabsContent>
      </Tabs>
    </div>
  );
}