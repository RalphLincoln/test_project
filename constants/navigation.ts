import { 
  LayoutDashboard, 
  MapPin, 
  Users, 
  Megaphone, 
  ShoppingCart, 
  Image as ImageIcon, 
  FileText, 
  User,
  Palette,
  CreditCard
} from 'lucide-react';

export const mediaBuyerTabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'location', label: 'Location', icon: MapPin },
  { id: 'audience', label: 'Audience', icon: Users },
  { id: 'campaign', label: 'Campaign', icon: Megaphone },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'creative', label: 'Creative', icon: ImageIcon },
  { id: 'reports', label: 'Reports', icon: FileText },
];

export const mediaOwnerTabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'inventory', label: 'Inventory', icon: ShoppingCart },
  { id: 'bookings', label: 'Bookings', icon: FileText },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
  { id: 'analytics', label: 'Analytics', icon: LayoutDashboard },
  { id: 'finance', label: 'Finance', icon: CreditCard },
];

export const profileTab = { id: 'profile', label: 'Profile', icon: User };

export const getTabsForAccountType = (accountType: 'media-buyer' | 'media-owner') => {
  return accountType === 'media-buyer' ? [...mediaBuyerTabs, profileTab] : [...mediaOwnerTabs, profileTab];
};

export const STORAGE_KEYS = {
  MEDIA_INVENTORY: 'flashboard_media_inventory',
  ORDERS: 'flashboard_orders',
  CAMPAIGNS: 'flashboard_campaigns',
  PROJECTS: 'flashboard_projects'
};