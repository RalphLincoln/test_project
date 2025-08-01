import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { useOrderSynchronization } from '../hooks/useOrderSynchronization';
import { useSharedData } from '../hooks/useSharedData';
import { 
  User, Settings, CreditCard, Shield, Bell, Globe, 
  Camera, Edit, Save, Building, Users, BarChart3,
  RefreshCw, Check, Crown, Target, Package, Calendar,
  DollarSign, Award, FileCheck, MapPin, TrendingUp,
  Clock, Star, Archive, AlertCircle, Zap, Eye,
  Activity, ChevronRight, ShoppingCart
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

type UserRole = 'media-buyer' | 'media-owner' | 'vetting-panel';

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: UserRole;
  isPremium?: boolean;
  premiumPlan?: 'professional' | 'enterprise';
  premiumExpires?: string;
}

interface ProfileDashboardProps {
  currentUser?: CurrentUser;
  userRole?: UserRole;
}

export function ProfileDashboard({ 
  currentUser = {
    id: 'USER-001',
    name: 'John Doe',
    email: 'john.doe@example.com',
    company: 'Example Company',
    role: 'media-buyer'
  }, 
  userRole = 'media-buyer' 
}: ProfileDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  
  // Get orders for current user
  const { getOrdersForCurrentUser } = useOrderSynchronization(currentUser);
  const { getAvailableMediaSpaces } = useSharedData();
  const userOrders = getOrdersForCurrentUser() || [];
  
  // Form state for profile editing
  const [profileData, setProfileData] = useState({
    firstName: currentUser.name.split(' ')[0] || 'John',
    lastName: currentUser.name.split(' ')[1] || 'Doe',
    email: currentUser.email,
    phone: getPhoneForRole(userRole),
    company: currentUser.company,
    website: getWebsiteForRole(userRole),
    bio: getBioForRole(userRole),
    jobTitle: getJobTitleForRole(userRole),
    location: getLocationForRole(userRole),
    avatar: getAvatarForRole(userRole)
  });

  // Settings state
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    marketingEmails: true,
    weeklyReports: true,
    campaignAlerts: true,
    twoFactorAuth: false,
    publicProfile: true,
    analyticsSharing: false
  });

  function getPhoneForRole(role: UserRole): string {
    switch (role) {
      case 'media-buyer':
        return '+1 (555) 123-4567';
      case 'media-owner':
        return '+234 801 234 5678';
      case 'vetting-panel':
        return '+234 9 461 4000';
      default:
        return '+1 (555) 123-4567';
    }
  }

  function getWebsiteForRole(role: UserRole): string {
    switch (role) {
      case 'media-buyer':
        return 'https://premiumadagency.com';
      case 'media-owner':
        return 'https://lagosmedianetworks.ng';
      case 'vetting-panel':
        return 'https://apcon.gov.ng';
      default:
        return 'https://example.com';
    }
  }

  function getBioForRole(role: UserRole): string {
    switch (role) {
      case 'media-buyer':
        return 'Experienced media buyer specializing in outdoor advertising and digital campaigns. Expert in audience targeting, campaign optimization, and ROI maximization.';
      case 'media-owner':
        return 'Leading media owner in Lagos with a portfolio of premium outdoor advertising spaces. Committed to providing high-quality media solutions for brands.';
      case 'vetting-panel':
        return 'APCON certified advertising standards professional with 15+ years experience in regulatory compliance and creative review. Ensuring advertising standards across Nigeria.';
      default:
        return 'Professional in the advertising industry.';
    }
  }

  function getJobTitleForRole(role: UserRole): string {
    switch (role) {
      case 'media-buyer':
        return 'Senior Media Buyer';
      case 'media-owner':
        return 'CEO & Founder';
      case 'vetting-panel':
        return 'Senior Vetting Officer';
      default:
        return 'Professional';
    }
  }

  function getLocationForRole(role: UserRole): string {
    switch (role) {
      case 'media-buyer':
        return 'New York, NY';
      case 'media-owner':
        return 'Lagos, Nigeria';
      case 'vetting-panel':
        return 'Abuja, Nigeria';
      default:
        return 'Location';
    }
  }

  function getAvatarForRole(role: UserRole): string {
    switch (role) {
      case 'media-buyer':
        return 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face';
      case 'media-owner':
        return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face';
      case 'vetting-panel':
        return 'https://images.unsplash.com/photo-1494790108755-2616b612b137?w=100&h=100&fit=crop&crop=face';
      default:
        return 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face';
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSettingChange = (setting: string, value: boolean) => {
    setSettings(prev => ({ ...prev, [setting]: value }));
    toast.success(`${setting.replace(/([A-Z])/g, ' $1').toLowerCase()} ${value ? 'enabled' : 'disabled'}`);
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    toast.success('Profile updated successfully');
  };

  const getAccountStats = () => {
    if (userRole === 'media-buyer') {
      const recentOrders = userOrders.length > 0 
        ? userOrders.slice(0, 3).map(order => ({
            id: order.id || 'unknown',
            title: order.mediaSpace?.title || order.title || 'Media Space Order',
            status: order.status || 'pending',
            amount: order.pricing?.total || order.amount || 0,
            date: order.createdAt || order.date || new Date().toISOString().split('T')[0]
          }))
        : [
            { id: '1', title: 'Premium Billboard - Victoria Island', status: 'completed', amount: 150000, date: '2024-01-20' },
            { id: '2', title: 'Highway Digital Display', status: 'active', amount: 200000, date: '2024-01-18' },
            { id: '3', title: 'Transit Advertising Package', status: 'pending', amount: 75000, date: '2024-01-15' }
          ];

      return {
        primary: { label: 'Active Orders', value: userOrders.length.toString(), icon: ShoppingCart },
        secondary: { label: 'Total Spend', value: '₦2.4M', icon: CreditCard },
        tertiary: { label: 'Campaigns', value: '12', icon: Target },
        quaternary: { label: 'Impressions', value: '2.4M', icon: Eye },
        recent: recentOrders
      };
    } else if (userRole === 'media-owner') {
      const allSpaces = getAvailableMediaSpaces();
      const ownedSpaces = allSpaces.filter(space => space.owner?.id === currentUser.id);
      
      const recentBookings = userOrders.length > 0 
        ? userOrders.slice(0, 3).map(order => ({
            id: order.id || 'unknown',
            title: `Booking: ${order.mediaSpace?.title || order.title || 'Media Space'}`,
            status: order.status || 'pending',
            amount: order.pricing?.total || order.amount || 0,
            date: order.createdAt || order.date || new Date().toISOString().split('T')[0]
          }))
        : [
            { id: '1', title: 'Booking: Premium Billboard Lagos', status: 'active', amount: 180000, date: '2024-01-19' },
            { id: '2', title: 'Booking: Digital Display Ikeja', status: 'completed', amount: 250000, date: '2024-01-17' },
            { id: '3', title: 'Booking: Highway Banner Lekki', status: 'pending', amount: 120000, date: '2024-01-16' }
          ];

      return {
        primary: { label: 'Media Spaces', value: ownedSpaces.length.toString(), icon: Package },
        secondary: { label: 'Monthly Revenue', value: '₦3.2M', icon: DollarSign },
        tertiary: { label: 'Bookings', value: userOrders.length.toString(), icon: Calendar },
        quaternary: { label: 'Fill Rate', value: '87%', icon: TrendingUp },
        recent: recentBookings
      };
    } else {
      return {
        primary: { label: 'Reviews Completed', value: '247', icon: FileCheck },
        secondary: { label: 'Certificates Issued', value: '89', icon: Award },
        tertiary: { label: 'Compliance Rate', value: '94%', icon: Shield },
        quaternary: { label: 'Pending Reviews', value: '12', icon: Clock },
        recent: [
          { id: '1', title: 'Coca-Cola Summer Campaign', status: 'approved', amount: 50000, date: '2024-01-15' },
          { id: '2', title: 'MTN Data Promo', status: 'pending', amount: 35000, date: '2024-01-14' },
          { id: '3', title: 'First Bank Security Ad', status: 'approved', amount: 75000, date: '2024-01-13' }
        ]
      };
    }
  };

  const stats = getAccountStats();

  const getRoleSpecificTabs = () => {
    const baseTabs = [
      { id: 'overview', label: 'Overview', icon: User },
      { id: 'profile', label: 'Profile', icon: Edit },
      { id: 'settings', label: 'Settings', icon: Settings },
      { id: 'security', label: 'Security', icon: Shield }
    ];

    if (userRole === 'media-buyer') {
      return [
        ...baseTabs.slice(0, 2),
        { id: 'premium', label: 'Premium', icon: Crown },
        ...baseTabs.slice(2)
      ];
    } else if (userRole === 'media-owner') {
      return [
        ...baseTabs.slice(0, 2),
        { id: 'business', label: 'Business', icon: Building },
        ...baseTabs.slice(2)
      ];
    } else {
      return [
        ...baseTabs.slice(0, 2),
        { id: 'credentials', label: 'Credentials', icon: Award },
        ...baseTabs.slice(2)
      ];
    }
  };

  const getActivityFeed = () => {
    if (userRole === 'media-buyer') {
      const baseActivity = [
        { icon: ShoppingCart, text: 'Completed order for Premium Billboard', time: '2 hours ago', type: 'success' },
        { icon: Target, text: 'Launched "Summer Campaign 2024"', time: '1 day ago', type: 'info' },
        { icon: CreditCard, text: 'Payment processed for highway billboard', time: '2 days ago', type: 'success' },
        { icon: Eye, text: 'Viewed analytics for Victoria Island campaign', time: '3 days ago', type: 'neutral' }
      ];

      // Add dynamic activity based on recent orders if available
      if (userOrders.length > 0) {
        const recentOrder = userOrders[0];
        const orderTitle = recentOrder.mediaSpace?.title || recentOrder.title || 'Media Space';
        baseActivity.unshift({
          icon: ShoppingCart,
          text: `Recent order: ${orderTitle}`,
          time: 'Just now',
          type: 'success'
        });
      }

      return baseActivity.slice(0, 4);
    } else if (userRole === 'media-owner') {
      const baseActivity = [
        { icon: Calendar, text: 'New booking request received', time: '1 hour ago', type: 'info' },
        { icon: Package, text: 'Added new billboard to inventory', time: '4 hours ago', type: 'success' },
        { icon: DollarSign, text: 'Monthly payout processed', time: '1 day ago', type: 'success' },
        { icon: Users, text: 'Campaign installation completed', time: '2 days ago', type: 'neutral' }
      ];

      // Add dynamic activity based on recent bookings if available
      if (userOrders.length > 0) {
        const recentBooking = userOrders[0];
        const bookingTitle = recentBooking.mediaSpace?.title || recentBooking.title || 'Media Space';
        baseActivity.unshift({
          icon: Calendar,
          text: `New booking: ${bookingTitle}`,
          time: 'Just now',
          type: 'info'
        });
      }

      return baseActivity.slice(0, 4);
    } else {
      return [
        { icon: FileCheck, text: 'Approved Dangote Cement campaign', time: '30 minutes ago', type: 'success' },
        { icon: AlertCircle, text: 'Flagged inappropriate content for review', time: '2 hours ago', type: 'warning' },
        { icon: Award, text: 'Issued compliance certificate', time: '4 hours ago', type: 'success' },
        { icon: Shield, text: 'Conducted quarterly audit review', time: '1 day ago', type: 'neutral' }
      ];
    }
  };

  const getRoleDisplayName = () => {
    switch (userRole) {
      case 'media-buyer':
        return 'Media Buyer';
      case 'media-owner':
        return 'Media Owner';
      case 'vetting-panel':
        return 'ASP (APCON)';
      default:
        return 'User';
    }
  };

  const getRoleBadgeColor = () => {
    switch (userRole) {
      case 'media-buyer':
        return currentUser.isPremium ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white' : 'bg-green-100 text-green-800';
      case 'media-owner':
        return 'bg-blue-100 text-blue-800';
      case 'vetting-panel':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Profile</h1>
          <p className="text-muted-foreground">
            Manage your {getRoleDisplayName().toLowerCase()} account and preferences
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className={getRoleBadgeColor()}>
            {userRole === 'media-buyer' && currentUser.isPremium && <Crown className="w-3 h-3 mr-1" />}
            {userRole === 'vetting-panel' && <Shield className="w-3 h-3 mr-1" />}
            {getRoleDisplayName()}
            {userRole === 'media-buyer' && currentUser.isPremium && (
              <span className="ml-1">
                {currentUser.premiumPlan === 'professional' ? 'Pro' : 'Enterprise'}
              </span>
            )}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Profile Summary Card */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardContent className="p-6 text-center">
              <div className="relative mb-4">
                <Avatar className="w-24 h-24 mx-auto">
                  <AvatarImage src={profileData.avatar} />
                  <AvatarFallback>
                    {profileData.firstName.charAt(0)}{profileData.lastName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-1/2"
                  onClick={() => toast.info('Photo upload feature coming soon')}
                >
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              
              <h3 className="text-lg">{profileData.firstName} {profileData.lastName}</h3>
              <p className="text-sm text-muted-foreground mb-1">{profileData.jobTitle}</p>
              <p className="text-sm text-muted-foreground mb-1">{profileData.company}</p>
              <p className="text-sm text-muted-foreground mb-4">{profileData.location}</p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center justify-center mb-1">
                    <stats.primary.icon className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-medium">{stats.primary.value}</div>
                  <div className="text-xs text-muted-foreground">{stats.primary.label}</div>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center justify-center mb-1">
                    <stats.secondary.icon className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-medium">{stats.secondary.value}</div>
                  <div className="text-xs text-muted-foreground">{stats.secondary.label}</div>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center justify-center mb-1">
                    <stats.tertiary.icon className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-medium">{stats.tertiary.value}</div>
                  <div className="text-xs text-muted-foreground">{stats.tertiary.label}</div>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center justify-center mb-1">
                    <stats.quaternary.icon className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-medium">{stats.quaternary.value}</div>
                  <div className="text-xs text-muted-foreground">{stats.quaternary.label}</div>
                </div>
              </div>

              {/* Recent Activity Preview */}
              <div className="mt-4 pt-4 border-t">
                <h4 className="text-sm font-medium mb-2">Recent Activity</h4>
                <div className="space-y-2">
                  {getActivityFeed().slice(0, 2).map((activity, index) => (
                    <div key={index} className="flex items-center space-x-2 text-left">
                      <activity.icon className="w-3 h-3 text-muted-foreground" />
                      <div className="text-xs text-muted-foreground truncate">{activity.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-5">
              {getRoleSpecificTabs().map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsTrigger key={tab.id} value={tab.id} className="flex items-center space-x-2">
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Account Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="w-5 h-5" />
                      <span>Account Summary</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <stats.primary.icon className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                        <div className="text-lg font-semibold">{stats.primary.value}</div>
                        <div className="text-sm text-muted-foreground">{stats.primary.label}</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <stats.secondary.icon className="w-8 h-8 mx-auto mb-2 text-green-600" />
                        <div className="text-lg font-semibold">{stats.secondary.value}</div>
                        <div className="text-sm text-muted-foreground">{stats.secondary.label}</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <stats.tertiary.icon className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                        <div className="text-lg font-semibold">{stats.tertiary.value}</div>
                        <div className="text-sm text-muted-foreground">{stats.tertiary.label}</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <stats.quaternary.icon className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                        <div className="text-lg font-semibold">{stats.quaternary.value}</div>
                        <div className="text-sm text-muted-foreground">{stats.quaternary.label}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Activity className="w-5 h-5" />
                      <span>Recent Activity</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {getActivityFeed().map((activity, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className={`p-2 rounded-full ${
                            activity.type === 'success' ? 'bg-green-100 text-green-600' :
                            activity.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                            activity.type === 'info' ? 'bg-blue-100 text-blue-600' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            <activity.icon className="w-3 h-3" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm">{activity.text}</p>
                            <p className="text-xs text-muted-foreground">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Transactions/Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Recent {userRole === 'vetting-panel' ? 'Reviews' : userRole === 'media-owner' ? 'Bookings' : 'Orders'}</span>
                    <Button variant="ghost" size="sm">
                      View All
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stats.recent.map((item: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div>
                          <p className="text-sm font-medium">{item.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(item.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge variant={item.status === 'approved' || item.status === 'completed' ? 'default' : 'secondary'}>
                            {item.status}
                          </Badge>
                          <p className="text-sm font-medium mt-1">
                            {userRole === 'vetting-panel' ? `₦${item.amount.toLocaleString()} fee` : `₦${item.amount.toLocaleString()}`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Personal Information</CardTitle>
                  <Button
                    variant={isEditing ? "default" : "outline"}
                    onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                  >
                    {isEditing ? (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </>
                    ) : (
                      <>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </>
                    )}
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={profileData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={profileData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="jobTitle">Job Title</Label>
                    <Input
                      id="jobTitle"
                      value={profileData.jobTitle}
                      onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      value={profileData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={profileData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      value={profileData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      disabled={!isEditing}
                      className="w-full h-24 px-3 py-2 border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none rounded-md"
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Role-specific tabs */}
            {userRole === 'media-buyer' && (
              <TabsContent value="premium" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Crown className="w-5 h-5" />
                      <span>Premium Status</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {currentUser.isPremium ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                          <div className="flex items-center space-x-2 mb-2">
                            <Crown className="w-5 h-5 text-purple-600" />
                            <span className="font-medium">Premium {currentUser.premiumPlan === 'professional' ? 'Professional' : 'Enterprise'}</span>
                            <Badge className="bg-green-100 text-green-800">Active</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Your premium subscription is active and includes all advanced features.
                          </p>
                          {currentUser.premiumExpires && (
                            <p className="text-sm text-muted-foreground mt-2">
                              Expires: {new Date(currentUser.premiumExpires).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-muted rounded-lg">
                            <Zap className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                            <div className="text-sm font-medium">Advanced Analytics</div>
                          </div>
                          <div className="text-center p-4 bg-muted rounded-lg">
                            <Shield className="w-6 h-6 mx-auto mb-2 text-green-600" />
                            <div className="text-sm font-medium">Priority Support</div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <Crown className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                          <h3 className="text-lg font-medium mb-2">Upgrade to Premium</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            Unlock advanced features, premium analytics, and priority support.
                          </p>
                          <Button className="bg-gradient-to-r from-purple-600 to-blue-600">
                            Upgrade Now
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            {userRole === 'media-owner' && (
              <TabsContent value="business" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Building className="w-5 h-5" />
                      <span>Business Information</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Business Registration</Label>
                        <p className="text-sm text-muted-foreground">RC 1234567</p>
                      </div>
                      <div>
                        <Label>Tax ID</Label>
                        <p className="text-sm text-muted-foreground">TIN 9876543210</p>
                      </div>
                    </div>
                    <div>
                      <Label>Business Address</Label>
                      <p className="text-sm text-muted-foreground">123 Victoria Island, Lagos, Nigeria</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <Package className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                        <div className="text-lg font-semibold">24</div>
                        <div className="text-sm text-muted-foreground">Media Locations</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <TrendingUp className="w-6 h-6 mx-auto mb-2 text-green-600" />
                        <div className="text-lg font-semibold">87%</div>
                        <div className="text-sm text-muted-foreground">Utilization Rate</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            {userRole === 'vetting-panel' && (
              <TabsContent value="credentials" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Award className="w-5 h-5" />
                      <span>Professional Credentials</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-center space-x-3">
                          <Shield className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="font-medium">APCON Certification</p>
                            <p className="text-sm text-muted-foreground">Valid until Dec 2025</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-center space-x-3">
                          <FileCheck className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="font-medium">Senior Vetting Officer</p>
                            <p className="text-sm text-muted-foreground">Level 3 Authorization</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">Certified</Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <FileCheck className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                        <div className="text-lg font-semibold">247</div>
                        <div className="text-sm text-muted-foreground">Reviews Completed</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <Award className="w-6 h-6 mx-auto mb-2 text-green-600" />
                        <div className="text-lg font-semibold">89</div>
                        <div className="text-sm text-muted-foreground">Certificates Issued</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4>Email Notifications</h4>
                      <p className="text-sm text-muted-foreground">
                        Receive important updates via email
                      </p>
                    </div>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4>Push Notifications</h4>
                      <p className="text-sm text-muted-foreground">
                        Get instant notifications on your device
                      </p>
                    </div>
                    <Switch
                      checked={settings.pushNotifications}
                      onCheckedChange={(checked) => handleSettingChange('pushNotifications', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4>Weekly Reports</h4>
                      <p className="text-sm text-muted-foreground">
                        Get weekly performance summaries
                      </p>
                    </div>
                    <Switch
                      checked={settings.weeklyReports}
                      onCheckedChange={(checked) => handleSettingChange('weeklyReports', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4>{userRole === 'vetting-panel' ? 'Review Alerts' : 'Campaign Alerts'}</h4>
                      <p className="text-sm text-muted-foreground">
                        Get notified about {userRole === 'vetting-panel' ? 'pending reviews' : 'campaign status changes'}
                      </p>
                    </div>
                    <Switch
                      checked={settings.campaignAlerts}
                      onCheckedChange={(checked) => handleSettingChange('campaignAlerts', checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4>Two-Factor Authentication</h4>
                      <p className="text-sm text-muted-foreground">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <Switch
                      checked={settings.twoFactorAuth}
                      onCheckedChange={(checked) => handleSettingChange('twoFactorAuth', checked)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Account Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Button 
                      variant="outline" 
                      onClick={() => toast.info('Password change feature coming soon')}
                    >
                      Change Password
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Update your account password
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Button 
                      variant="outline" 
                      onClick={() => toast.info('Data export feature coming soon')}
                    >
                      Export Account Data
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Download a copy of your account data
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}