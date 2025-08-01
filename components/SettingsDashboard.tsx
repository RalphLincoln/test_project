import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner@2.0.3';
import {
  User,
  Building,
  CreditCard,
  Bell,
  Shield,
  Key,
  Users,
  Settings,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Edit,
  Save,
  X,
  Check,
  AlertTriangle,
  Crown,
  Globe,
  Mail,
  Phone,
  MapPin,
  Calendar,
  DollarSign,
  FileText,
  Download,
  Upload,
  Lock,
  Unlock,
  Star,
  Award,
  Target,
  BarChart3,
  Zap,
  Clock
} from 'lucide-react';

interface SettingsDashboardProps {
  userRole: 'media-buyer' | 'media-owner' | 'vetting-panel';
  currentUser: {
    id: string;
    name: string;
    email: string;
    company: string;
    role: string;
    isPremium?: boolean;
    premiumPlan?: 'professional' | 'enterprise';
    premiumExpires?: string;
  };
  onClose?: () => void;
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'pending' | 'suspended';
  lastActive: string;
  permissions: string[];
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'bank' | 'wallet';
  last4: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  campaignUpdates: boolean;
  billingAlerts: boolean;
  securityAlerts: boolean;
  weeklyReports: boolean;
  marketingEmails: boolean;
}

export function SettingsDashboard({ userRole, currentUser, onClose }: SettingsDashboardProps) {
  const [selectedTab, setSelectedTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showAddTeamMember, setShowAddTeamMember] = useState(false);
  const [showAddPayment, setShowAddPayment] = useState(false);

  // Mock data
  const [profileData, setProfileData] = useState({
    firstName: currentUser.name.split(' ')[0] || '',
    lastName: currentUser.name.split(' ')[1] || '',
    email: currentUser.email,
    phone: '+234-801-234-5678',
    jobTitle: userRole === 'media-buyer' ? 'Media Planning Manager' : 
              userRole === 'media-owner' ? 'Business Development Manager' : 
              'Senior Vetting Officer',
    company: currentUser.company,
    website: userRole === 'media-buyer' ? 'https://premiumadagency.com' : 
             userRole === 'media-owner' ? 'https://lagosmedia.ng' : 
             'https://apcon.gov.ng',
    address: 'Victoria Island, Lagos, Nigeria',
    timezone: 'Africa/Lagos',
    language: 'English',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
  });

  const [companyData, setCompanyData] = useState({
    name: currentUser.company,
    registrationNumber: userRole === 'media-buyer' ? 'RC-123456' : 
                       userRole === 'media-owner' ? 'RC-789012' : 
                       'GOV-001',
    taxId: userRole === 'vetting-panel' ? 'N/A (Government)' : 'TIN-987654321',
    industry: userRole === 'media-buyer' ? 'Advertising & Marketing' : 
              userRole === 'media-owner' ? 'Media & Entertainment' : 
              'Government Regulatory',
    size: userRole === 'media-buyer' ? '50-100 employees' : 
          userRole === 'media-owner' ? '20-50 employees' : 
          '100+ employees',
    founded: userRole === 'media-buyer' ? '2015' : 
             userRole === 'media-owner' ? '2010' : 
             '1988',
    description: userRole === 'media-buyer' ? 'Leading advertising agency specializing in out-of-home campaigns' : 
                 userRole === 'media-owner' ? 'Premier outdoor advertising media owner across Nigeria' : 
                 'Nigeria\'s advertising standards and practice regulatory body'
  });

  const [teamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah@company.com',
      role: userRole === 'media-buyer' ? 'Campaign Manager' : 
            userRole === 'media-owner' ? 'Operations Manager' : 
            'Vetting Specialist',
      status: 'active',
      lastActive: '2024-07-27T10:30:00Z',
      permissions: ['read', 'write', 'manage_campaigns']
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael@company.com',
      role: userRole === 'media-buyer' ? 'Creative Director' : 
            userRole === 'media-owner' ? 'Sales Manager' : 
            'Compliance Officer',
      status: 'active',
      lastActive: '2024-07-27T09:15:00Z',
      permissions: ['read', 'write']
    }
  ]);

  const [paymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      expiryMonth: 12,
      expiryYear: 2027,
      isDefault: true
    },
    {
      id: '2',
      type: 'bank',
      last4: '5678',
      isDefault: false
    }
  ]);

  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    campaignUpdates: true,
    billingAlerts: true,
    securityAlerts: true,
    weeklyReports: true,
    marketingEmails: false
  });

  const handleSaveProfile = () => {
    toast.success('Profile updated successfully');
    setIsEditing(false);
  };

  const handleNotificationToggle = (key: keyof NotificationSettings) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    toast.success('Notification preferences updated');
  };

  const getTabsForRole = () => {
    const commonTabs = [
      { id: 'profile', label: 'Profile', icon: User },
      { id: 'company', label: userRole === 'vetting-panel' ? 'Organization' : 'Company', icon: Building },
      { id: 'notifications', label: 'Notifications', icon: Bell },
      { id: 'security', label: 'Security', icon: Shield },
      { id: 'team', label: 'Team Management', icon: Users }
    ];

    const roleTabs = {
      'media-buyer': [
        { id: 'billing', label: 'Billing & Payments', icon: CreditCard },
        { id: 'preferences', label: 'Campaign Preferences', icon: Target },
        { id: 'integrations', label: 'API & Integrations', icon: Key }
      ],
      'media-owner': [
        { id: 'billing', label: 'Revenue & Payments', icon: DollarSign },
        { id: 'inventory', label: 'Inventory Settings', icon: BarChart3 },
        { id: 'bookings', label: 'Booking Preferences', icon: Calendar }
      ],
      'vetting-panel': [
        { id: 'certification', label: 'APCON Certification', icon: Award },
        { id: 'fees', label: 'Vetting Fee Structure', icon: DollarSign },
        { id: 'compliance', label: 'Compliance Settings', icon: FileText }
      ]
    };

    return [...commonTabs, ...roleTabs[userRole]];
  };

  const renderTabContent = () => {
    switch (selectedTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Personal Information</h3>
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
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center space-y-4">
                      <Avatar className="w-24 h-24">
                        <AvatarImage src={profileData.avatar} />
                        <AvatarFallback>{profileData.firstName[0]}{profileData.lastName[0]}</AvatarFallback>
                      </Avatar>
                      <div className="text-center">
                        <h4 className="font-medium">{profileData.firstName} {profileData.lastName}</h4>
                        <p className="text-sm text-muted-foreground">{profileData.jobTitle}</p>
                        <p className="text-sm text-muted-foreground">{profileData.company}</p>
                      </div>
                      {isEditing && (
                        <Button variant="outline" size="sm">
                          <Upload className="w-4 h-4 mr-2" />
                          Change Photo
                        </Button>
                      )}
                      {currentUser.isPremium && (
                        <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                          <Crown className="w-3 h-3 mr-1" />
                          Premium User
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-2">
                <Card>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={profileData.firstName}
                          onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={profileData.lastName}
                          onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={profileData.phone}
                          onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="jobTitle">Job Title</Label>
                        <Input
                          id="jobTitle"
                          value={profileData.jobTitle}
                          onChange={(e) => setProfileData(prev => ({ ...prev, jobTitle: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="website">Website</Label>
                        <Input
                          id="website"
                          value={profileData.website}
                          onChange={(e) => setProfileData(prev => ({ ...prev, website: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="address">Address</Label>
                        <Input
                          id="address"
                          value={profileData.address}
                          onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="timezone">Timezone</Label>
                        <Select value={profileData.timezone} disabled={!isEditing}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Africa/Lagos">Africa/Lagos (WAT)</SelectItem>
                            <SelectItem value="UTC">UTC</SelectItem>
                            <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="language">Language</Label>
                        <Select value={profileData.language} disabled={!isEditing}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="English">English</SelectItem>
                            <SelectItem value="Hausa">Hausa</SelectItem>
                            <SelectItem value="Yoruba">Yoruba</SelectItem>
                            <SelectItem value="Igbo">Igbo</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case 'company':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium">
              {userRole === 'vetting-panel' ? 'Organization Information' : 'Company Information'}
            </h3>
            
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="companyName">
                      {userRole === 'vetting-panel' ? 'Organization Name' : 'Company Name'}
                    </Label>
                    <Input
                      id="companyName"
                      value={companyData.name}
                      onChange={(e) => setCompanyData(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="regNumber">Registration Number</Label>
                    <Input
                      id="regNumber"
                      value={companyData.registrationNumber}
                      onChange={(e) => setCompanyData(prev => ({ ...prev, registrationNumber: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="taxId">Tax ID</Label>
                    <Input
                      id="taxId"
                      value={companyData.taxId}
                      onChange={(e) => setCompanyData(prev => ({ ...prev, taxId: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="industry">Industry</Label>
                    <Select value={companyData.industry}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Advertising & Marketing">Advertising & Marketing</SelectItem>
                        <SelectItem value="Media & Entertainment">Media & Entertainment</SelectItem>
                        <SelectItem value="Government Regulatory">Government Regulatory</SelectItem>
                        <SelectItem value="Technology">Technology</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="size">Company Size</Label>
                    <Select value={companyData.size}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10 employees">1-10 employees</SelectItem>
                        <SelectItem value="11-50 employees">11-50 employees</SelectItem>
                        <SelectItem value="51-100 employees">51-100 employees</SelectItem>
                        <SelectItem value="100+ employees">100+ employees</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="founded">Founded</Label>
                    <Input
                      id="founded"
                      value={companyData.founded}
                      onChange={(e) => setCompanyData(prev => ({ ...prev, founded: e.target.value }))}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={companyData.description}
                      onChange={(e) => setCompanyData(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                    />
                  </div>
                </div>
                
                <div className="mt-6">
                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Save Company Information
                  </Button>
                </div>
              </CardContent>
            </Card>

            {userRole === 'vetting-panel' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5" />
                    <span>APCON Certification Status</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-green-900">Verified APCON Panel</h4>
                        <p className="text-sm text-green-700">Certificate ID: APCON-2024-VP-001</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      Valid until Dec 2024
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium">Notification Preferences</h3>
            
            <Card>
              <CardHeader>
                <CardTitle>Communication Channels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                  </div>
                  <Switch
                    checked={notifications.emailNotifications}
                    onCheckedChange={() => handleNotificationToggle('emailNotifications')}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>SMS Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive notifications via SMS</p>
                  </div>
                  <Switch
                    checked={notifications.smsNotifications}
                    onCheckedChange={() => handleNotificationToggle('smsNotifications')}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">Browser push notifications</p>
                  </div>
                  <Switch
                    checked={notifications.pushNotifications}
                    onCheckedChange={() => handleNotificationToggle('pushNotifications')}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Content Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Campaign Updates</Label>
                    <p className="text-sm text-muted-foreground">
                      {userRole === 'media-buyer' ? 'Campaign status and performance updates' :
                       userRole === 'media-owner' ? 'Booking and campaign notifications' :
                       'Vetting status and compliance updates'}
                    </p>
                  </div>
                  <Switch
                    checked={notifications.campaignUpdates}
                    onCheckedChange={() => handleNotificationToggle('campaignUpdates')}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Billing Alerts</Label>
                    <p className="text-sm text-muted-foreground">Payment and billing notifications</p>
                  </div>
                  <Switch
                    checked={notifications.billingAlerts}
                    onCheckedChange={() => handleNotificationToggle('billingAlerts')}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Security Alerts</Label>
                    <p className="text-sm text-muted-foreground">Account security and login notifications</p>
                  </div>
                  <Switch
                    checked={notifications.securityAlerts}
                    onCheckedChange={() => handleNotificationToggle('securityAlerts')}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Weekly Reports</Label>
                    <p className="text-sm text-muted-foreground">Weekly performance and activity summaries</p>
                  </div>
                  <Switch
                    checked={notifications.weeklyReports}
                    onCheckedChange={() => handleNotificationToggle('weeklyReports')}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Marketing Emails</Label>
                    <p className="text-sm text-muted-foreground">Product updates and promotional content</p>
                  </div>
                  <Switch
                    checked={notifications.marketingEmails}
                    onCheckedChange={() => handleNotificationToggle('marketingEmails')}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium">Security Settings</h3>
            
            <Card>
              <CardHeader>
                <CardTitle>Password & Authentication</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <div className="relative">
                      <Input
                        id="currentPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter current password"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      placeholder="Enter new password"
                    />
                  </div>
                </div>
                <Button>Update Password</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Two-Factor Authentication</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Enable 2FA</h4>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                  </div>
                  <Button variant="outline">
                    <Shield className="w-4 h-4 mr-2" />
                    Setup 2FA
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div>
                        <h4 className="font-medium">Current Session</h4>
                        <p className="text-sm text-muted-foreground">Lagos, Nigeria • Chrome on Windows</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                      <div>
                        <h4 className="font-medium">Mobile Session</h4>
                        <p className="text-sm text-muted-foreground">Lagos, Nigeria • Safari on iPhone</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Revoke
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'team':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Team Management</h3>
              <Dialog open={showAddTeamMember} onOpenChange={setShowAddTeamMember}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Team Member
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Invite Team Member</DialogTitle>
                    <DialogDescription>
                      Send an invitation to add a new team member to your organization. They will receive an email with instructions to join.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="memberEmail">Email Address</Label>
                      <Input id="memberEmail" type="email" placeholder="Enter email address" />
                    </div>
                    <div>
                      <Label htmlFor="memberRole">Role</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Administrator</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                          <SelectItem value="editor">Editor</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex space-x-2">
                      <Button onClick={() => setShowAddTeamMember(false)} className="flex-1">
                        Send Invitation
                      </Button>
                      <Button variant="outline" onClick={() => setShowAddTeamMember(false)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{member.name}</h4>
                          <p className="text-sm text-muted-foreground">{member.email}</p>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={member.status === 'active' ? 'default' : 'secondary'}>
                          {member.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'billing':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium">
              {userRole === 'media-buyer' ? 'Billing & Payments' :
               userRole === 'media-owner' ? 'Revenue & Payments' :
               'Vetting Fee Structure'}
            </h3>
            
            {userRole === 'media-buyer' && currentUser.isPremium && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Crown className="w-5 h-5 text-purple-600" />
                    <span>Premium Subscription</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
                    <div>
                      <h4 className="font-medium text-purple-900">
                        {currentUser.premiumPlan === 'professional' ? 'Professional Plan' : 'Enterprise Plan'}
                      </h4>
                      <p className="text-sm text-purple-700">
                        {currentUser.premiumExpires && `Expires on ${new Date(currentUser.premiumExpires).toLocaleDateString()}`}
                      </p>
                    </div>
                    <Button variant="outline">Manage Subscription</Button>
                  </div>
                </CardContent>
              </Card>
            )}
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Payment Methods</span>
                  <Dialog open={showAddPayment} onOpenChange={setShowAddPayment}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Payment Method
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Payment Method</DialogTitle>
                        <DialogDescription>
                          Add a new payment method to your account. This will be used for billing and subscription payments.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label>Payment Type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select payment type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="card">Credit/Debit Card</SelectItem>
                              <SelectItem value="bank">Bank Account</SelectItem>
                              <SelectItem value="wallet">Digital Wallet</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex space-x-2">
                          <Button onClick={() => setShowAddPayment(false)} className="flex-1">
                            Add Payment Method
                          </Button>
                          <Button variant="outline" onClick={() => setShowAddPayment(false)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentMethods.map((method) => (
                    <div key={method.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                          <CreditCard className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-medium">
                            {method.type === 'card' ? `${method.brand} ****${method.last4}` :
                             method.type === 'bank' ? `Bank Account ****${method.last4}` :
                             `Digital Wallet ****${method.last4}`}
                          </h4>
                          {method.expiryMonth && method.expiryYear && (
                            <p className="text-sm text-muted-foreground">
                              Expires {method.expiryMonth.toString().padStart(2, '0')}/{method.expiryYear}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {method.isDefault && (
                          <Badge variant="secondary">Default</Badge>
                        )}
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Billing History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">July 2024 - Campaign Spend</h4>
                      <p className="text-sm text-muted-foreground">Invoice #INV-2024-001</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₦2,450,000</p>
                      <Badge className="mt-1">Paid</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      // Role-specific tabs
      case 'preferences':
        if (userRole === 'media-buyer') {
          return (
            <div className="space-y-6">
              <h3 className="text-lg font-medium">Campaign Preferences</h3>
              
              <Card>
                <CardHeader>
                  <CardTitle>Default Campaign Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Default Campaign Duration</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="7">7 days</SelectItem>
                          <SelectItem value="14">14 days</SelectItem>
                          <SelectItem value="30">30 days</SelectItem>
                          <SelectItem value="90">90 days</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Default Budget Range</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="small">₦100K - ₦500K</SelectItem>
                          <SelectItem value="medium">₦500K - ₦2M</SelectItem>
                          <SelectItem value="large">₦2M - ₦10M</SelectItem>
                          <SelectItem value="enterprise">₦10M+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
        }
        break;

      case 'integrations':
        if (userRole === 'media-buyer') {
          return (
            <div className="space-y-6">
              <h3 className="text-lg font-medium">API & Integrations</h3>
              
              <Card>
                <CardHeader>
                  <CardTitle>API Keys</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Alert>
                      <Key className="w-4 h-4" />
                      <AlertDescription>
                        Keep your API keys secure. Don't share them publicly or commit them to version control.
                      </AlertDescription>
                    </Alert>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">Production API Key</h4>
                          <p className="text-sm text-muted-foreground font-mono">fb_live_**********************</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            Reveal
                          </Button>
                          <Button variant="outline" size="sm">
                            <Key className="w-4 h-4 mr-2" />
                            Regenerate
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
        }
        break;

      default:
        return null;
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-medium">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account settings and preferences
          </p>
        </div>
        {onClose && (
          <Button variant="outline" onClick={onClose}>
            <X className="w-4 h-4 mr-2" />
            Close
          </Button>
        )}
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid grid-cols-3 lg:grid-cols-6 xl:grid-cols-8 w-full mb-6">
          {getTabsForRole().map((tab) => {
            const Icon = tab.icon;
            return (
              <TabsTrigger key={tab.id} value={tab.id} className="flex items-center space-x-2">
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        <div className="space-y-6">
          {getTabsForRole().map((tab) => (
            <TabsContent key={tab.id} value={tab.id}>
              {renderTabContent()}
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  );
}