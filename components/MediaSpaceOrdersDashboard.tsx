import React, { useState, useMemo, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { OrderDetailsView } from './OrderDetailsView';
import { useSharedData } from '../hooks/useSharedData';
import { useIsMobile } from './ui/use-mobile';
import { toast } from 'sonner@2.0.3';
import { 
  Eye, 
  Calendar, 
  MapPin, 
  TrendingUp,
  MessageCircle,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle2,
  ShoppingCart,
  Download,
  RefreshCw,
  CreditCard,
  Receipt,
  Building2,
  User,
  Package,
  DollarSign
} from 'lucide-react';

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
}

interface MediaSpaceOrdersDashboardProps {
  currentUser: CurrentUser;
}

export interface MediaOrder {
  id: string;
  orderNumber: string;
  placedDate: string;
  total: number;
  expirationDate: string;
  status: 'paid' | 'reserved' | 'expired' | 'notified';
  campaignStatus: 'active' | 'inactive';
  mediaSpace: {
    name: string;
    type: 'Static' | 'Digital' | 'LED';
    location: string;
    image: string;
    cost: number;
    impressions: string;
    duration: string;
    dimensions: string;
  };
  paymentType: 'one-time' | 'recurring';
  paymentDetails: {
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
  accountManager: {
    name: string;
    email: string;
    phone: string;
    location: string;
    avatar: string;
  };
  // Additional fields for paid orders
  isFromPaymentSystem?: boolean;
  paymentMethod?: string;
  paymentFrequency?: 'onetime' | 'recurring';
  recurringDetails?: any;
  invoiceUrl?: string;
  nextPaymentDate?: string;
  itemCount?: number;
}

export function MediaSpaceOrdersDashboard({ currentUser }: MediaSpaceOrdersDashboardProps) {
  const [activeTab, setActiveTab] = useState('paid');
  const isMobile = useIsMobile();
  const [selectedOrder, setSelectedOrder] = useState<MediaOrder | null>(null);
  const [isAccountManagerOpen, setIsAccountManagerOpen] = useState(false);
  const [countdowns, setCountdowns] = useState<{ [key: string]: string }>({});

  // Get orders, reservations, and paid orders from shared data
  const { 
    getOrdersByBuyer, 
    getReservationsByBuyer, 
    getPaidOrdersByBuyer,
    checkExpiredReservations, 
    finalizeReservation,
    mediaSpaces 
  } = useSharedData();
  
  // Memoize user data to prevent infinite re-renders
  const userOrders = useMemo(() => getOrdersByBuyer(currentUser.id), [getOrdersByBuyer, currentUser.id]);
  const userReservations = useMemo(() => getReservationsByBuyer(currentUser.id), [getReservationsByBuyer, currentUser.id]);
  const userPaidOrders = useMemo(() => getPaidOrdersByBuyer(currentUser.id), [getPaidOrdersByBuyer, currentUser.id]);
  
  // Check for expired reservations on component mount and periodically
  React.useEffect(() => {
    checkExpiredReservations();
    const interval = setInterval(checkExpiredReservations, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [checkExpiredReservations]);

  // Update countdown timers for reservations
  useEffect(() => {
    // Only run if there are active reservations
    const activeReservations = userReservations.filter(r => 
      r.reservationExpiry && r.status === 'reserved'
    );
    
    if (activeReservations.length === 0) {
      setCountdowns({});
      return;
    }

    const updateCountdowns = () => {
      const newCountdowns: { [key: string]: string } = {};
      
      activeReservations.forEach(reservation => {
        const expiryTime = new Date(reservation.reservationExpiry!).getTime();
        const now = new Date().getTime();
        const timeLeft = expiryTime - now;
        
        if (timeLeft > 0) {
          const hours = Math.floor(timeLeft / (1000 * 60 * 60));
          const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
          
          newCountdowns[reservation.id] = `${hours}h ${minutes}m ${seconds}s`;
        } else {
          newCountdowns[reservation.id] = 'Expired';
        }
      });
      
      setCountdowns(prev => {
        // Only update if countdowns have changed
        const hasChanged = Object.keys(newCountdowns).some(key => 
          prev[key] !== newCountdowns[key]
        ) || Object.keys(prev).length !== Object.keys(newCountdowns).length;
        
        return hasChanged ? newCountdowns : prev;
      });
    };

    updateCountdowns();
    const interval = setInterval(updateCountdowns, 1000); // Update every second
    return () => clearInterval(interval);
  }, [userReservations.length, userReservations.map(r => r.id + r.status + r.reservationExpiry).join(',')]); // Stable dependency

  // Convert shared orders, reservations, and paid orders to MediaOrder format - memoized for performance
  const orders: MediaOrder[] = useMemo(() => {
    const regularOrders = [...userOrders, ...userReservations]
      .filter(order => order && order.mediaSpace) // Filter out invalid orders
      .map(order => {
        // Find the full media space details
        const fullMediaSpace = mediaSpaces.find(space => space.id === order.mediaSpaceId);
        
        return {
          id: order.id,
          orderNumber: order.id.replace(/^(ORD-|RSV-)/, ''),
          placedDate: new Date(order.createdAt).toLocaleString(),
          total: order.pricing.total,
          expirationDate: order.reservationExpiry 
            ? new Date(order.reservationExpiry).toLocaleDateString()
            : new Date(order.campaign?.endDate || Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
          status: order.type === 'reservation' && order.status === 'reserved' ? 'reserved' :
                  order.paymentStatus === 'paid' && order.status === 'confirmed' ? 'paid' : 
                  order.status === 'cancelled' ? 'expired' : 'notified',
          campaignStatus: order.status === 'active' ? 'active' : 'inactive',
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
            duration: `${order.pricing?.duration || 1} ${order.pricing?.rate || 'month'} ${order.type === 'reservation' ? 'reservation' : 'subscription'}`,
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
            name: fullMediaSpace?.owner?.name || 'Kolawole',
            email: fullMediaSpace?.owner?.email || 'kainao@flashboard.com',
            phone: fullMediaSpace?.owner?.phone || '+234 123 456 7890',
            location: 'Victoria Island, Lagos',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face'
          },
          isFromPaymentSystem: false
        };
      });

    // Convert paid orders from payment system
    const paymentSystemOrders = userPaidOrders.map(paidOrder => {
      // Safety check: ensure items exist and is not empty
      if (!paidOrder.items || paidOrder.items.length === 0) {
        console.warn('Paid order has no items:', paidOrder);
        return null;
      }
      
      // Use the first item for display purposes (could be enhanced to show all items)
      const firstItem = paidOrder.items[0];
      
      // Safety check: ensure firstItem exists and has required properties
      if (!firstItem || !firstItem.space) {
        console.warn('First item is invalid:', firstItem);
        return null;
      }
      
      const totalDuration = Math.max(...paidOrder.items.map(item => item.duration || 1));
      
      // Find the full media space details
      const fullMediaSpace = mediaSpaces.find(space => 
        space.id === firstItem.space.id || space.title === firstItem.space.title
      );
      
      return {
        id: paidOrder.orderId,
        orderNumber: paidOrder.orderId.replace(/^ORD-/, ''),
        placedDate: new Date(paidOrder.createdAt).toLocaleString(),
        total: paidOrder.total,
        expirationDate: new Date(Date.now() + totalDuration * 24 * 60 * 60 * 1000).toLocaleDateString(),
        status: 'paid' as const,
        campaignStatus: 'active' as const,
        mediaSpace: {
          name: paidOrder.items.length > 1 
            ? `${firstItem.space.title || firstItem.space.name || 'Media Space'} +${paidOrder.items.length - 1} more`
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
            mediaSpace: paidOrder.total,
            printing: 0,
            vetting: 0,
            vat: 0
          }
        },
        accountManager: {
          name: fullMediaSpace?.owner?.name || 'Kolawole',
          email: fullMediaSpace?.owner?.email || 'kainao@flashboard.com',
          phone: fullMediaSpace?.owner?.phone || '+234 123 456 7890',
          location: 'Victoria Island, Lagos',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face'
        },
        isFromPaymentSystem: true,
        paymentMethod: paidOrder.paymentMethod,
        paymentFrequency: paidOrder.paymentFrequency,
        recurringDetails: paidOrder.recurringDetails,
        invoiceUrl: paidOrder.invoiceUrl,
        nextPaymentDate: paidOrder.nextPaymentDate,
        itemCount: paidOrder.items.length
      };
    }).filter(order => order !== null); // Remove null entries

    return [...regularOrders, ...paymentSystemOrders];
  }, [
    userOrders.length, 
    userReservations.length, 
    userPaidOrders.length,
    mediaSpaces.length,
    userOrders.map(o => o.id + o.updatedAt).join(','), 
    userReservations.map(r => r.id + r.updatedAt).join(','),
    userPaidOrders.map(p => p.orderId + p.status).join(',')
  ]);

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      if (activeTab === 'paid') return order.status === 'paid';
      if (activeTab === 'reserved') return order.status === 'reserved';
      if (activeTab === 'expired') return order.status === 'expired';
      if (activeTab === 'notified') return order.status === 'notified';
      return true;
    });
  }, [orders, activeTab]);

  const getPaymentTypeBadge = (paymentType: 'one-time' | 'recurring') => {
    return paymentType === 'one-time' ? (
      <Badge className="bg-blue-500 text-white">One-time</Badge>
    ) : (
      <Badge className="bg-green-500 text-white">Recurring</Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">PAID</Badge>;
      case 'reserved':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">RESERVED</Badge>;
      case 'expired':
        return <Badge variant="secondary" className="bg-red-100 text-red-800">EXPIRED</Badge>;
      case 'notified':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">NOTIFIED</Badge>;
      default:
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800">UNKNOWN</Badge>;
    }
  };

  // Get summary statistics
  const getSummaryStats = () => {
    const totalOrders = orders.length;
    const paidOrders = orders.filter(o => o.status === 'paid').length;
    const activeOrders = orders.filter(o => o.campaignStatus === 'active').length;
    const totalSpent = orders.filter(o => o.status === 'paid').reduce((sum, o) => sum + o.total, 0);
    
    return { totalOrders, paidOrders, activeOrders, totalSpent };
  };

  const stats = getSummaryStats();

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
    <div className="flex flex-col lg:flex-row h-full">
      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <div className="p-4">
              <div className="flex items-center space-x-2">
                <Package className="w-8 h-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-semibold">{stats.totalOrders}</div>
                  <div className="text-sm text-muted-foreground">Total Orders</div>
                </div>
              </div>
            </div>
          </Card>
          
          <Card>
            <div className="p-4">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
                <div>
                  <div className="text-2xl font-semibold">{stats.paidOrders}</div>
                  <div className="text-sm text-muted-foreground">Paid Orders</div>
                </div>
              </div>
            </div>
          </Card>
          
          <Card>
            <div className="p-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-8 h-8 text-purple-600" />
                <div>
                  <div className="text-2xl font-semibold">{stats.activeOrders}</div>
                  <div className="text-sm text-muted-foreground">Active Campaigns</div>
                </div>
              </div>
            </div>
          </Card>
          
          <Card>
            <div className="p-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-8 h-8 text-green-600" />
                <div>
                  <div className="text-2xl font-semibold">₦{(stats.totalSpent / 1000000).toFixed(1)}M</div>
                  <div className="text-sm text-muted-foreground">Total Spent</div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="mb-4 md:mb-6">
          <h1 className="text-lg md:text-xl">Media Space Orders</h1>
          <p className="text-muted-foreground text-sm md:text-base">View all orders for paid and reserved Media Spaces</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className={`grid w-full ${isMobile ? 'grid-cols-2 grid-rows-2 h-20' : 'grid-cols-4'} mb-4 md:mb-6`}>
            <TabsTrigger 
              value="paid" 
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 text-xs md:text-sm py-2 md:py-3"
            >
              Paid ({orders.filter(o => o.status === 'paid').length})
            </TabsTrigger>
            <TabsTrigger 
              value="reserved" 
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 text-xs md:text-sm py-2 md:py-3"
            >
              Reserved ({orders.filter(o => o.status === 'reserved').length})
            </TabsTrigger>
            <TabsTrigger 
              value="expired" 
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 text-xs md:text-sm py-2 md:py-3"
            >
              Expired ({orders.filter(o => o.status === 'expired').length})
            </TabsTrigger>
            <TabsTrigger 
              value="notified" 
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 text-xs md:text-sm py-2 md:py-3"
            >
              Notified ({orders.filter(o => o.status === 'notified').length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <div className={`grid grid-cols-1 ${isMobile ? 'gap-4' : 'md:grid-cols-2 lg:grid-cols-3 gap-6'}`}>
              {filteredOrders.map((order) => (
                <Card key={order.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedOrder(order)}>
                  <div className="relative">
                    <div className={`${isMobile ? 'aspect-[4/3]' : 'aspect-video'}`}>
                      <ImageWithFallback 
                        src={order.mediaSpace.image} 
                        alt={order.mediaSpace.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute top-2 right-2">
                      {getStatusBadge(order.status)}
                    </div>
                    {order.isFromPaymentSystem && (
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-purple-600 text-white text-xs">
                          <CreditCard className="w-3 h-3 mr-1" />
                          Payment System
                        </Badge>
                      </div>
                    )}
                    {order.itemCount && order.itemCount > 1 && (
                      <div className="absolute bottom-2 left-2">
                        <Badge className="bg-blue-600 text-white text-xs">
                          {order.itemCount} Items
                        </Badge>
                      </div>
                    )}
                  </div>

                  <div className={`${isMobile ? 'p-3' : 'p-4'}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-medium ${isMobile ? 'text-sm' : 'text-sm'} truncate`}>
                          {order.mediaSpace.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">{order.mediaSpace.type}</p>
                        <p className="text-xs text-muted-foreground truncate">{order.mediaSpace.dimensions}</p>
                      </div>
                      <div className="text-right ml-2">
                        <p className={`${isMobile ? 'text-sm' : 'text-sm'} font-medium`}>
                          ₦{order.mediaSpace.cost.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">/month</p>
                      </div>
                    </div>

                    <div className={`space-y-1.5 ${isMobile ? 'mb-2' : 'mb-3'}`}>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Impressions</span>
                        <span className="font-medium">{order.mediaSpace.impressions}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Duration</span>
                        <span className="font-medium">{order.mediaSpace.duration}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Order Date</span>
                        <span className="font-medium">{new Date(order.placedDate).toLocaleDateString()}</span>
                      </div>
                      {order.paymentMethod && (
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">Payment Method</span>
                          <span className="font-medium">{order.paymentMethod}</span>
                        </div>
                      )}
                    </div>

                    <div className={`${isMobile ? 'mb-2' : 'mb-3'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 min-w-0 flex-1">
                          <MapPin className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                          <span className="text-xs text-muted-foreground truncate">
                            {order.mediaSpace.location}
                          </span>
                        </div>
                        <div className="ml-2">
                          {getPaymentTypeBadge(order.paymentType)}
                        </div>
                      </div>
                    </div>

                    {order.status === 'reserved' ? (
                      <div className="space-y-2">
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2">
                          <div className="flex items-center justify-between text-yellow-800">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span className="text-xs font-medium">
                                Time Remaining:
                              </span>
                            </div>
                            <span className="text-xs font-mono">
                              {(() => {
                                // Find the actual reservation to get the countdown
                                const actualReservation = userReservations.find(r => 
                                  r.id.replace(/^RSV-/, '') === order.id
                                );
                                return actualReservation ? countdowns[actualReservation.id] || 'Calculating...' : 'N/A';
                              })()}
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedOrder(order);
                            }}
                            className="text-xs"
                          >
                            View Details
                          </Button>
                          <Button 
                            variant="default" 
                            size="sm"
                            className="text-xs bg-green-600 hover:bg-green-700"
                            onClick={(e) => {
                              e.stopPropagation();
                              // Find the actual reservation ID from userReservations
                              const actualReservation = userReservations.find(r => 
                                r.id.replace(/^RSV-/, '') === order.id
                              );
                              
                              if (actualReservation && countdowns[actualReservation.id] !== 'Expired') {
                                try {
                                  const orderId = finalizeReservation(actualReservation.id, {
                                    paymentStatus: 'paid',
                                    status: 'confirmed'
                                  });
                                  toast.success('Order finalized successfully!', {
                                    description: `Final Order ID: ${orderId}`
                                  });
                                } catch (error) {
                                  toast.error('Failed to finalize order');
                                }
                              } else {
                                toast.error('Reservation has expired or not found');
                              }
                            }}
                            disabled={(() => {
                              const actualReservation = userReservations.find(r => 
                                r.id.replace(/^RSV-/, '') === order.id
                              );
                              return actualReservation ? countdowns[actualReservation.id] === 'Expired' : true;
                            })()}
                          >
                            <ShoppingCart className="w-3 h-3 mr-1" />
                            Finalize Order
                          </Button>
                        </div>
                      </div>
                    ) : order.status === 'paid' ? (
                      <div className="space-y-2">
                        {/* Payment summary for paid orders */}
                        <div className="bg-green-50 border border-green-200 rounded-lg p-2">
                          <div className="flex items-center justify-between text-green-800">
                            <div className="flex items-center space-x-1">
                              <CheckCircle2 className="w-3 h-3" />
                              <span className="text-xs font-medium">Payment Confirmed</span>
                            </div>
                            <span className="text-xs font-medium">
                              ₦{order.total.toLocaleString()}
                            </span>
                          </div>
                          {order.paymentType === 'recurring' && order.recurringDetails && (
                            <div className="mt-1 text-xs text-green-700">
                              Next payment: {order.recurringDetails.startDate ? new Date(order.recurringDetails.startDate).toLocaleDateString() : 'TBD'}
                            </div>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedOrder(order);
                            }}
                            className="text-xs"
                          >
                            View Details
                          </Button>
                          {order.invoiceUrl ? (
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="text-xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                toast.success('Invoice download started');
                                // In a real app, this would download the invoice
                              }}
                            >
                              <Download className="w-3 h-3 mr-1" />
                              Invoice
                            </Button>
                          ) : (
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="text-xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                toast.info('Generating invoice...', {
                                  description: 'Your invoice will be ready shortly'
                                });
                              }}
                            >
                              <Receipt className="w-3 h-3 mr-1" />
                              Generate Invoice
                            </Button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <Button 
                        variant="default" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrder(order);
                        }}
                        className="w-full text-xs"
                      >
                        View Details
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>

            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">
                  {activeTab === 'paid' ? 'No paid orders' : 
                   activeTab === 'reserved' ? 'No reserved orders' :
                   activeTab === 'expired' ? 'No expired orders' : 'No notified orders'}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {activeTab === 'paid' ? 'Your paid orders will appear here' :
                   activeTab === 'reserved' ? 'Your reserved orders will appear here' :
                   activeTab === 'expired' ? 'Your expired orders will appear here' : 'Your notified orders will appear here'}
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}