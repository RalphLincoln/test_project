import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';
import {
  Bell,
  BellRing,
  Check,
  CheckCheck,
  Trash2,
  Search,
  Filter,
  Settings,
  X,
  Eye,
  EyeOff,
  Clock,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Zap,
  Star,
  Calendar,
  DollarSign,
  Target,
  FileCheck,
  Award,
  Shield,
  BarChart3,
  Package,
  Users,
  Palette,
  CreditCard,
  Crown
} from 'lucide-react';

// Define Notification interface locally
interface Notification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info' | 'update' | 'urgent';
  title: string;
  message: string;
  category: string;
  priority: 'urgent' | 'high' | 'medium' | 'low';
  isRead: boolean;
  timestamp: string;
  actionUrl?: string;
  actionLabel?: string;
}

interface NotificationCenterProps {
  userRole: 'media-buyer' | 'media-owner' | 'vetting-panel';
  notifications?: Notification[];
  unreadCount?: number;
  onNotificationClick?: (notification: Notification) => void;
  onMarkAllRead?: () => void;
}

export function NotificationCenter({ 
  userRole, 
  notifications = [], 
  unreadCount = 0,
  onNotificationClick,
  onMarkAllRead
}: NotificationCenterProps) {
  const [selectedTab, setSelectedTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [showSettings, setShowSettings] = useState(false);
  const [isLoading] = useState(false);
  const [settings] = useState({
    emailNotifications: true,
    pushNotifications: true
  });

  const getNotificationIcon = (type: Notification['type']) => {
    const iconProps = { className: "w-4 h-4" };
    switch (type) {
      case 'success':
        return <CheckCircle {...iconProps} className="w-4 h-4 text-green-600" />;
      case 'warning':
        return <AlertTriangle {...iconProps} className="w-4 h-4 text-yellow-600" />;
      case 'error':
        return <XCircle {...iconProps} className="w-4 h-4 text-red-600" />;
      case 'info':
        return <Info {...iconProps} className="w-4 h-4 text-blue-600" />;
      case 'update':
        return <Zap {...iconProps} className="w-4 h-4 text-purple-600" />;
      case 'urgent':
        return <Star {...iconProps} className="w-4 h-4 text-red-600" />;
      default:
        return <Bell {...iconProps} className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getPriorityColor = (priority: Notification['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'low':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    const iconProps = { className: "w-3 h-3" };
    switch (category) {
      case 'campaigns':
        return <Target {...iconProps} />;
      case 'creatives':
        return <Palette {...iconProps} />;
      case 'billing':
        return <CreditCard {...iconProps} />;
      case 'premium':
        return <Crown {...iconProps} />;
      case 'bookings':
        return <Calendar {...iconProps} />;
      case 'production':
        return <Package {...iconProps} />;
      case 'finance':
        return <DollarSign {...iconProps} />;
      case 'analytics':
        return <BarChart3 {...iconProps} />;
      case 'review':
        return <FileCheck {...iconProps} />;
      case 'compliance':
        return <Shield {...iconProps} />;
      case 'certificates':
        return <Award {...iconProps} />;
      case 'reports':
        return <BarChart3 {...iconProps} />;
      case 'maintenance':
        return <Settings {...iconProps} />;
      default:
        return <Bell {...iconProps} />;
    }
  };

  const formatRelativeTime = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return time.toLocaleDateString();
  };

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = searchQuery === '' || 
                         notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTab = selectedTab === 'all' || 
                      (selectedTab === 'unread' && !notification.isRead) ||
                      (selectedTab === 'read' && notification.isRead) ||
                      notification.category === selectedTab;
    
    const matchesPriority = selectedPriority === 'all' || notification.priority === selectedPriority;
    
    return matchesSearch && matchesTab && matchesPriority;
  });

  const handleNotificationClick = (notification: Notification) => {
    if (onNotificationClick) {
      onNotificationClick(notification);
    }
    
    if (notification.actionUrl) {
      // In a real app, this would navigate to the URL
      toast.success(`Navigating to ${notification.actionLabel || 'details'}...`);
    }
  };

  const handleDeleteNotification = (e: React.MouseEvent, notificationId: string) => {
    e.stopPropagation();
    toast.success('Notification deleted');
  };

  const getNotificationsByCategory = (category: string) => {
    return notifications.filter(n => n.category === category);
  };

  const getTabsForRole = () => {
    const baseTabs = [
      { id: 'all', label: 'All', count: notifications.length },
      { id: 'unread', label: 'Unread', count: unreadCount }
    ];

    const roleTabs = {
      'media-buyer': [
        { id: 'campaigns', label: 'Campaigns', count: getNotificationsByCategory('campaigns').length },
        { id: 'creatives', label: 'Creatives', count: getNotificationsByCategory('creatives').length },
        { id: 'billing', label: 'Billing', count: getNotificationsByCategory('billing').length }
      ],
      'media-owner': [
        { id: 'bookings', label: 'Bookings', count: getNotificationsByCategory('bookings').length },
        { id: 'production', label: 'Production', count: getNotificationsByCategory('production').length },
        { id: 'finance', label: 'Finance', count: getNotificationsByCategory('finance').length }
      ],
      'vetting-panel': [
        { id: 'review', label: 'Reviews', count: getNotificationsByCategory('review').length },
        { id: 'compliance', label: 'Compliance', count: getNotificationsByCategory('compliance').length },
        { id: 'certificates', label: 'Certificates', count: getNotificationsByCategory('certificates').length }
      ]
    };

    return [...baseTabs, ...roleTabs[userRole]];
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          {unreadCount > 0 ? (
            <BellRing className="w-4 h-4" />
          ) : (
            <Bell className="w-4 h-4" />
          )}
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs"
            >
              {unreadCount > 99 ? '99+' : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96 p-0" align="end">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center space-x-2">
                <Bell className="w-4 h-4" />
                <span>Notifications</span>
                {unreadCount > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {unreadCount} unread
                  </Badge>
                )}
              </CardTitle>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => {
                      if (onMarkAllRead) {
                        onMarkAllRead();
                      }
                      toast.success('All notifications marked as read');
                    }}
                    className="text-xs"
                  >
                    <CheckCheck className="w-3 h-3 mr-1" />
                    Mark all read
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSettings(!showSettings)}
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3 h-3 text-muted-foreground" />
                <Input
                  placeholder="Search notifications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-8 text-sm"
                />
              </div>
              
              <div className="flex space-x-2">
                <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Settings Panel */}
            {showSettings && (
              <Card className="mt-3 p-3 bg-muted">
                <h4 className="text-sm font-medium mb-3">Notification Settings</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="email-notifications" className="text-xs">Email Notifications</Label>
                    <Switch
                      id="email-notifications"
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => console.log('Email notifications:', checked)}
                      className="scale-75"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="push-notifications" className="text-xs">Push Notifications</Label>
                    <Switch
                      id="push-notifications"
                      checked={settings.pushNotifications}
                      onCheckedChange={(checked) => console.log('Push notifications:', checked)}
                      className="scale-75"
                    />
                  </div>
                </div>
              </Card>
            )}
          </CardHeader>

          <CardContent className="p-0">
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList className="grid w-full grid-cols-4 rounded-none border-b">
                {getTabsForRole().slice(0, 4).map((tab) => (
                  <TabsTrigger 
                    key={tab.id} 
                    value={tab.id} 
                    className="text-xs data-[state=active]:bg-background"
                  >
                    {tab.label}
                    {tab.count > 0 && (
                      <Badge variant="secondary" className="ml-1 text-xs h-4 px-1">
                        {tab.count}
                      </Badge>
                    )}
                  </TabsTrigger>
                ))}
              </TabsList>

              {getTabsForRole().map((tab) => (
                <TabsContent key={tab.id} value={tab.id} className="m-0">
                  <ScrollArea className="h-96">
                    <div className="space-y-1 p-2">
                      {isLoading ? (
                        <div className="flex items-center justify-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                        </div>
                      ) : filteredNotifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                          <Bell className="w-12 h-12 text-muted-foreground mb-2" />
                          <h4 className="text-sm font-medium">No notifications</h4>
                          <p className="text-xs text-muted-foreground">
                            {searchQuery ? 'No notifications match your search.' : 'You\'re all caught up!'}
                          </p>
                        </div>
                      ) : (
                        filteredNotifications.map((notification, index) => (
                          <div key={notification.id}>
                            <div 
                              className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-muted/50 ${
                                !notification.isRead ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                              }`}
                              onClick={() => handleNotificationClick(notification)}
                            >
                              <div className="flex items-start space-x-3">
                                <div className="flex-shrink-0 mt-0.5">
                                  {getNotificationIcon(notification.type)}
                                </div>
                                
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                      <div className="flex items-center space-x-2 mb-1">
                                        <h4 className="text-sm font-medium truncate">
                                          {notification.title}
                                        </h4>
                                        {!notification.isRead && (
                                          <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                                        )}
                                      </div>
                                      
                                      <p className="text-xs text-muted-foreground line-clamp-2">
                                        {notification.message}
                                      </p>
                                      
                                      <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center space-x-2">
                                          <Badge 
                                            variant="outline" 
                                            className={`text-xs px-1.5 py-0.5 ${getPriorityColor(notification.priority)}`}
                                          >
                                            {notification.priority}
                                          </Badge>
                                          
                                          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                            {getCategoryIcon(notification.category)}
                                            <span className="capitalize">{notification.category}</span>
                                          </div>
                                        </div>
                                        
                                        <div className="flex items-center space-x-1">
                                          <span className="text-xs text-muted-foreground">
                                            {formatRelativeTime(notification.timestamp)}
                                          </span>
                                          
                                          <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={(e) => handleDeleteNotification(e, notification.id)}
                                            className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 hover:bg-red-100"
                                          >
                                            <Trash2 className="w-3 h-3 text-red-500" />
                                          </Button>
                                        </div>
                                      </div>
                                      
                                      {notification.actionLabel && (
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          className="mt-2 h-6 text-xs"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleNotificationClick(notification);
                                          }}
                                        >
                                          {notification.actionLabel}
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            {index < filteredNotifications.length - 1 && (
                              <Separator className="my-1" />
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </ScrollArea>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}