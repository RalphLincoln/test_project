import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { LocationDashboard } from './components/LocationDashboard';
import { CampaignDashboard } from './components/CampaignDashboard';
import { MediaOwnerDashboard } from './components/MediaOwnerDashboard';
import { MediaOwnerInventory } from './components/MediaOwnerInventory';
import { MediaOwnerBookings } from './components/MediaOwnerBookings';
import { MediaOwnerCampaigns } from './components/MediaOwnerCampaigns';
import { MediaOwnerAnalytics } from './components/MediaOwnerAnalytics';
import { MediaOwnerFinance } from './components/MediaOwnerFinance';
import { VettingDashboard } from './components/VettingDashboard';
import { VettingReview } from './components/VettingReview';
import { VettingCertificates } from './components/VettingCertificates';
import { VettingCompliance } from './components/VettingCompliance';
import { VettingBilling } from './components/VettingBilling';
import { ProfileDashboard } from './components/ProfileDashboard';
import { ReportsDashboard } from './components/ReportsDashboard';
import { CreativesDashboard } from './components/CreativesDashboard';
import { BillingDashboard } from './components/BillingDashboard';
import { MediaSpaceOrdersDashboard } from './components/MediaSpaceOrdersDashboard';
import { BookingCart } from './components/BookingCart';
import { OrderConfirmation } from './components/OrderConfirmation';
import { PremiumUpgradeModal } from './components/PremiumUpgradeModal';
import { SettingsDashboard } from './components/SettingsDashboard';
import { NotificationCenter } from './components/NotificationCenter';
import { HistoryDashboard } from './components/HistoryDashboard';
import { useBookingCart } from './hooks/useBookingCart';
import { useOrderSynchronization } from './hooks/useOrderSynchronization';
import { SharedDataProvider } from './hooks/useSharedData';
import { useIsMobile } from './components/ui/use-mobile';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from './components/ui/sheet';
import { ScrollArea } from './components/ui/scroll-area';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { 
  LayoutDashboard, 
  MapPin, 
  Target, 
  Building2, 
  User, 
  BarChart3, 
  Palette,
  Settings,
  ChevronDown,
  Package,
  Calendar,
  DollarSign,
  FileText,
  CreditCard,
  ShoppingCart,
  Shield,
  CheckCircle,
  Award,
  FileCheck,
  Crown,
  History,
  RefreshCw,
  Menu
} from 'lucide-react';
import flashboardLogo from 'figma:asset/5b14e87fd5e26a99790c0d279668a80a42da745f.png';

type UserRole = 'media-buyer' | 'media-owner' | 'vetting-panel';
type MediaBuyerView = 'dashboard' | 'locations' | 'campaigns' | 'creatives' | 'orders' | 'billing' | 'reports' | 'history' | 'profile';
type MediaOwnerView = 'dashboard' | 'inventory' | 'bookings' | 'campaigns' | 'analytics' | 'finance' | 'reports' | 'history' | 'profile';
type VettingPanelView = 'dashboard' | 'review' | 'certificates' | 'compliance' | 'billing' | 'reports' | 'history' | 'profile';
type ActiveView = MediaBuyerView | MediaOwnerView | VettingPanelView;

// Current user context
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

function AppContent() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [userRole, setUserRole] = useState<UserRole>('media-buyer');
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);
  const [lastOrderDetails, setLastOrderDetails] = useState<any>(null);
  const [showPremiumUpgrade, setShowPremiumUpgrade] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userPremiumStatus, setUserPremiumStatus] = useState<{
    isPremium: boolean;
    plan?: 'professional' | 'enterprise';
    expires?: string;
  }>({
    isPremium: false // Default to free user
  });

  const isMobile = useIsMobile();

  // Current user simulation - in real app this would come from auth
  const getCurrentUser = (): CurrentUser => {
    switch (userRole) {
      case 'media-buyer':
        return {
          id: 'BUYER-001',
          name: 'John Smith',
          email: 'john.smith@adagency.com',
          company: 'Premium Ad Agency',
          role: 'media-buyer',
          isPremium: userPremiumStatus.isPremium,
          premiumPlan: userPremiumStatus.plan,
          premiumExpires: userPremiumStatus.expires
        };
      case 'media-owner':
        return {
          id: 'OWNER-001',
          name: 'Adebayo Ogundimu',
          email: 'adebayo@lagosmedia.ng',
          company: 'Lagos Media Networks',
          role: 'media-owner'
        };
      case 'vetting-panel':
        return {
          id: 'VETTING-001',
          name: 'Dr. Amara Okafor',
          email: 'amara.okafor@apcon.gov.ng',
          company: 'APCON Nigeria',
          role: 'vetting-panel'
        };
      default:
        return {
          id: 'BUYER-001',
          name: 'John Smith',
          email: 'john.smith@adagency.com',
          company: 'Premium Ad Agency',
          role: 'media-buyer',
          isPremium: userPremiumStatus.isPremium,
          premiumPlan: userPremiumStatus.plan,
          premiumExpires: userPremiumStatus.expires
        };
    }
  };

  const currentUser = getCurrentUser();

  // Initialize order synchronization
  const { getOrdersForCurrentUser } = useOrderSynchronization(currentUser);

  // Cart functionality
  const {
    cartItems,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    closeCart,
    toggleCart,
    getCartTotal,
    getCartItemCount,
    isInCart
  } = useBookingCart();

  // Media Buyer Navigation
  const mediaBuyerNavigation = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'locations', label: 'Location', icon: MapPin },
    { id: 'campaigns', label: 'Campaigns', icon: Target },
    { id: 'creatives', label: 'Creatives', icon: Palette },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'history', label: 'History', icon: History },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Media Owner Navigation
  const mediaOwnerNavigation = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'bookings', label: 'Media Booking', icon: Calendar },
    { id: 'campaigns', label: 'Campaign', icon: Target },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'finance', label: 'Finance', icon: DollarSign },
    { id: 'reports', label: 'Report', icon: FileText },
    { id: 'history', label: 'History', icon: History },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Ad Vetting Panel Navigation
  const vettingPanelNavigation = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'review', label: 'Ad Review', icon: FileCheck },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'compliance', label: 'Compliance', icon: Shield },
    { id: 'billing', label: 'Vetting Fees', icon: DollarSign },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'history', label: 'History', icon: History },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const getNavigationItems = () => {
    switch (userRole) {
      case 'media-buyer':
        return mediaBuyerNavigation;
      case 'media-owner':
        return mediaOwnerNavigation;
      case 'vetting-panel':
        return vettingPanelNavigation;
      default:
        return mediaBuyerNavigation;
    }
  };

  const handleRoleSwitch = () => {
    const roles: UserRole[] = ['media-buyer', 'media-owner', 'vetting-panel'];
    const currentIndex = roles.indexOf(userRole);
    const nextIndex = (currentIndex + 1) % roles.length;
    setUserRole(roles[nextIndex]);
    setActiveView('dashboard');
    setMobileMenuOpen(false); // Close mobile menu when switching roles
    
    // Clear cart when switching roles
    if (nextIndex !== 0) { // Only clear if not switching to media-buyer
      clearCart();
      closeCart();
    }

    // Show synchronization status
    const newRole = roles[nextIndex];
    const syncOrders = getOrdersForCurrentUser();
    
    if (newRole === 'media-owner' && syncOrders.length > 0) {
      toast.success('Order synchronization confirmed! 🔄', {
        description: `${syncOrders.length} order${syncOrders.length > 1 ? 's' : ''} from media buyers are visible in your bookings.`,
        icon: <RefreshCw className="w-4 h-4" />
      });
    } else if (newRole === 'media-buyer' && syncOrders.length > 0) {
      toast.success('Your orders are synced! ✅', {
        description: `${syncOrders.length} paid order${syncOrders.length > 1 ? 's' : ''} visible in your dashboard.`,
        icon: <CheckCircle className="w-4 h-4" />
      });
    }
  };

  const handleCheckout = () => {
    toast.success('Redirecting to checkout...');
    closeCart();
  };

  const handleOrderComplete = (orderId: string) => {
    const orderDetails = {
      orderId,
      items: [...cartItems],
      total: getCartTotal(),
      campaignName: 'New Campaign',
      estimatedStartDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      paymentMethod: 'Credit Card',
      billingEmail: currentUser.email
    };
    
    setLastOrderDetails(orderDetails);
    setShowOrderConfirmation(true);
    clearCart();

    // Show synchronization confirmation
    toast.success('Order synchronized across all accounts! 🎉', {
      description: 'Your order is now visible to both you and the media owners.',
      duration: 5000
    });
  };

  const handleShowUpgrade = () => {
    setShowPremiumUpgrade(true);
  };

  const handleUpgrade = (plan: 'professional' | 'enterprise') => {
    setUserPremiumStatus({
      isPremium: true,
      plan: plan,
      expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 1 year from now
    });
    
    toast.success(`Welcome to ${plan === 'professional' ? 'Professional' : 'Enterprise'}! 🎉`, {
      description: 'Your premium features are now active. Enjoy your enhanced experience!'
    });
  };

  const handleViewChange = (view: ActiveView) => {
    setActiveView(view);
    setMobileMenuOpen(false); // Close mobile menu when navigating
  };

  const renderActiveView = () => {
    if (userRole === 'media-buyer') {
      switch (activeView) {
        case 'dashboard':
          return <Dashboard userRole={userRole} />;
        case 'locations':
          return <LocationDashboard cartActions={{ addToCart: addToCart, toggleCart, isInCart }} currentUser={currentUser} onShowUpgrade={handleShowUpgrade} />;
        case 'campaigns':
          return <CampaignDashboard userRole={userRole} currentUser={currentUser} />;
        case 'creatives':
          return <CreativesDashboard />;
        case 'orders':
          return <MediaSpaceOrdersDashboard currentUser={currentUser} />;
        case 'billing':
          return <BillingDashboard />;
        case 'reports':
          return <ReportsDashboard userRole={userRole} />;
        case 'history':
          return <HistoryDashboard userRole={userRole} currentUser={currentUser} />;
        case 'profile':
          return <ProfileDashboard currentUser={currentUser} userRole={userRole} />;
        case 'settings':
          return null; // Handled separately above
        default:
          return <Dashboard />;
      }
    } else if (userRole === 'media-owner') {
      switch (activeView) {
        case 'dashboard':
          return <MediaOwnerDashboard />;
        case 'inventory':
          return <MediaOwnerInventory currentUser={currentUser} />;
        case 'bookings':
          return <MediaOwnerBookings currentUser={currentUser} />;
        case 'campaigns':
          return <MediaOwnerCampaigns currentUser={currentUser} />;
        case 'analytics':
          return <MediaOwnerAnalytics />;
        case 'finance':
          return <MediaOwnerFinance />;
        case 'reports':
          return <ReportsDashboard userRole={userRole} />;
        case 'history':
          return <HistoryDashboard userRole={userRole} currentUser={currentUser} />;
        case 'profile':
          return <ProfileDashboard currentUser={currentUser} userRole={userRole} />;
        case 'settings':
          return null; // Handled separately above
        default:
          return <MediaOwnerDashboard />;
      }
    } else {
      // Vetting Panel views
      switch (activeView) {
        case 'dashboard':
          return <VettingDashboard />;
        case 'review':
          return <VettingReview />;
        case 'certificates':
          return <VettingCertificates />;
        case 'compliance':
          return <VettingCompliance />;
        case 'billing':
          return <VettingBilling />;
        case 'reports':
          return <ReportsDashboard userRole={userRole} />;
        case 'history':
          return <HistoryDashboard userRole={userRole} currentUser={currentUser} />;
        case 'profile':
          return <ProfileDashboard currentUser={currentUser} userRole={userRole} />;
        case 'settings':
          return null; // Handled separately above
        default:
          return <VettingDashboard />;
      }
    }
  };

  const getViewTitle = () => {
    if (userRole === 'media-buyer') {
      switch (activeView) {
        case 'dashboard':
          return 'Dashboard';
        case 'locations':
          return 'Location';
        case 'campaigns':
          return 'Campaigns';
        case 'creatives':
          return 'Creative Management';
        case 'orders':
          return 'Orders Management';
        case 'billing':
          return 'Billing & Payments';
        case 'reports':
          return 'Reports & Analytics';
        case 'history':
          return 'Activity History';
        case 'profile':
          return 'Profile';
        case 'settings':
          return 'Settings';
        default:
          return 'Dashboard';
      }
    } else if (userRole === 'media-owner') {
      switch (activeView) {
        case 'dashboard':
          return 'Media Owner Dashboard';
        case 'inventory':
          return 'Media Inventory';
        case 'bookings':
          return 'Media Booking Management';
        case 'campaigns':
          return 'Campaign Management';
        case 'analytics':
          return 'Analytics';
        case 'finance':
          return 'Finance';
        case 'reports':
          return 'Reports';
        case 'history':
          return 'Operations History';
        case 'profile':
          return 'Profile';
        case 'settings':
          return 'Settings';
        default:
          return 'Media Owner Dashboard';
      }
    } else {
      switch (activeView) {
        case 'dashboard':
          return 'Vetting Panel Dashboard';
        case 'review':
          return 'Ad Creative Review';
        case 'certificates':
          return 'Vetting Certificates';
        case 'compliance':
          return 'Compliance Monitoring';
        case 'billing':
          return 'Vetting Fees & Billing';
        case 'reports':
          return 'Vetting Reports';
        case 'history':
          return 'Review History';
        case 'profile':
          return 'Profile';
        case 'settings':
          return 'Settings';
        default:
          return 'Vetting Panel Dashboard';
      }
    }
  };

  const getQuickStats = () => {
    if (userRole === 'media-buyer') {
      const userOrders = getOrdersForCurrentUser();
      return [
        { label: 'Active Orders', value: userOrders.length.toString() },
        { label: 'Cart Items', value: getCartItemCount().toString() },
        { label: 'Total Spend', value: '₦2.4M' },
        { label: 'Pending Payments', value: '3' }
      ];
    } else if (userRole === 'media-owner') {
      const userOrders = getOrdersForCurrentUser();
      return [
        { label: 'Media Spaces', value: '24' },
        { label: 'Bookings Received', value: userOrders.length.toString() },
        { label: 'Monthly Revenue', value: '₦3.2M' }
      ];
    } else {
      return [
        { label: 'Pending Reviews', value: '12' },
        { label: 'Approved Today', value: '8' },
        { label: 'Total Fees', value: '₦1.8M' }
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
        return 'Media Buyer';
    }
  };

  const getNextRole = () => {
    switch (userRole) {
      case 'media-buyer':
        return 'Media Owner';
      case 'media-owner':
        return 'ASP (APCON)';
      case 'vetting-panel':
        return 'Media Buyer';
      default:
        return 'Media Owner';
    }
  };

  // Navigation Component for both desktop sidebar and mobile drawer
  const NavigationContent = ({ onItemClick }: { onItemClick?: () => void }) => (
    <div className="space-y-2">
      {getNavigationItems().map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.id;
        
        return (
          <Button
            key={item.id}
            variant={isActive ? "default" : "ghost"}
            className="w-full justify-start h-10"
            onClick={() => {
              if (item.id === 'settings') {
                setShowSettings(true);
              } else {
                handleViewChange(item.id as ActiveView);
              }
              onItemClick?.();
            }}
          >
            <Icon className="w-4 h-4 mr-3" />
            {item.label}
            {/* Show cart count on Orders navigation for media buyers */}
            {userRole === 'media-buyer' && item.id === 'orders' && getCartItemCount() > 0 && (
              <Badge variant="secondary" className="ml-auto text-xs">
                {getCartItemCount()}
              </Badge>
            )}
            {/* Show synced orders count for relevant sections */}
            {((userRole === 'media-buyer' && item.id === 'orders') || 
              (userRole === 'media-owner' && item.id === 'bookings')) && 
              getOrdersForCurrentUser().length > 0 && (
              <Badge className="ml-auto text-xs bg-green-100 text-green-800">
                <RefreshCw className="w-3 h-3 mr-1" />
                {getOrdersForCurrentUser().length}
              </Badge>
            )}
          </Button>
        );
      })}
    </div>
  );

  // Quick Stats Component
  const QuickStatsCard = () => (
    <div className="mt-6 p-4 bg-muted rounded-lg">
      <h3 className="text-sm font-medium mb-3">Quick Stats</h3>
      <div className="space-y-2 text-xs">
        {getQuickStats().map((stat, index) => (
          <div key={index} className="flex justify-between">
            <span className="text-muted-foreground">{stat.label}</span>
            <span className="font-medium">{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );

  // Role Info Component
  const RoleInfoCard = () => {
    if (userRole === 'media-owner') {
      return (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-medium text-blue-900">Media Owner Mode</span>
          </div>
          <p className="text-xs text-blue-700 mt-1">
            Manage your media inventory and track campaigns
          </p>
          {getOrdersForCurrentUser().length > 0 && (
            <div className="mt-2 flex items-center space-x-1">
              <RefreshCw className="w-3 h-3 text-blue-600" />
              <span className="text-xs text-blue-600">
                {getOrdersForCurrentUser().length} synced order{getOrdersForCurrentUser().length > 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>
      );
    }

    if (userRole === 'media-buyer') {
      return (
        <div className={`mt-4 p-3 rounded-lg border ${
          currentUser.isPremium 
            ? 'bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200' 
            : 'bg-green-50 border-green-200'
        }`}>
          <div className="flex items-center space-x-2">
            {currentUser.isPremium ? (
              <Crown className="w-4 h-4 text-purple-600" />
            ) : (
              <Target className="w-4 h-4 text-green-600" />
            )}
            <span className={`text-xs font-medium ${
              currentUser.isPremium ? 'text-purple-900' : 'text-green-900'
            }`}>
              {currentUser.isPremium ? 'Premium Media Buyer' : 'Media Buyer Mode'}
            </span>
          </div>
          <p className={`text-xs mt-1 ${
            currentUser.isPremium ? 'text-purple-700' : 'text-green-700'
          }`}>
            {currentUser.isPremium 
              ? 'Access to premium analytics and exclusive inventory'
              : 'Create campaigns and book media spaces'
            }
          </p>
          {currentUser.isPremium && (
            <div className="mt-2 text-xs text-purple-600">
              {currentUser.premiumPlan === 'professional' ? 'Professional' : 'Enterprise'} Plan
              {currentUser.premiumExpires && (
                <span className="ml-2">• Expires {new Date(currentUser.premiumExpires).toLocaleDateString()}</span>
              )}
            </div>
          )}
          {!currentUser.isPremium && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleShowUpgrade}
              className="mt-2 w-full text-xs h-7"
            >
              <Crown className="w-3 h-3 mr-1" />
              Upgrade to Premium
            </Button>
          )}
          {getCartItemCount() > 0 && (
            <div className={`mt-2 text-xs ${
              currentUser.isPremium ? 'text-purple-600' : 'text-green-600'
            }`}>
              {getCartItemCount()} item{getCartItemCount() > 1 ? 's' : ''} in cart
            </div>
          )}
          {getOrdersForCurrentUser().length > 0 && (
            <div className="mt-2 flex items-center space-x-1">
              <RefreshCw className="w-3 h-3 text-green-600" />
              <span className="text-xs text-green-600">
                {getOrdersForCurrentUser().length} synced order{getOrdersForCurrentUser().length > 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>
      );
    }

    if (userRole === 'vetting-panel') {
      return (
        <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-medium text-purple-900">ASP Mode</span>
          </div>
          <p className="text-xs text-purple-700 mt-1">
            Review and approve advertising materials
          </p>
          <div className="mt-2 text-xs text-purple-600">
            APCON Certified Vetting Panel
          </div>
        </div>
      );
    }

    return null;
  };

  // Show settings if requested
  if (showSettings) {
    return (
      <div className="h-screen bg-background">
        <SettingsDashboard
          userRole={userRole}
          currentUser={currentUser}
          onClose={() => setShowSettings(false)}
        />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Navigation Bar */}
      <div className="h-14 md:h-16 border-b border-border bg-card flex items-center justify-between px-3 md:px-6 flex-shrink-0">
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Mobile Menu Button */}
          {isMobile && (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <SheetHeader className="px-4 py-6 border-b">
                  <div className="flex items-center space-x-2">
                    <ImageWithFallback
                      src={flashboardLogo}
                      alt="Flashboard Logo"
                      className="w-8 h-8 rounded-lg"
                    />
                    <SheetTitle className="text-base">Flashboord</SheetTitle>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-3">
                    <Badge variant="secondary" className="text-xs">
                      {getRoleDisplayName()}
                    </Badge>
                    {userRole === 'media-buyer' && currentUser.isPremium && (
                      <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs">
                        <Crown className="w-3 h-3 mr-1" />
                        {currentUser.premiumPlan === 'professional' ? 'Pro' : 'Enterprise'}
                      </Badge>
                    )}
                    {userRole === 'vetting-panel' && (
                      <Badge className="bg-blue-600 text-white text-xs">
                        <Shield className="w-3 h-3 mr-1" />
                        APCON Certified
                      </Badge>
                    )}
                    {getOrdersForCurrentUser().length > 0 && (
                      <Badge className="bg-green-100 text-green-800 text-xs">
                        <RefreshCw className="w-3 h-3 mr-1" />
                        {getOrdersForCurrentUser().length} Synced
                      </Badge>
                    )}
                  </div>
                </SheetHeader>
                <ScrollArea className="flex-1 px-4">
                  <NavigationContent onItemClick={() => setMobileMenuOpen(false)} />
                  <QuickStatsCard />
                  <RoleInfoCard />
                  <div className="pb-6"></div>
                </ScrollArea>
              </SheetContent>
            </Sheet>
          )}

          <div className="flex items-center space-x-2">
            <ImageWithFallback
              src={flashboardLogo}
              alt="Flashboard Logo"
              className="w-6 h-6 md:w-8 md:h-8 rounded-lg"
            />
            <h1 className="text-sm md:text-lg font-medium">Flashboord</h1>
          </div>
          
          {/* Desktop badges */}
          {!isMobile && (
            <>
              <Badge variant="secondary" className="text-xs">
                {getRoleDisplayName()}
              </Badge>
              
              {userRole === 'media-buyer' && currentUser.isPremium && (
                <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs">
                  <Crown className="w-3 h-3 mr-1" />
                  {currentUser.premiumPlan === 'professional' ? 'Pro' : 'Enterprise'}
                </Badge>
              )}
              
              {userRole === 'vetting-panel' && (
                <Badge className="bg-blue-600 text-white text-xs">
                  <Shield className="w-3 h-3 mr-1" />
                  APCON Certified
                </Badge>
              )}

              {/* Order Sync Status Indicator */}
              {getOrdersForCurrentUser().length > 0 && (
                <Badge className="bg-green-100 text-green-800 text-xs">
                  <RefreshCw className="w-3 h-3 mr-1" />
                  {getOrdersForCurrentUser().length} Synced
                </Badge>
              )}
            </>
          )}
        </div>

        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Premium Upgrade Button - Only for non-premium media buyers */}
          {userRole === 'media-buyer' && !currentUser.isPremium && (
            <Button
              variant="default"
              size={isMobile ? "sm" : "sm"}
              onClick={handleShowUpgrade}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              <Crown className="w-4 h-4 mr-1 md:mr-2" />
              {isMobile ? 'Pro' : 'Upgrade'}
            </Button>
          )}

          {/* Shopping Cart Button - Only for Media Buyers */}
          {userRole === 'media-buyer' && (
            <Button
              variant="outline"
              size="sm"
              onClick={toggleCart}
              className="relative"
            >
              <ShoppingCart className="w-4 h-4" />
              {getCartItemCount() > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs"
                >
                  {getCartItemCount()}
                </Badge>
              )}
            </Button>
          )}

          {/* Role Switch Button */}
          {!isMobile && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleRoleSwitch}
              className="flex items-center space-x-1"
            >
              <span className="text-xs">Switch to {getNextRole()}</span>
              <ChevronDown className="w-3 h-3" />
            </Button>
          )}

          <NotificationCenter 
            userRole={userRole} 
            notifications={[]}
            unreadCount={0}
            onNotificationClick={(notification) => {
              // Handle notification navigation - in a real app this would use router
              console.log('Navigating to:', notification.actionUrl);
            }}
            onMarkAllRead={() => {
              console.log('Marking all notifications as read');
            }}
          />

          <Button variant="ghost" size="sm" onClick={() => setShowSettings(true)}>
            <Settings className="w-4 h-4" />
          </Button>

          <Avatar className="w-6 h-6 md:w-8 md:h-8">
            <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
            <AvatarFallback className="text-xs">{currentUser.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar Navigation */}
        {!isMobile && (
          <div className="w-64 border-r border-border bg-card p-4 flex-shrink-0">
            <NavigationContent />
            <QuickStatsCard />
            <RoleInfoCard />
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Content Header */}
          <div className="h-12 md:h-16 border-b border-border bg-background flex items-center justify-between px-3 md:px-6 flex-shrink-0">
            <div className="flex items-center space-x-2 md:space-x-4">
              <h2 className="text-base md:text-lg font-medium truncate">{getViewTitle()}</h2>
              {/* Mobile role switch */}
              {isMobile && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRoleSwitch}
                  className="text-xs h-7"
                >
                  Switch
                </Button>
              )}
            </div>
            
            <div className="flex items-center space-x-2 md:space-x-4">
              {userRole === 'media-buyer' && getCartItemCount() > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleCart}
                  className="flex items-center space-x-1 md:space-x-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  {!isMobile && (
                    <>
                      <span>{getCartItemCount()} item{getCartItemCount() > 1 ? 's' : ''}</span>
                      <span className="text-muted-foreground">•</span>
                      <span>₦{getCartTotal().toLocaleString()}</span>
                    </>
                  )}
                  {isMobile && (
                    <span className="text-xs">{getCartItemCount()}</span>
                  )}
                </Button>
              )}
              {!isMobile && getOrdersForCurrentUser().length > 0 && (
                <Badge className="bg-green-100 text-green-800">
                  <RefreshCw className="w-3 h-3 mr-1" />
                  {getOrdersForCurrentUser().length} Order{getOrdersForCurrentUser().length > 1 ? 's' : ''} Synced
                </Badge>
              )}
              {!isMobile && (
                <div className="text-sm text-muted-foreground">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Dynamic Content */}
          <div className="flex-1 overflow-auto">
            {renderActiveView()}
          </div>
        </div>
      </div>

      {/* Booking Cart - Only for Media Buyers */}
      {userRole === 'media-buyer' && (
        <BookingCart
          items={cartItems}
          isOpen={isCartOpen}
          onClose={closeCart}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onCheckout={handleCheckout}
          onOrderComplete={handleOrderComplete}
          currentUser={currentUser}
        />
      )}

      {/* Order Confirmation Modal */}
      {showOrderConfirmation && lastOrderDetails && (
        <OrderConfirmation
          {...lastOrderDetails}
          onClose={() => {
            setShowOrderConfirmation(false);
            setLastOrderDetails(null);
          }}
        />
      )}

      {/* Premium Upgrade Modal */}
      <PremiumUpgradeModal
        isOpen={showPremiumUpgrade}
        onClose={() => setShowPremiumUpgrade(false)}
        onUpgrade={handleUpgrade}
      />
    </div>
  );
}

export default function App() {
  return (
    <SharedDataProvider>
      <AppContent />
    </SharedDataProvider>
  );
}