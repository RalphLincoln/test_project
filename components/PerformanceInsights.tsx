import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  TrendingUp, TrendingDown, AlertTriangle, CheckCircle, 
  Lightbulb, Target, Users, MapPin, Clock, Zap,
  ArrowRight, Info
} from 'lucide-react';

interface Insight {
  id: string;
  type: 'success' | 'warning' | 'info' | 'error';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  action?: string;
  metric?: string;
  change?: string;
}

interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
  potentialImprovement: string;
}

export function PerformanceInsights() {
  const insights: Insight[] = [
    {
      id: '1',
      type: 'success',
      title: 'Strong Creative Performance',
      description: 'Creative A is outperforming other creatives by 23% in click-through rate',
      impact: 'high',
      metric: 'CTR',
      change: '+23%',
      action: 'Consider allocating more budget to this creative'
    },
    {
      id: '2',
      type: 'warning',
      title: 'Budget Utilization Alert',
      description: 'You\'ve spent 85% of your monthly budget with 8 days remaining',
      impact: 'high',
      action: 'Monitor spending closely or adjust campaign settings'
    },
    {
      id: '3',
      type: 'info',
      title: 'Audience Engagement Trend',
      description: 'Engagement rates are 15% higher on weekends compared to weekdays',
      impact: 'medium',
      metric: 'Engagement',
      change: '+15%',
      action: 'Consider increasing weekend ad scheduling'
    },
    {
      id: '4',
      type: 'error',
      title: 'Location Performance Issue',
      description: 'Surulere location showing declining performance over the last 7 days',
      impact: 'medium',
      metric: 'Performance',
      change: '-12%',
      action: 'Review and optimize targeting for this location'
    }
  ];

  const recommendations: Recommendation[] = [
    {
      id: '1',
      title: 'Optimize Ad Scheduling',
      description: 'Data shows peak engagement between 6-9 PM. Adjust your ad scheduling to maximize reach during these hours.',
      priority: 'high',
      category: 'Timing',
      potentialImprovement: 'Up to 18% increase in engagement'
    },
    {
      id: '2',
      title: 'Expand High-Performing Locations',
      description: 'Victoria Island and Lekki are showing strong performance. Consider increasing budget allocation to these areas.',
      priority: 'high',
      category: 'Geography',
      potentialImprovement: 'Up to 25% increase in conversions'
    },
    {
      id: '3',
      title: 'Refine Audience Targeting',
      description: 'The 25-34 age group shows the highest conversion rate. Consider creating targeted campaigns for this segment.',
      priority: 'medium',
      category: 'Audience',
      potentialImprovement: 'Up to 20% improvement in ROI'
    },
    {
      id: '4',
      title: 'Creative Rotation Strategy',
      description: 'Implement creative rotation to prevent ad fatigue. Replace underperforming creatives with new variations.',
      priority: 'medium',
      category: 'Creative',
      potentialImprovement: 'Up to 15% improvement in CTR'
    },
    {
      id: '5',
      title: 'Budget Reallocation',
      description: 'Move budget from low-performing campaigns to high-ROI initiatives for better overall performance.',
      priority: 'low',
      category: 'Budget',
      potentialImprovement: 'Up to 12% improvement in ROI'
    }
  ];

  const performanceScore = 78;
  
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'success': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'error': return AlertTriangle;
      default: return Info;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-blue-600 bg-blue-100';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-green-100 text-green-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Performance Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5" />
            <span>Overall Performance Score</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-6">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Performance Score</span>
                <span className="text-2xl font-medium">{performanceScore}/100</span>
              </div>
              <Progress value={performanceScore} className="h-3" />
              <p className="text-xs text-muted-foreground mt-2">
                {performanceScore >= 80 ? 'Excellent' : performanceScore >= 60 ? 'Good' : 'Needs Improvement'} performance across all metrics
              </p>
            </div>
            <div className="text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${performanceScore >= 80 ? 'bg-green-100' : performanceScore >= 60 ? 'bg-yellow-100' : 'bg-red-100'}`}>
                <TrendingUp className={`w-8 h-8 ${performanceScore >= 80 ? 'text-green-600' : performanceScore >= 60 ? 'text-yellow-600' : 'text-red-600'}`} />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {performanceScore >= 80 ? '+5%' : performanceScore >= 60 ? '+2%' : '-3%'} vs last month
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5" />
            <span>Key Insights</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {insights.map((insight) => {
              const Icon = getInsightIcon(insight.type);
              const colorClass = getInsightColor(insight.type);
              
              return (
                <div key={insight.id} className="border rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${colorClass}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4>{insight.title}</h4>
                        <div className="flex items-center space-x-2">
                          {insight.change && (
                            <Badge variant="outline" className="text-xs">
                              {insight.change}
                            </Badge>
                          )}
                          <Badge 
                            variant="secondary" 
                            className={`text-xs ${
                              insight.impact === 'high' ? 'bg-red-100 text-red-800' : 
                              insight.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' : 
                              'bg-green-100 text-green-800'
                            }`}
                          >
                            {insight.impact} impact
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
                      {insight.action && (
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-blue-600">{insight.action}</p>
                          <Button size="sm" variant="ghost">
                            Take Action <ArrowRight className="w-3 h-3 ml-1" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="w-5 h-5" />
            <span>AI-Powered Recommendations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recommendations.map((rec) => (
              <div key={rec.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4>{rec.title}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getPriorityColor(rec.priority)}`}
                      >
                        {rec.priority} priority
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {rec.category}
                      </Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    Apply
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{rec.description}</p>
                <div className="flex items-center text-xs">
                  <TrendingUp className="w-3 h-3 text-green-600 mr-1" />
                  <span className="text-green-600">{rec.potentialImprovement}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
              <Users className="w-6 h-6" />
              <span>Optimize Audience</span>
              <span className="text-xs text-muted-foreground">Refine targeting based on performance</span>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
              <MapPin className="w-6 h-6" />
              <span>Adjust Locations</span>
              <span className="text-xs text-muted-foreground">Reallocate budget to top locations</span>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
              <Clock className="w-6 h-6" />
              <span>Optimize Schedule</span>
              <span className="text-xs text-muted-foreground">Adjust ad timing for peak hours</span>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
              <Target className="w-6 h-6" />
              <span>Update Creatives</span>
              <span className="text-xs text-muted-foreground">Refresh underperforming ads</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}