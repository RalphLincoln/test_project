import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import {
  Search,
  Download,
  Eye,
  Calendar,
  Clock,
  User,
  CreditCard,
  ShoppingCart,
  Target,
  Palette,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCcw,
  FileText,
  Award,
  Shield,
  DollarSign,
  Package,
  Activity,
  TrendingUp,
  MapPin,
  Printer,
  Wrench,
  Info,
  ExternalLink
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

interface BaseHistoryEvent {
  id: string;
  timestamp: string;
  type: string;
  title: string;
  description: string;
  status: 'success' | 'pending' | 'failed' | 'warning' | 'info';
  metadata?: Record<string, any>;
  relatedEntity?: {
    type: 'campaign' | 'creative' | 'order' | 'payment' | 'media' | 'booking' | 'review';
    id: string;
    name: string;
  };
  user?: {
    id: string;
    name: string;
    avatar?: string;
    role: string;
  };
  amount?: number;
  location?: string;
}

interface MediaBuyerHistoryEvent extends BaseHistoryEvent {
  category: 'campaign' | 'order' | 'payment' | 'creative' | 'booking' | 'system';
}

interface MediaOwnerHistoryEvent extends BaseHistoryEvent {
  category: 'booking' | 'production' | 'revenue' | 'maintenance' | 'inventory' | 'system';
}

interface VettingHistoryEvent extends BaseHistoryEvent {
  category: 'review' | 'approval' | 'compliance' | 'certificate' | 'billing' | 'system';
}

type HistoryEvent = MediaBuyerHistoryEvent | MediaOwnerHistoryEvent | VettingHistoryEvent;

// Mock data for Media Buyer history
const mediaBuyerHistory: MediaBuyerHistoryEvent[] = [
  {
    id: 'MB-001',
    timestamp: '2024-01-27T14:30:00Z',
    type: 'campaign_launched',
    title: 'Campaign Launched Successfully',
    description: 'Tesla Model Y Launch campaign has been launched and is now live across 5 media spaces.',
    status: 'success',
    category: 'campaign',
    relatedEntity: {
      type: 'campaign',
      id: 'CMP-001',
      name: 'Tesla Model Y Launch'
    },
    amount: 850000,
    location: 'Lagos, Abuja, Port Harcourt',
    user: {
      id: 'USER-001',
      name: 'John Smith',
      role: 'Campaign Manager'
    }
  },
  {
    id: 'MB-002',
    timestamp: '2024-01-27T12:15:00Z',
    type: 'creative_approved',
    title: 'Creative Assets Approved',
    description: 'All 3 creative variants for Nike Air Max campaign have been approved by APCON.',
    status: 'success',
    category: 'creative',
    relatedEntity: {
      type: 'creative',
      id: 'CRE-002',
      name: 'Nike Air Max Summer Campaign'
    },
    user: {
      id: 'APCON-001',
      name: 'Dr. Amara Okafor',
      role: 'APCON Reviewer'
    }
  },
  {
    id: 'MB-003',
    timestamp: '2024-01-27T10:45:00Z',
    type: 'payment_processed',
    title: 'Payment Processed',
    description: 'Payment of ₦450,000 for Victoria Island Billboard has been successfully processed.',
    status: 'success',
    category: 'payment',
    relatedEntity: {
      type: 'payment',
      id: 'PAY-001',
      name: 'Victoria Island Billboard Payment'
    },
    amount: 450000,
    user: {
      id: 'USER-001',
      name: 'John Smith',
      role: 'Account Manager'
    }
  },
  {
    id: 'MB-004',
    timestamp: '2024-01-27T09:20:00Z',
    type: 'order_placed',
    title: 'Media Space Order Placed',
    description: 'Order placed for 2 digital billboards in Lekki and Allen Avenue for Samsung Galaxy campaign.',
    status: 'success',
    category: 'order',
    relatedEntity: {
      type: 'order',
      id: 'ORD-004',
      name: 'Samsung Galaxy Media Order'
    },
    amount: 1200000,
    location: 'Lekki, Allen Avenue'
  },
  {
    id: 'MB-005',
    timestamp: '2024-01-26T16:30:00Z',
    type: 'creative_rejected',
    title: 'Creative Assets Rejected',
    description: 'MTN 5G campaign creative was rejected due to compliance issues. Revision required.',
    status: 'failed',
    category: 'creative',
    relatedEntity: {
      type: 'creative',
      id: 'CRE-005',
      name: 'MTN 5G Launch Campaign'
    },
    user: {
      id: 'APCON-002',
      name: 'Prof. Chike Okonkwo',
      role: 'Senior Reviewer'
    }
  },
  {
    id: 'MB-006',
    timestamp: '2024-01-26T14:15:00Z',
    type: 'booking_confirmed',
    title: 'Booking Confirmed',
    description: 'Marina Business District LED display booking confirmed for Coca-Cola Summer campaign.',
    status: 'success',
    category: 'booking',
    relatedEntity: {
      type: 'booking',
      id: 'BKG-003',
      name: 'Marina LED Display Booking'
    },
    amount: 680000,
    location: 'Marina Business District'
  }
];

// Mock data for Media Owner history
const mediaOwnerHistory: MediaOwnerHistoryEvent[] = [
  {
    id: 'MO-001',
    timestamp: '2024-01-27T15:45:00Z',
    type: 'booking_received',
    title: 'New Booking Received',
    description: 'Received new booking request for Lekki-Ikoyi Link Bridge billboard from Premium Ad Agency.',
    status: 'pending',
    category: 'booking',
    relatedEntity: {
      type: 'booking',
      id: 'BKG-006',
      name: 'Lekki-Ikoyi Link Bridge Booking'
    },
    amount: 950000,
    location: 'Lekki-Ikoyi Link Bridge',
    user: {
      id: 'BUYER-002',
      name: 'Sarah Johnson',
      role: 'Media Buyer'
    }
  },
  {
    id: 'MO-002',
    timestamp: '2024-01-27T13:20:00Z',
    type: 'production_completed',
    title: 'Production Completed',
    description: 'Tesla Model Y campaign materials have been printed and installed successfully.',
    status: 'success',
    category: 'production',
    relatedEntity: {
      type: 'campaign',
      id: 'CMP-001',
      name: 'Tesla Model Y Launch'
    },
    location: 'Victoria Island Central',
    user: {
      id: 'TECH-001',
      name: 'Ibrahim Adebayo',
      role: 'Installation Technician'
    }
  },
  {
    id: 'MO-003',
    timestamp: '2024-01-27T11:30:00Z',
    type: 'revenue_received',
    title: 'Revenue Payment Received',
    description: 'Received payment of ₦750,000 for Allen Avenue billboard campaign completion.',
    status: 'success',
    category: 'revenue',
    relatedEntity: {
      type: 'payment',
      id: 'REV-003',
      name: 'Allen Avenue Revenue'
    },
    amount: 750000,
    location: 'Allen Avenue Junction'
  },
  {
    id: 'MO-004',
    timestamp: '2024-01-27T09:15:00Z',
    type: 'maintenance_scheduled',
    title: 'Maintenance Scheduled',
    description: 'Scheduled maintenance for Marina LED display due to weather damage reports.',
    status: 'warning',
    category: 'maintenance',
    relatedEntity: {
      type: 'media',
      id: 'MED-004',
      name: 'Marina LED Display'
    },
    location: 'Marina Business District',
    user: {
      id: 'TECH-002',
      name: 'Funmi Ogundimu',
      role: 'Maintenance Supervisor'
    }
  },
  {
    id: 'MO-005',
    timestamp: '2024-01-26T17:45:00Z',
    type: 'inventory_added',
    title: 'New Media Space Added',
    description: 'Added new digital billboard to inventory at Ikeja Computer Village with premium specifications.',
    status: 'success',
    category: 'inventory',
    relatedEntity: {
      type: 'media',
      id: 'MED-012',
      name: 'Ikeja Computer Village Digital Billboard'
    },
    location: 'Ikeja Computer Village'
  },
  {
    id: 'MO-006',
    timestamp: '2024-01-26T15:20:00Z',
    type: 'booking_expired',
    title: 'Booking Period Expired',
    description: 'Surulere Stadium Road billboard booking has expired. Space is now available for new bookings.',
    status: 'info',
    category: 'booking',
    relatedEntity: {
      type: 'booking',
      id: 'BKG-001',
      name: 'Surulere Stadium Road Booking'
    },
    location: 'Surulere Stadium Road'
  }
];

// Mock data for Vetting Panel history
const vettingHistory: VettingHistoryEvent[] = [
  {
    id: 'VT-001',
    timestamp: '2024-01-27T16:00:00Z',
    type: 'review_completed',
    title: 'Creative Review Completed',
    description: 'Completed review and approval of Samsung Galaxy S24 campaign materials.',
    status: 'success',
    category: 'review',
    relatedEntity: {
      type: 'review',
      id: 'REV-008',
      name: 'Samsung Galaxy S24 Review'
    },
    user: {
      id: 'VET-001',
      name: 'Dr. Amara Okafor',
      role: 'Senior Reviewer'
    }
  },
  {
    id: 'VT-002',
    timestamp: '2024-01-27T14:30:00Z',
    type: 'compliance_violation',
    title: 'Compliance Violation Detected',
    description: 'Detected potential trademark infringement in Pepsi campaign submission. Flagged for review.',
    status: 'warning',
    category: 'compliance',
    relatedEntity: {
      type: 'review',
      id: 'REV-009',
      name: 'Pepsi Summer Campaign'
    },
    user: {
      id: 'VET-002',
      name: 'Prof. Chike Okonkwo',
      role: 'Compliance Officer'
    }
  },
  {
    id: 'VT-003',
    timestamp: '2024-01-27T12:45:00Z',
    type: 'certificate_issued',
    title: 'Vetting Certificate Issued',
    description: 'Issued APCON vetting certificate for Nike Air Max Summer campaign.',
    status: 'success',
    category: 'certificate',
    relatedEntity: {
      type: 'creative',
      id: 'CER-005',
      name: 'Nike Air Max Vetting Certificate'
    },
    user: {
      id: 'VET-001',
      name: 'Dr. Amara Okafor',
      role: 'Certification Authority'
    }
  },
  {
    id: 'VT-004',
    timestamp: '2024-01-27T10:20:00Z',
    type: 'review_rejected',
    title: 'Creative Review Rejected',
    description: 'MTN 5G campaign rejected due to misleading claims about network coverage.',
    status: 'failed',
    category: 'review',
    relatedEntity: {
      type: 'review',
      id: 'REV-010',
      name: 'MTN 5G Campaign Review'
    },
    user: {
      id: 'VET-003',
      name: 'Dr. Kemi Adelayo',
      role: 'Technical Reviewer'
    }
  },
  {
    id: 'VT-005',
    timestamp: '2024-01-26T16:15:00Z',
    type: 'fee_processed',
    title: 'Vetting Fee Processed',
    description: 'Processed vetting fee payment of ₦50,000 for Dangote Cement campaign review.',
    status: 'success',
    category: 'billing',
    relatedEntity: {
      type: 'payment',
      id: 'VET-PAY-003',
      name: 'Dangote Cement Vetting Fee'
    },
    amount: 50000
  },
  {
    id: 'VT-006',
    timestamp: '2024-01-26T14:00:00Z',
    type: 'urgent_review',
    title: 'Urgent Review Request',
    description: 'Received urgent review request for Coca-Cola summer campaign with 24-hour deadline.',
    status: 'warning',
    category: 'review',
    relatedEntity: {
      type: 'review',
      id: 'REV-011',
      name: 'Coca-Cola Summer Campaign'
    },
    user: {
      id: 'BUYER-003',
      name: 'Michael Adeyemi',
      role: 'Media Buyer'
    }
  }
];

// Activity timeline data for charts
const activityTimelineData = [
  { time: '00:00', activities: 2 },
  { time: '04:00', activities: 1 },
  { time: '08:00', activities: 8 },
  { time: '12:00', activities: 12 },
  { time: '16:00', activities: 15 },
  { time: '20:00', activities: 7 },
  { time: '24:00', activities: 3 }
];

interface HistoryDashboardProps {
  userRole: 'media-buyer' | 'media-owner' | 'vetting-panel';
  currentUser?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export function HistoryDashboard({ userRole, currentUser }: HistoryDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState<HistoryEvent | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [activeTab, setActiveTab] = useState('timeline');

  // Get role-specific history data
  const getHistoryData = (): HistoryEvent[] => {
    switch (userRole) {
      case 'media-buyer':
        return mediaBuyerHistory;
      case 'media-owner':
        return mediaOwnerHistory;
      case 'vetting-panel':
        return vettingHistory;
      default:
        return mediaBuyerHistory;
    }
  };

  const historyData = getHistoryData();

  // Filter logic
  const filteredHistory = historyData.filter(event => {
    const matchesSearch = 
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (event.relatedEntity?.name.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      (event.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) || false);

    const matchesCategory = categoryFilter === 'all' || event.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter;

    // Date filtering
    const eventDate = new Date(event.timestamp);
    const now = new Date();
    let matchesDate = true;

    switch (dateFilter) {
      case 'today':
        matchesDate = eventDate.toDateString() === now.toDateString();
        break;
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        matchesDate = eventDate >= weekAgo;
        break;
      case 'month':
        matchesDate = eventDate.getMonth() === now.getMonth() && 
                     eventDate.getFullYear() === now.getFullYear();
        break;
      case 'quarter':
        const currentQuarter = Math.floor(now.getMonth() / 3);
        const eventQuarter = Math.floor(eventDate.getMonth() / 3);
        matchesDate = eventQuarter === currentQuarter && 
                     eventDate.getFullYear() === now.getFullYear();
        break;
    }

    return matchesSearch && matchesCategory && matchesStatus && matchesDate;
  });

  // Get category options based on user role
  const getCategoryOptions = () => {
    switch (userRole) {
      case 'media-buyer':
        return [
          { value: 'all', label: 'All Categories' },
          { value: 'campaign', label: 'Campaigns' },
          { value: 'order', label: 'Orders' },
          { value: 'payment', label: 'Payments' },
          { value: 'creative', label: 'Creatives' },
          { value: 'booking', label: 'Bookings' },
          { value: 'system', label: 'System' }
        ];
      case 'media-owner':
        return [
          { value: 'all', label: 'All Categories' },
          { value: 'booking', label: 'Bookings' },
          { value: 'production', label: 'Production' },
          { value: 'revenue', label: 'Revenue' },
          { value: 'maintenance', label: 'Maintenance' },
          { value: 'inventory', label: 'Inventory' },
          { value: 'system', label: 'System' }
        ];
      case 'vetting-panel':
        return [
          { value: 'all', label: 'All Categories' },
          { value: 'review', label: 'Reviews' },
          { value: 'approval', label: 'Approvals' },
          { value: 'compliance', label: 'Compliance' },
          { value: 'certificate', label: 'Certificates' },
          { value: 'billing', label: 'Billing' },
          { value: 'system', label: 'System' }
        ];
      default:
        return [{ value: 'all', label: 'All Categories' }];
    }
  };

  // Export functionality
  const handleExportHistory = async () => {
    setIsExporting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const csvContent = generateHistoryCSV(filteredHistory);
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${userRole}-history-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('History exported successfully!', {
        description: `${filteredHistory.length} events exported to CSV.`
      });
    } catch (error) {
      toast.error('Export failed', {
        description: 'Please try again later.'
      });
    } finally {
      setIsExporting(false);
    }
  };

  const generateHistoryCSV = (data: HistoryEvent[]) => {
    const headers = ['Date', 'Time', 'Type', 'Title', 'Description', 'Status', 'Category', 'User', 'Amount', 'Location'];
    const rows = data.map(event => [
      new Date(event.timestamp).toLocaleDateString(),
      new Date(event.timestamp).toLocaleTimeString(),
      event.type,
      event.title,
      event.description,
      event.status,
      event.category,
      event.user?.name || '-',
      event.amount ? `₦${event.amount.toLocaleString()}` : '-',
      event.location || '-'
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  };

  // Get status icon and color
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      case 'info':
        return <Info className="w-4 h-4 text-blue-600" />;
      default:
        return <Info className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-600 bg-green-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'failed':
        return 'text-red-600 bg-red-100';
      case 'warning':
        return 'text-orange-600 bg-orange-100';
      case 'info':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'campaign':
        return <Target className="w-4 h-4" />;
      case 'order':
        return <ShoppingCart className="w-4 h-4" />;
      case 'payment':
        return <CreditCard className="w-4 h-4" />;
      case 'creative':
        return <Palette className="w-4 h-4" />;
      case 'booking':
        return <Calendar className="w-4 h-4" />;
      case 'production':
        return <Printer className="w-4 h-4" />;
      case 'revenue':
        return <DollarSign className="w-4 h-4" />;
      case 'maintenance':
        return <Wrench className="w-4 h-4" />;
      case 'inventory':
        return <Package className="w-4 h-4" />;
      case 'review':
        return <FileText className="w-4 h-4" />;
      case 'approval':
        return <CheckCircle className="w-4 h-4" />;
      case 'compliance':
        return <Shield className="w-4 h-4" />;
      case 'certificate':
        return <Award className="w-4 h-4" />;
      case 'billing':
        return <DollarSign className="w-4 h-4" />;
      case 'system':
        return <Activity className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) {
      const diffMinutes = Math.floor(diffMs / (1000 * 60));
      return `${diffMinutes} minutes ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hours ago`;
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  // Calculate stats
  const todayEvents = historyData.filter(event => {
    const eventDate = new Date(event.timestamp);
    const today = new Date();
    return eventDate.toDateString() === today.toDateString();
  }).length;

  const successRate = historyData.length > 0 
    ? Math.round((historyData.filter(e => e.status === 'success').length / historyData.length) * 100)
    : 0;

  const pendingEvents = historyData.filter(e => e.status === 'pending').length;

  const getRoleTitle = () => {
    switch (userRole) {
      case 'media-buyer':
        return 'Media Buyer Activity History';
      case 'media-owner':
        return 'Media Owner Operations History';
      case 'vetting-panel':
        return 'Vetting Panel Review History';
      default:
        return 'Activity History';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>{getRoleTitle()}</h1>
          <p className="text-muted-foreground mt-1">
            Track all your activities, events, and system interactions
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCcw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button 
            onClick={handleExportHistory}
            disabled={isExporting}
            className="flex items-center space-x-2"
          >
            {isExporting ? (
              <RefreshCcw className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>{isExporting ? 'Exporting...' : 'Export History'}</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Events</p>
                <p className="text-2xl font-medium mt-1">{historyData.length}</p>
                <p className="text-xs text-muted-foreground">All time</p>
              </div>
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Activity</p>
                <p className="text-2xl font-medium mt-1">{todayEvents}</p>
                <p className="text-xs text-muted-foreground">Events today</p>
              </div>
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Success Rate</p>
                <p className="text-2xl font-medium mt-1">{successRate}%</p>
                <p className="text-xs text-muted-foreground">Successful events</p>
              </div>
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Actions</p>
                <p className="text-2xl font-medium mt-1">{pendingEvents}</p>
                <p className="text-xs text-muted-foreground">Require attention</p>
              </div>
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-4 h-4 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="timeline">Timeline View</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
        </TabsList>

        {/* Timeline Tab */}
        <TabsContent value="timeline" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search history events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    {getCategoryOptions().map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by date" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="quarter">This Quarter</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Timeline Events */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Activity Timeline</CardTitle>
                  <CardDescription>
                    {filteredHistory.length} events found
                  </CardDescription>
                </div>
                <Badge variant="outline">
                  {filteredHistory.length} of {historyData.length} events
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredHistory.length === 0 ? (
                  <div className="text-center py-8">
                    <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-medium mb-2">No events found</h3>
                    <p className="text-sm text-muted-foreground">
                      Try adjusting your filters to see more events.
                    </p>
                  </div>
                ) : (
                  filteredHistory.map((event, index) => (
                    <div key={event.id} className="relative">
                      {/* Timeline connector */}
                      {index < filteredHistory.length - 1 && (
                        <div className="absolute left-6 top-12 w-0.5 h-12 bg-border" />
                      )}
                      
                      <div className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                          {getCategoryIcon(event.category)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-3">
                              <h4 className="font-medium">{event.title}</h4>
                              <Badge variant="outline" className={getStatusColor(event.status)}>
                                {event.status}
                              </Badge>
                              <Badge variant="secondary" className="text-xs">
                                {event.category}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-muted-foreground">
                                {formatTimestamp(event.timestamp)}
                              </span>
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    onClick={() => setSelectedEvent(event)}
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>Event Details</DialogTitle>
                                    <DialogDescription>
                                      {event.type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                    </DialogDescription>
                                  </DialogHeader>
                                  {selectedEvent && (
                                    <div className="space-y-4">
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <label className="text-sm font-medium">Event Type</label>
                                          <p className="text-sm">{selectedEvent.type.replace(/_/g, ' ')}</p>
                                        </div>
                                        <div>
                                          <label className="text-sm font-medium">Status</label>
                                          <div className="flex items-center space-x-2">
                                            {getStatusIcon(selectedEvent.status)}
                                            <Badge variant="outline" className={getStatusColor(selectedEvent.status)}>
                                              {selectedEvent.status}
                                            </Badge>
                                          </div>
                                        </div>
                                        <div>
                                          <label className="text-sm font-medium">Category</label>
                                          <p className="text-sm capitalize">{selectedEvent.category}</p>
                                        </div>
                                        <div>
                                          <label className="text-sm font-medium">Timestamp</label>
                                          <p className="text-sm">{new Date(selectedEvent.timestamp).toLocaleString()}</p>
                                        </div>
                                        {selectedEvent.amount && (
                                          <div>
                                            <label className="text-sm font-medium">Amount</label>
                                            <p className="text-sm font-medium text-green-600">₦{selectedEvent.amount.toLocaleString()}</p>
                                          </div>
                                        )}
                                        {selectedEvent.location && (
                                          <div>
                                            <label className="text-sm font-medium">Location</label>
                                            <p className="text-sm">{selectedEvent.location}</p>
                                          </div>
                                        )}
                                        {selectedEvent.user && (
                                          <div className="col-span-2">
                                            <label className="text-sm font-medium">User</label>
                                            <div className="flex items-center space-x-2 mt-1">
                                              <Avatar className="w-6 h-6">
                                                <AvatarFallback className="text-xs">
                                                  {selectedEvent.user.name.split(' ').map(n => n[0]).join('')}
                                                </AvatarFallback>
                                              </Avatar>
                                              <span className="text-sm">{selectedEvent.user.name}</span>
                                              <Badge variant="outline" className="text-xs">
                                                {selectedEvent.user.role}
                                              </Badge>
                                            </div>
                                          </div>
                                        )}
                                        {selectedEvent.relatedEntity && (
                                          <div className="col-span-2">
                                            <label className="text-sm font-medium">Related Entity</label>
                                            <div className="flex items-center space-x-2 mt-1">
                                              <Badge variant="outline">{selectedEvent.relatedEntity.type}</Badge>
                                              <span className="text-sm">{selectedEvent.relatedEntity.name}</span>
                                              <Button variant="ghost" size="sm">
                                                <ExternalLink className="w-3 h-3" />
                                              </Button>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                      
                                      <div>
                                        <label className="text-sm font-medium">Description</label>
                                        <p className="text-sm mt-1 p-3 bg-muted rounded">{selectedEvent.description}</p>
                                      </div>
                                      
                                      {selectedEvent.metadata && Object.keys(selectedEvent.metadata).length > 0 && (
                                        <div>
                                          <label className="text-sm font-medium">Additional Information</label>
                                          <div className="mt-2 space-y-2">
                                            {Object.entries(selectedEvent.metadata).map(([key, value]) => (
                                              <div key={key} className="flex justify-between text-sm p-2 bg-muted rounded">
                                                <span className="font-medium">{key}:</span>
                                                <span>{String(value)}</span>
                                              </div>
                                            ))}
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </DialogContent>
                              </Dialog>
                            </div>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                          
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                            {event.user && (
                              <div className="flex items-center space-x-1">
                                <User className="w-3 h-3" />
                                <span>{event.user.name}</span>
                              </div>
                            )}
                            {event.location && (
                              <div className="flex items-center space-x-1">
                                <MapPin className="w-3 h-3" />
                                <span>{event.location}</span>
                              </div>
                            )}
                            {event.amount && (
                              <div className="flex items-center space-x-1">
                                <DollarSign className="w-3 h-3" />
                                <span>₦{event.amount.toLocaleString()}</span>
                              </div>
                            )}
                            {event.relatedEntity && (
                              <div className="flex items-center space-x-1">
                                <FileText className="w-3 h-3" />
                                <span>{event.relatedEntity.name}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Daily Activity Pattern</CardTitle>
                <CardDescription>Activity distribution throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={activityTimelineData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="time" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                      />
                      <Tooltip 
                        formatter={(value: any) => [value, 'Activities']}
                        labelStyle={{ color: '#374151' }}
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="activities"
                        stroke="#3b82f6" 
                        strokeWidth={2}
                        dot={{ fill: '#3b82f6', strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Event Status Distribution</CardTitle>
                <CardDescription>Breakdown by event status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Success', value: historyData.filter(e => e.status === 'success').length, color: '#10b981' },
                          { name: 'Pending', value: historyData.filter(e => e.status === 'pending').length, color: '#f59e0b' },
                          { name: 'Failed', value: historyData.filter(e => e.status === 'failed').length, color: '#ef4444' },
                          { name: 'Warning', value: historyData.filter(e => e.status === 'warning').length, color: '#f97316' },
                          { name: 'Info', value: historyData.filter(e => e.status === 'info').length, color: '#3b82f6' }
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {[
                          { name: 'Success', value: historyData.filter(e => e.status === 'success').length, color: '#10b981' },
                          { name: 'Pending', value: historyData.filter(e => e.status === 'pending').length, color: '#f59e0b' },
                          { name: 'Failed', value: historyData.filter(e => e.status === 'failed').length, color: '#ef4444' },
                          { name: 'Warning', value: historyData.filter(e => e.status === 'warning').length, color: '#f97316' },
                          { name: 'Info', value: historyData.filter(e => e.status === 'info').length, color: '#3b82f6' }
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: any) => [value, 'Events']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Category Breakdown</CardTitle>
              <CardDescription>Events by category over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={getCategoryOptions().filter(cat => cat.value !== 'all').map(cat => ({
                      category: cat.label,
                      events: historyData.filter(e => e.category === cat.value).length
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="category" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                    />
                    <Tooltip 
                      formatter={(value: any) => [value, 'Events']}
                      labelStyle={{ color: '#374151' }}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="events" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Summary Tab */}
        <TabsContent value="summary" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity Summary</CardTitle>
                <CardDescription>Last 7 days overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getCategoryOptions()
                    .filter(cat => cat.value !== 'all')
                    .map(category => {
                      const categoryEvents = historyData.filter(e => e.category === category.value);
                      const recentEvents = categoryEvents.filter(e => {
                        const eventDate = new Date(e.timestamp);
                        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                        return eventDate >= weekAgo;
                      });
                      
                      return (
                        <div key={category.value} className="flex items-center justify-between p-3 border rounded">
                          <div className="flex items-center space-x-3">
                            {getCategoryIcon(category.value)}
                            <div>
                              <h4 className="font-medium text-sm">{category.label}</h4>
                              <p className="text-xs text-muted-foreground">
                                {recentEvents.length} events this week
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-medium">{categoryEvents.length}</div>
                            <div className="text-xs text-muted-foreground">Total</div>
                          </div>
                        </div>
                      );
                    })
                  }
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Metrics</CardTitle>
                <CardDescription>Important statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <div>
                        <h4 className="font-medium text-sm">Success Rate</h4>
                        <p className="text-xs text-muted-foreground">
                          {historyData.filter(e => e.status === 'success').length} successful events
                        </p>
                      </div>
                    </div>
                    <div className="text-lg font-medium text-green-600">{successRate}%</div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-yellow-600" />
                      <div>
                        <h4 className="font-medium text-sm">Average Response Time</h4>
                        <p className="text-xs text-muted-foreground">Time to completion</p>
                      </div>
                    </div>
                    <div className="text-lg font-medium">2.3h</div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center space-x-3">
                      <Activity className="w-5 h-5 text-blue-600" />
                      <div>
                        <h4 className="font-medium text-sm">Most Active Day</h4>
                        <p className="text-xs text-muted-foreground">Peak activity</p>
                      </div>
                    </div>
                    <div className="text-lg font-medium">Tuesday</div>
                  </div>

                  {historyData.some(e => e.amount) && (
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-3">
                        <DollarSign className="w-5 h-5 text-green-600" />
                        <div>
                          <h4 className="font-medium text-sm">Total Value</h4>
                          <p className="text-xs text-muted-foreground">Combined transaction value</p>
                        </div>
                      </div>
                      <div className="text-lg font-medium text-green-600">
                        ₦{historyData.filter(e => e.amount).reduce((sum, e) => sum + (e.amount || 0), 0).toLocaleString()}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}