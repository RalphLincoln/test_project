import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Activity, Eye, Users, Clock, Shield, TrendingUp, 
  Zap, AlertCircle, CheckCircle
} from 'lucide-react';

interface RealTimeImpressionTrackerProps {
  mediaId: string;
  geofenceRadius: number;
  privacyThreshold?: number;
}

export function RealTimeImpressionTracker({ 
  mediaId, 
  geofenceRadius, 
  privacyThreshold = 5 
}: RealTimeImpressionTrackerProps) {
  const [liveCount, setLiveCount] = useState(12);
  const [totalToday, setTotalToday] = useState(8547);
  const [peakHour, setPeakHour] = useState({ hour: '18:00', count: 1580 });
  const [isConnected, setIsConnected] = useState(true);
  const [privacyCompliant, setPrivacyCompliant] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate real-time WebSocket updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate realistic traffic patterns
      const currentHour = new Date().getHours();
      let baseRate = 1;
      
      // Rush hours have higher rates
      if (currentHour >= 7 && currentHour <= 9) baseRate = 3;
      else if (currentHour >= 12 && currentHour <= 14) baseRate = 2;
      else if (currentHour >= 17 && currentHour <= 19) baseRate = 4;
      else if (currentHour >= 20 || currentHour <= 2) baseRate = 0.5;

      const increment = Math.floor(Math.random() * (baseRate * 5)) + 1;
      
      setLiveCount(prev => {
        const newCount = prev + increment;
        // Privacy threshold check
        if (newCount < privacyThreshold) {
          setPrivacyCompliant(false);
          return 0; // Don't show count below threshold
        } else {
          setPrivacyCompliant(true);
          return newCount;
        }
      });
      
      setTotalToday(prev => prev + increment);
      setLastUpdate(new Date());
      
      // Simulate occasional disconnections
      if (Math.random() < 0.02) { // 2% chance
        setIsConnected(false);
        setTimeout(() => setIsConnected(true), 5000);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [privacyThreshold]);

  // Reset live count periodically (simulate people leaving geofence)
  useEffect(() => {
    const resetInterval = setInterval(() => {
      setLiveCount(prev => Math.max(0, prev - Math.floor(prev * 0.3)));
    }, 30000); // Reset 30% every 30 seconds

    return () => clearInterval(resetInterval);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getStatusColor = () => {
    if (!isConnected) return 'text-red-500';
    if (!privacyCompliant) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getStatusIcon = () => {
    if (!isConnected) return AlertCircle;
    if (!privacyCompliant) return Shield;
    return CheckCircle;
  };

  const StatusIcon = getStatusIcon();

  return (
    <div className="space-y-4">
      {/* Connection Status */}
      <Card className="border-l-4 border-l-blue-500">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <StatusIcon className={`w-5 h-5 ${getStatusColor()}`} />
              <div>
                <div className="font-medium">
                  {!isConnected ? 'Connection Lost' : 
                   !privacyCompliant ? 'Privacy Mode Active' : 
                   'Live Tracking'}
                </div>
                <div className="text-sm text-muted-foreground">
                  Last update: {formatTime(lastUpdate)}
                </div>
              </div>
            </div>
            <Badge 
              variant={isConnected ? 'default' : 'destructive'}
              className="animate-pulse"
            >
              {isConnected ? 'LIVE' : 'OFFLINE'}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-muted-foreground">Live Count</span>
            </div>
            <div className="text-3xl font-medium text-blue-600">
              {privacyCompliant ? liveCount.toLocaleString() : '<5'}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Within {geofenceRadius}m radius
            </div>
            {!privacyCompliant && (
              <div className="flex items-center justify-center mt-2 text-xs text-yellow-600">
                <Shield className="w-3 h-3 mr-1" />
                Privacy threshold active
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Eye className="w-5 h-5 text-green-600" />
              <span className="text-sm text-muted-foreground">Today Total</span>
            </div>
            <div className="text-3xl font-medium text-green-600">
              {totalToday.toLocaleString()}
            </div>
            <div className="flex items-center justify-center mt-2 text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12% vs yesterday
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Clock className="w-5 h-5 text-purple-600" />
              <span className="text-sm text-muted-foreground">Peak Hour</span>
            </div>
            <div className="text-lg font-medium text-purple-600">
              {peakHour.hour}
            </div>
            <div className="text-sm text-muted-foreground">
              {peakHour.count.toLocaleString()} impressions
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5" />
            <span>Live Activity Feed</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-40 overflow-y-auto">
            {[
              { time: '14:32:15', event: '8 new impressions detected', type: 'normal' },
              { time: '14:32:08', event: 'Peak traffic period started', type: 'important' },
              { time: '14:31:45', event: '12 new impressions detected', type: 'normal' },
              { time: '14:31:30', event: 'High engagement area active', type: 'positive' },
              { time: '14:31:12', event: '6 new impressions detected', type: 'normal' },
              { time: '14:30:58', event: 'Geofence boundary optimized', type: 'info' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{activity.time}</span>
                <span className={
                  activity.type === 'important' ? 'text-orange-600' :
                  activity.type === 'positive' ? 'text-green-600' :
                  activity.type === 'info' ? 'text-blue-600' :
                  'text-foreground'
                }>
                  {activity.event}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Compliance */}
      <Card className="border-green-200 bg-green-50/50">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-green-600 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-medium text-green-900">Privacy Compliant Tracking</h4>
              <div className="text-sm text-green-800 space-y-1">
                <p>✓ Aggregated data only - no individual tracking</p>
                <p>✓ Minimum threshold: {privacyThreshold} users for display</p>
                <p>✓ No personal identifiers collected or stored</p>
                <p>✓ GDPR and local privacy law compliant</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Technical Details */}
      <Card>
        <CardHeader>
          <CardTitle>Technical Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Update Frequency:</span>
              <span className="ml-2">Every 2-3 seconds</span>
            </div>
            <div>
              <span className="text-muted-foreground">Geofence Radius:</span>
              <span className="ml-2">{geofenceRadius}m</span>
            </div>
            <div>
              <span className="text-muted-foreground">Data Source:</span>
              <span className="ml-2">GPS + WiFi + Cellular</span>
            </div>
            <div>
              <span className="text-muted-foreground">Accuracy:</span>
              <span className="ml-2">±10m (95% confidence)</span>
            </div>
          </div>
          
          <div className="pt-3 border-t">
            <h5 className="font-medium mb-2">Quality Filters Active</h5>
            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between">
                <span>Minimum dwell time</span>
                <span className="text-muted-foreground">3 seconds</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Speed filtering</span>
                <span className="text-muted-foreground">&lt;80 km/h</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Duplicate removal</span>
                <span className="text-muted-foreground">30 min window</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}