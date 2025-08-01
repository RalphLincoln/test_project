import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { OrderDetailsView } from './OrderDetailsView';
import { useSharedData } from '../hooks/useSharedData';
import { toast } from 'sonner@2.0.3';
import { 
  Filter, Search, Plus, MoreVertical, Eye, Edit, Trash2,
  Calendar, DollarSign, Clock, User, MapPin, Package, CreditCard,
  TrendingUp, Building2
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BookingOrder {
  id: string;
  created: string;
  board: string;
  client: string;
  amount: number;
  duration: string;
  status: 'paid' | 'reserved' | 'expired';
  campaign: string;
  type: 'digital' | 'static';
  lastUpdated: string;
  campaignName: string;
  startDate: string;
  endDate: string;
  isFromPaymentSystem?: boolean;
  paymentMethod?: string;
  itemCount?: number;
  // Additional detailed information
  mediaSpace?: {
    name: string;
    type: 'Static' | 'Digital' | 'LED';
    location: string;
    image: string;
    cost: number;
    impressions: string;
    duration: string;
    dimensions: string;
  };
  paymentType?: 'one-time' | 'recurring';
  paymentDetails?: {
    frequency: string;
    amount: number;
    repeat: string;
    billingCycle: number;
    breakdown: {
      mediaSpace: number;
      printing: number;
      vetting: number;
      vat: number;
    };
  };
  accountManager?: {
    name: string;
    email: string;
    phone: string;
    location: string;
    avatar: string;
  };
}

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
}

interface MediaOwnerBookingsProps {
  currentUser: CurrentUser;
  onViewOrder?: (order: BookingOrder) => void;
  onNewOrder?: () => void;
}

export function MediaOwnerBookings({ currentUser, onViewOrder, onNewOrder }: MediaOwnerBookingsProps) {
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'paid' | 'reserved' | 'expired'>('all');
  const [sortBy, setSortBy] = useState('newest');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  // Get orders, reservations, and paid orders from shared data for this media owner
  const { 
    getOrdersByMediaOwner, 
    getReservationsByMediaOwner, 
    getPaidOrdersByMediaOwner,
    updateOrder, 
    cancelOrder, 
    checkExpiredReservations,
    mediaSpaces 
  } = useSharedData();
  
  // Check for expired reservations on component mount and periodically
  React.useEffect(() => {
    checkExpiredReservations();
    const interval = setInterval(checkExpiredReservations, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [checkExpiredReservations]);

  const ownerOrders = getOrdersByMediaOwner(currentUser.id);
  const ownerReservations = getReservationsByMediaOwner(currentUser.id);
  const ownerPaidOrders = getPaidOrdersByMediaOwner(currentUser.id);

  // Convert shared orders, reservations, and paid orders to BookingOrder format
  const bookingOrders: BookingOrder[] = useMemo(() => {
    // Regular orders and reservations
    const regularOrders = [...ownerOrders, ...ownerReservations]
      .filter(order => order && order.mediaSpace && order.buyer && order.pricing) // Filter out invalid orders
      .map(order => {
        // Find the full media space details
        const fullMediaSpace = mediaSpaces.find(space => space.id === order.mediaSpaceId);
        
        return {
          id: order.id.replace(/^(ORD-|RSV-)/, ''),
          created: new Date(order.createdAt).toLocaleDateString('en-GB', {
            weekday: 'long',
            day: 'numeric',
            month: 'short',
            year: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
          }).replace(',', '\n'),
          board: `${order.mediaSpace.title || 'Media Space'}\n${order.mediaSpace.type || 'Static'}`,
          client: order.buyer.name || 'Unknown Client',
          amount: order.pricing.total || 0,
          duration: `${order.pricing.duration || 1} ${order.pricing.rate || 'month'}${(order.pricing.duration || 1) > 1 ? 's' : ''} ${order.type === 'reservation' ? '(Reservation)' : ''}`,
          status: order.type === 'reservation' && order.status === 'reserved' ? 'reserved' :
                  order.paymentStatus === 'paid' && order.status === 'confirmed' ? 'paid' : 
                  order.status === 'cancelled' ? 'expired' : 
                  new Date(order.campaign?.endDate || Date.now()) < new Date() ? 'expired' : 'reserved',
          campaign: order.status === 'active' ? 'Active' : 'Inactive',
          type: order.mediaSpace.type === 'Digital Billboard' || order.mediaSpace.type === 'Digital Screen' ? 'digital' : 'static',
          lastUpdated: new Date(order.updatedAt).toLocaleDateString('en-GB', {
            weekday: 'long',
            day: 'numeric',
            month: 'short',
            year: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
          }).replace(',', '\n'),
          campaignName: order.campaign?.name || 'Reservation',
          startDate: order.campaign?.startDate || order.createdAt,
          endDate: order.campaign?.endDate || order.reservationExpiry || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          isFromPaymentSystem: false,
          // Enhanced media space information
          mediaSpace: {
            name: order.mediaSpace.title || order.mediaSpace.name || 'Media Space',
            type: order.mediaSpace.type === 'Digital Billboard' || order.mediaSpace.type === 'Digital Screen' ? 'Digital' : 'Static',
            location: order.mediaSpace.location 
              ? `${order.mediaSpace.location.address || ''}, ${order.mediaSpace.location.city || ''}`
              : order.mediaSpace.address || 'Unknown Location',
            image: (order.mediaSpace.images && order.mediaSpace.images.length > 0) 
              ? order.mediaSpace.images[0] 
              : 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
            cost: order.mediaSpace.price?.monthly || order.mediaSpace.price || 0,
            impressions: order.mediaSpace.analytics?.impressions 
              ? (order.mediaSpace.analytics.impressions / 1000).toFixed(0) + 'k'
              : '0k',
            duration: `${order.pricing?.duration || 1} ${order.pricing?.rate || 'month'}`,
            dimensions: order.mediaSpace.dimensions 
              ? `${order.mediaSpace.dimensions.width}${order.mediaSpace.dimensions.unit} × ${order.mediaSpace.dimensions.height}${order.mediaSpace.dimensions.unit}`
              : 'Unknown size'
          },
          paymentType: order.pricing.rate === 'monthly' && order.pricing.duration > 1 ? 'recurring' : 'one-time',
          paymentDetails: {
            frequency: order.pricing?.rate === 'monthly' && (order.pricing?.duration || 0) > 1 ? 'Recurring' : 'One-time',
            amount: order.pricing?.total || 0,
            repeat: order.pricing?.rate === 'monthly' && (order.pricing?.duration || 0) > 1 ? 'Monthly' : '',
            billingCycle: order.pricing?.duration || 1,
            breakdown: {
              mediaSpace: order.pricing?.basePrice || order.pricing?.subtotal || 0,
              printing: 0,
              vetting: 0,
              vat: order.pricing?.vat || order.pricing?.tax || 0
            }
          },
          accountManager: {
            name: fullMediaSpace?.owner?.name || currentUser.name,
            email: fullMediaSpace?.owner?.email || currentUser.email,
            phone: fullMediaSpace?.owner?.phone || '+234 123 456 7890',
            location: 'Victoria Island, Lagos',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face'
          }
        };
      });

    // Paid orders from payment system
    const paymentSystemOrders = ownerPaidOrders.flatMap(paidOrder => {
      // Safety check: ensure items exist and have proper structure
      if (!paidOrder || !paidOrder.items || !Array.isArray(paidOrder.items)) {
        return [];
      }
      
      // Group items by media owner (in case multiple owners in one order)
      const ownerItems = paidOrder.items.filter(item => 
        item && item.space && item.space.owner && item.space.owner.id === currentUser.id
      );
      
      if (ownerItems.length === 0) return [];

      // Calculate total for this owner's items
      const ownerTotal = ownerItems.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
      const totalDuration = Math.max(...ownerItems.map(item => item.duration || 1));
      const firstItem = ownerItems[0];

      // Safety checks for firstItem properties
      if (!firstItem || !firstItem.space) {
        return [];
      }

      // Find the full media space details
      const fullMediaSpace = mediaSpaces.find(space => 
        space.id === firstItem.space.id || space.title === firstItem.space.title
      );

      return [{
        id: `${paidOrder.orderId}-${currentUser.id}`,
        created: new Date(paidOrder.createdAt || Date.now()).toLocaleDateString('en-GB', {
          weekday: 'long',
          day: 'numeric',
          month: 'short',
          year: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }).replace(',', '\n'),
        board: ownerItems.length > 1 
          ? `${firstItem.space.title || firstItem.space.name || 'Media Space'} +${ownerItems.length - 1} more\nMultiple Spaces`
          : `${firstItem.space.title || firstItem.space.name || 'Media Space'}\n${firstItem.space.type || 'Static'}`,
        client: paidOrder.buyer?.name || paidOrder.userEmail || 'Unknown Client',
        amount: ownerTotal,
        duration: `${totalDuration} days (Paid Order)`,
        status: 'paid' as const,
        campaign: 'Active',
        type: firstItem.space.type === 'Digital Billboard' || firstItem.space.type === 'Digital Screen' ? 'digital' : 'static',
        lastUpdated: new Date(paidOrder.paymentDate || paidOrder.createdAt || Date.now()).toLocaleDateString('en-GB', {
          weekday: 'long',
          day: 'numeric',
          month: 'short',
          year: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }).replace(',', '\n'),
        campaignName: 'Payment System Order',
        startDate: firstItem.startDate || new Date().toISOString().split('T')[0],
        endDate: firstItem.endDate || new Date(Date.now() + totalDuration * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        isFromPaymentSystem: true,
        paymentMethod: paidOrder.paymentMethod || 'Unknown',
        itemCount: ownerItems.length,
        // Enhanced information
        mediaSpace: {
          name: ownerItems.length > 1 
            ? `${firstItem.space.title || firstItem.space.name || 'Media Space'} +${ownerItems.length - 1} more`
            : firstItem.space.title || firstItem.space.name || 'Media Space',
          type: firstItem.space.type === 'Digital Billboard' || firstItem.space.type === 'Digital Screen' ? 'Digital' : 'Static',
          location: firstItem.space.location 
            ? `${firstItem.space.location.address || firstItem.space.location || 'Unknown'}, ${firstItem.space.location.city || 'Unknown'}`
            : firstItem.space.address || 'Unknown Location',
          image: (firstItem.space.images && firstItem.space.images.length > 0) 
            ? firstItem.space.images[0] 
            : firstItem.space.image || 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
          cost: firstItem.space.price?.monthly || firstItem.space.price || 0,
          impressions: firstItem.space.analytics?.impressions 
            ? (firstItem.space.analytics.impressions / 1000).toFixed(0) + 'k'
            : firstItem.space.impressions ? (firstItem.space.impressions / 1000).toFixed(0) + 'k' : '0k',
          duration: `${totalDuration} days`,
          dimensions: firstItem.space.dimensions 
            ? `${firstItem.space.dimensions.width}${firstItem.space.dimensions.unit} × ${firstItem.space.dimensions.height}${firstItem.space.dimensions.unit}`
            : firstItem.space.size || 'Unknown size'
        },
        paymentType: paidOrder.paymentFrequency === 'recurring' ? 'recurring' : 'one-time',
        paymentDetails: {
          frequency: paidOrder.paymentFrequency === 'recurring' ? 'Recurring' : 'One-time',
          amount: paidOrder.paymentFrequency === 'recurring' && paidOrder.recurringDetails 
            ? paidOrder.recurringDetails.amountPerPayment 
            : paidOrder.total,
          repeat: paidOrder.billingCycle || '',
          billingCycle: paidOrder.recurringDetails?.numberOfPayments || 1,
          breakdown: {
            mediaSpace: ownerTotal,
            printing: 0,
            vetting: 0,
            vat: 0
          }
        },
        accountManager: {
          name: fullMediaSpace?.owner?.name || currentUser.name,
          email: fullMediaSpace?.owner?.email || currentUser.email,
          phone: fullMediaSpace?.owner?.phone || '+234 123 456 7890',
          location: 'Victoria Island, Lagos',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face'
        }
      }];
    });

    return [...regularOrders, ...paymentSystemOrders];
  }, [ownerOrders, ownerReservations, ownerPaidOrders, currentUser.id, mediaSpaces]);

  const filteredOrders = bookingOrders.filter(order => {
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
    const matchesSearch = order.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.board.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Paid</Badge>;
      case 'reserved':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Reserved</Badge>;
      case 'expired':
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Expired</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getCampaignBadge = (campaign: string) => {
    return campaign === 'Active' 
      ? <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inactive</Badge>;
  };

  const handleViewOrder = (order: BookingOrder) => {
    // Convert BookingOrder to MediaOrder format for OrderDetailsView
    const mediaOrder = {
      id: order.id,
      orderNumber: order.id,
      placedDate: new Date().toISOString(), // Use current date as placeholder
      total: order.amount,
      expirationDate: order.endDate,
      status: order.status,
      campaignStatus: order.campaign === 'Active' ? 'active' : 'inactive',
      mediaSpace: order.mediaSpace || {
        name: order.board.split('\n')[0],
        type: order.type === 'digital' ? 'Digital' : 'Static',
        location: 'Unknown Location',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
        cost: order.amount,
        impressions: '0k',
        duration: order.duration,
        dimensions: 'Unknown'
      },
      paymentType: order.paymentType || 'one-time',
      paymentDetails: order.paymentDetails || {
        frequency: 'One-time',
        amount: order.amount,
        repeat: '',
        billingCycle: 1,
        breakdown: {
          mediaSpace: order.amount,
          printing: 0,
          vetting: 0,
          vat: 0
        }
      },
      accountManager: order.accountManager || {
        name: currentUser.name,
        email: currentUser.email,
        phone: '+234 123 456 7890',
        location: 'Victoria Island, Lagos',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face'
      },
      isFromPaymentSystem: order.isFromPaymentSystem,
      paymentMethod: order.paymentMethod,
      itemCount: order.itemCount
    };
    
    setSelectedOrder(mediaOrder);
  };

  const handleEditOrder = (order: BookingOrder) => {
    if (order.isFromPaymentSystem) {
      toast.info('Payment system orders cannot be edited directly');
      return;
    }
    toast.info(`Editing order ${order.id}`);
  };

  const handleCancelOrder = (order: BookingOrder) => {
    if (order.isFromPaymentSystem) {
      toast.info('Payment system orders cannot be cancelled from this interface');
      return;
    }
    
    const originalOrder = ownerOrders.find(o => o.id.replace('ORD-', '') === order.id);
    if (originalOrder) {
      cancelOrder(originalOrder.id);
      toast.success(`Order ${order.id} has been cancelled`);
    }
  };

  const handleNewOrder = () => {
    if (onNewOrder) {
      onNewOrder();
    } else {
      toast.info('Create new order functionality');
    }
  };

  const getTotalOrders = () => bookingOrders.length;
  const getPaidOrders = () => bookingOrders.filter(o => o.status === 'paid').length;
  const getReservedOrders = () => bookingOrders.filter(o => o.status === 'reserved').length;
  const getExpiredOrders = () => bookingOrders.filter(o => o.status === 'expired').length;

  // Get summary statistics
  const getSummaryStats = () => {
    const totalRevenue = bookingOrders.filter(o => o.status === 'paid').reduce((sum, o) => sum + o.amount, 0);
    const activeBookings = bookingOrders.filter(o => o.campaign === 'Active').length;
    const totalMediaSpaces = mediaSpaces.filter(space => space.owner.id === currentUser.id).length;
    
    return { totalRevenue, activeBookings, totalMediaSpaces };
  };

  const stats = getSummaryStats();

  // Show detailed order view if selected
  if (selectedOrder) {
    return (
      <OrderDetailsView 
        order={selectedOrder}
        onBack={() => setSelectedOrder(null)}
        currentUser={currentUser}
      />
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Orders/Bookings</h1>
          <p className="text-muted-foreground">
            {getTotalOrders()} Media Orders Received for Your Spaces
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-right text-sm">
            <div className="text-muted-foreground">Total Revenue</div>
            <div className="font-semibold">
              ₦{stats.totalRevenue.toLocaleString()}
            </div>
          </div>
          <Button onClick={handleNewOrder} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            New Order
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Package className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-2xl font-semibold">{getTotalOrders()}</div>
                <div className="text-sm text-muted-foreground">Total Orders</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-2xl font-semibold">{getPaidOrders()}</div>
                <div className="text-sm text-muted-foreground">Paid Orders</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-2xl font-semibold">{getReservedOrders()}</div>
                <div className="text-sm text-muted-foreground">Reserved</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-8 h-8 text-purple-600" />
              <div>
                <div className="text-2xl font-semibold">{stats.activeBookings}</div>
                <div className="text-sm text-muted-foreground">Active Campaigns</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Tabs */}
      <Tabs value={selectedStatus} onValueChange={(value) => setSelectedStatus(value as any)}>
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All ({getTotalOrders()})</TabsTrigger>
            <TabsTrigger value="paid">Paid ({getPaidOrders()})</TabsTrigger>
            <TabsTrigger value="reserved">Reserved ({getReservedOrders()})</TabsTrigger>
            <TabsTrigger value="expired">Expired ({getExpiredOrders()})</TabsTrigger>
          </TabsList>

          <div className="flex items-center space-x-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>

            {/* Filter Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-blue-600 text-white hover:bg-blue-700">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Amount Range</DropdownMenuItem>
                <DropdownMenuItem>Duration</DropdownMenuItem>
                <DropdownMenuItem>Client</DropdownMenuItem>
                <DropdownMenuItem>Board Type</DropdownMenuItem>
                <DropdownMenuItem>Payment System</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Sort Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-blue-600 text-white hover:bg-blue-700">
                  Sort
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSortBy('name')}>Name</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('date')}>Date</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('status')}>Status</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('oldest')}>Oldest</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('newest')}>Newest</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <TabsContent value={selectedStatus} className="mt-6">
          {/* Orders Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-muted/50">
                    <tr className="text-left">
                      <th className="p-4 text-sm text-muted-foreground">Order ID</th>
                      <th className="p-4 text-sm text-muted-foreground">Created</th>
                      <th className="p-4 text-sm text-muted-foreground">Board</th>
                      <th className="p-4 text-sm text-muted-foreground">Client</th>
                      <th className="p-4 text-sm text-muted-foreground">Amount</th>
                      <th className="p-4 text-sm text-muted-foreground">Duration</th>
                      <th className="p-4 text-sm text-muted-foreground">Status</th>
                      <th className="p-4 text-sm text-muted-foreground">Campaign</th>
                      <th className="p-4 text-sm text-muted-foreground">Type</th>
                      <th className="p-4 text-sm text-muted-foreground"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order, index) => (
                      <tr 
                        key={`${order.id}-${index}`} 
                        className="border-b hover:bg-muted/25 cursor-pointer"
                        onClick={() => handleViewOrder(order)}
                      >
                        <td className="p-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <span className="text-blue-600">{order.id}</span>
                            {order.isFromPaymentSystem && (
                              <Badge className="bg-purple-100 text-purple-800 text-xs">
                                <CreditCard className="w-3 h-3 mr-1" />
                                Payment System
                              </Badge>
                            )}
                            {order.itemCount && order.itemCount > 1 && (
                              <Badge className="bg-blue-100 text-blue-800 text-xs">
                                {order.itemCount} Items
                              </Badge>
                            )}
                          </div>
                        </td>
                        <td className="p-4 text-xs text-muted-foreground whitespace-pre-line">
                          {order.created}
                        </td>
                        <td className="p-4 text-xs text-muted-foreground whitespace-pre-line">
                          {order.board}
                        </td>
                        <td className="p-4 text-sm">{order.client}</td>
                        <td className="p-4 text-sm">₦{order.amount.toLocaleString()}</td>
                        <td className="p-4 text-sm">{order.duration}</td>
                        <td className="p-4">
                          {getStatusBadge(order.status)}
                        </td>
                        <td className="p-4">
                          {getCampaignBadge(order.campaign)}
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className="capitalize">
                            {order.type}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="text-xs text-muted-foreground whitespace-pre-line">
                              {order.lastUpdated}
                              {order.paymentMethod && (
                                <div className="text-xs text-purple-600 mt-1">
                                  via {order.paymentMethod}
                                </div>
                              )}
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={(e) => {
                                  e.stopPropagation();
                                  handleViewOrder(order);
                                }}>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEditOrder(order);
                                  }}
                                  disabled={order.isFromPaymentSystem}
                                >
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit Order
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Calendar className="w-4 h-4 mr-2" />
                                  Reschedule
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  className="text-destructive"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCancelOrder(order);
                                  }}
                                  disabled={order.isFromPaymentSystem}
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Cancel Order
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredOrders.length === 0 && (
                <div className="text-center py-12">
                  <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">
                    {selectedStatus === 'all' ? 'No orders found' : `No ${selectedStatus} orders found`}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {selectedStatus === 'all' 
                      ? 'Orders for your media spaces will appear here when media buyers make purchases'
                      : `${selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)} orders will appear here`
                    }
                  </p>
                  {selectedStatus === 'all' && (
                    <Button variant="outline" className="mt-4" onClick={handleNewOrder}>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Order
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}