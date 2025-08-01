import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useSharedData } from '../hooks/useSharedData';
import { toast } from 'sonner@2.0.3';
import { 
  ArrowLeft, Calendar, MapPin, Building2, User, Mail, Phone, 
  CreditCard, Receipt, Download, Eye, Edit, Trash2, Clock,
  TrendingUp, BarChart3, Camera, FileText, CheckCircle2,
  AlertCircle, DollarSign, Package, Settings, RefreshCw,
  MessageCircle, Star, ThumbsUp, Flag, Share2, ExternalLink,
  Printer, Truck, PlayCircle, PauseCircle, StopCircle, Target
} from 'lucide-react';

interface MediaOrder {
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
  isFromPaymentSystem?: boolean;
  paymentMethod?: string;
  paymentFrequency?: 'onetime' | 'recurring';
  recurringDetails?: any;
  invoiceUrl?: string;
  nextPaymentDate?: string;
  itemCount?: number;
}

interface OrderDetailsViewProps {
  order: MediaOrder;
  onBack: () => void;
  currentUser?: any;
}

export function OrderDetailsView({ order, onBack, currentUser }: OrderDetailsViewProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const { getPaidOrdersByBuyer, getPaidOrdersByMediaOwner, mediaSpaces, campaigns } = useSharedData();

  // Get detailed order information from shared data
  const getDetailedOrderInfo = () => {
    let detailedOrder = null;
    let relatedMediaSpace = null;
    let relatedCampaigns = [];

    // Try to find the order in paid orders
    if (currentUser) {
      const userPaidOrders = currentUser.role === 'media-buyer' 
        ? getPaidOrdersByBuyer(currentUser.id)
        : getPaidOrdersByMediaOwner(currentUser.id);
      
      detailedOrder = userPaidOrders.find(po => 
        po.orderId === order.id || po.orderId.includes(order.orderNumber)
      );
    }

    // Find related media space
    relatedMediaSpace = mediaSpaces.find(space => 
      space.title === order.mediaSpace.name || 
      space.name === order.mediaSpace.name
    );

    // Find related campaigns
    if (relatedMediaSpace) {
      relatedCampaigns = campaigns.filter(campaign => 
        campaign.mediaSpaceId === relatedMediaSpace.id
      );
    }

    return { detailedOrder, relatedMediaSpace, relatedCampaigns };
  };

  const { detailedOrder, relatedMediaSpace, relatedCampaigns } = getDetailedOrderInfo();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800">PAID</Badge>;
      case 'reserved':
        return <Badge className="bg-yellow-100 text-yellow-800">RESERVED</Badge>;
      case 'expired':
        return <Badge className="bg-red-100 text-red-800">EXPIRED</Badge>;
      case 'notified':
        return <Badge className="bg-blue-100 text-blue-800">NOTIFIED</Badge>;
      default:
        return <Badge variant="secondary">{status.toUpperCase()}</Badge>;
    }
  };

  const getCampaignStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>;
  };

  const getProgressStatus = () => {
    if (order.status === 'paid' && order.campaignStatus === 'active') {
      return { progress: 75, stage: 'Campaign Active', color: 'bg-green-600' };
    } else if (order.status === 'paid') {
      return { progress: 50, stage: 'Payment Confirmed', color: 'bg-blue-600' };
    } else if (order.status === 'reserved') {
      return { progress: 25, stage: 'Reserved', color: 'bg-yellow-600' };
    } else {
      return { progress: 0, stage: 'Expired/Cancelled', color: 'bg-red-600' };
    }
  };

  const progressStatus = getProgressStatus();

  const handleContactManager = () => {
    toast.info(`Contacting ${order.accountManager.name}...`);
  };

  const handleDownloadInvoice = () => {
    toast.success('Invoice download started');
  };

  const handleEditOrder = () => {
    if (order.isFromPaymentSystem) {
      toast.info('Payment system orders cannot be edited directly');
      return;
    }
    toast.info('Edit order functionality');
  };

  const handleCancelOrder = () => {
    if (order.isFromPaymentSystem) {
      toast.info('Payment system orders cannot be cancelled from this interface');
      return;
    }
    toast.info('Cancel order functionality');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Orders</span>
          </Button>
          <div>
            <h1 className="text-2xl font-medium">Order Details</h1>
            <p className="text-muted-foreground">Order #{order.orderNumber}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {getStatusBadge(order.status)}
          {order.isFromPaymentSystem && (
            <Badge className="bg-purple-100 text-purple-800">
              <CreditCard className="w-3 h-3 mr-1" />
              Payment System
            </Badge>
          )}
          {order.itemCount && order.itemCount > 1 && (
            <Badge className="bg-blue-100 text-blue-800">
              {order.itemCount} Items
            </Badge>
          )}
        </div>
      </div>

      {/* Quick Status Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Progress Status */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Order Progress</span>
                <span className="text-sm text-muted-foreground">{progressStatus.progress}%</span>
              </div>
              <Progress value={progressStatus.progress} className="mb-2" />
              <p className="text-sm text-muted-foreground">{progressStatus.stage}</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <p className="text-xl font-semibold">₦{order.total.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Campaign Status</p>
                {getCampaignStatusBadge(order.campaignStatus)}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full" onClick={handleContactManager}>
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact Manager
              </Button>
              <Button variant="outline" size="sm" className="w-full" onClick={handleDownloadInvoice}>
                <Download className="w-4 h-4 mr-2" />
                Download Invoice
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="media">Media Details</TabsTrigger>
          <TabsTrigger value="payment">Payment</TabsTrigger>
          <TabsTrigger value="campaign">Campaign</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Media Space Overview */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="w-5 h-5" />
                  <span>Media Space Overview</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex space-x-4">
                  <div className="aspect-video w-48 flex-shrink-0">
                    <ImageWithFallback
                      src={order.mediaSpace.image}
                      alt={order.mediaSpace.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="font-medium">{order.mediaSpace.name}</h3>
                    <p className="text-sm text-muted-foreground">{order.mediaSpace.type}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Location:</span>
                        <p className="font-medium">{order.mediaSpace.location}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Dimensions:</span>
                        <p className="font-medium">{order.mediaSpace.dimensions}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Duration:</span>
                        <p className="font-medium">{order.mediaSpace.duration}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Impressions:</span>
                        <p className="font-medium">{order.mediaSpace.impressions}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Media Information */}
                {relatedMediaSpace && (
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">Additional Media Information</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Features:</span>
                        <div className="mt-1">
                          {relatedMediaSpace.features.map((feature, index) => (
                            <Badge key={index} variant="outline" className="mr-1 mb-1 text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Specifications:</span>
                        <ul className="mt-1 text-xs space-y-1">
                          <li>Illumination: {relatedMediaSpace.specifications.illumination}</li>
                          <li>Material: {relatedMediaSpace.specifications.material}</li>
                          <li>Traffic: {relatedMediaSpace.specifications.traffic}</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Account Manager */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Account Manager</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <ImageWithFallback
                      src={order.accountManager.avatar}
                      alt={order.accountManager.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium">{order.accountManager.name}</p>
                    <p className="text-sm text-muted-foreground">{order.accountManager.location}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full" onClick={handleContactManager}>
                    <Mail className="w-4 h-4 mr-2" />
                    {order.accountManager.email}
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    {order.accountManager.phone}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Receipt className="w-5 h-5" />
                <span>Order Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground">Order Date</p>
                  <p className="font-medium">{new Date(order.placedDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Method</p>
                  <p className="font-medium">{order.paymentMethod || 'Credit Card'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Type</p>
                  <p className="font-medium">{order.paymentDetails.frequency}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Expiration</p>
                  <p className="font-medium">{order.expirationDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Media Details Tab */}
        <TabsContent value="media" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Media Gallery */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Camera className="w-5 h-5" />
                  <span>Media Gallery</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video mb-4">
                  <ImageWithFallback
                    src={order.mediaSpace.image}
                    alt={order.mediaSpace.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                {relatedMediaSpace && relatedMediaSpace.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {relatedMediaSpace.images.slice(0, 4).map((image, index) => (
                      <div key={index} className="aspect-square">
                        <ImageWithFallback
                          src={image}
                          alt={`${order.mediaSpace.name} - Image ${index + 1}`}
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Detailed Specifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5" />
                  <span>Specifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Type:</span>
                    <p className="font-medium">{order.mediaSpace.type}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Dimensions:</span>
                    <p className="font-medium">{order.mediaSpace.dimensions}</p>
                  </div>
                  {relatedMediaSpace && (
                    <>
                      <div>
                        <span className="text-muted-foreground">Illumination:</span>
                        <p className="font-medium">{relatedMediaSpace.specifications.illumination}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Material:</span>
                        <p className="font-medium">{relatedMediaSpace.specifications.material}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Visibility:</span>
                        <p className="font-medium">{relatedMediaSpace.specifications.visibility}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Traffic:</span>
                        <p className="font-medium">{relatedMediaSpace.specifications.traffic}</p>
                      </div>
                    </>
                  )}
                </div>

                {relatedMediaSpace && (
                  <div className="mt-4">
                    <span className="text-muted-foreground">Features:</span>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {relatedMediaSpace.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Location Details */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span>Location Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Address Information</h4>
                    <p className="text-sm text-muted-foreground mb-2">Full Address:</p>
                    <p className="font-medium">{order.mediaSpace.location}</p>
                    
                    {relatedMediaSpace && (
                      <div className="mt-4 text-sm">
                        <p><span className="text-muted-foreground">City:</span> {relatedMediaSpace.location.city}</p>
                        <p><span className="text-muted-foreground">State:</span> {relatedMediaSpace.location.state}</p>
                        <p><span className="text-muted-foreground">Coordinates:</span> {relatedMediaSpace.location.coordinates.lat}, {relatedMediaSpace.location.coordinates.lng}</p>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Media Owner Information</h4>
                    {relatedMediaSpace && (
                      <div className="space-y-2 text-sm">
                        <p><span className="text-muted-foreground">Owner:</span> {relatedMediaSpace.owner.name}</p>
                        <p><span className="text-muted-foreground">Company:</span> {relatedMediaSpace.owner.company}</p>
                        <p><span className="text-muted-foreground">Email:</span> {relatedMediaSpace.owner.email}</p>
                        <p><span className="text-muted-foreground">Phone:</span> {relatedMediaSpace.owner.phone}</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Payment Tab */}
        <TabsContent value="payment" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Payment Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="w-5 h-5" />
                  <span>Payment Summary</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Media Space</span>
                    <span>₦{order.paymentDetails.breakdown.mediaSpace.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Printing</span>
                    <span>₦{order.paymentDetails.breakdown.printing.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vetting</span>
                    <span>₦{order.paymentDetails.breakdown.vetting.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">VAT</span>
                    <span>₦{order.paymentDetails.breakdown.vat.toLocaleString()}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium text-lg">
                    <span>Total</span>
                    <span>₦{order.total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-900">Payment Confirmed</span>
                  </div>
                  <p className="text-xs text-green-700 mt-1">
                    Payment of ₦{order.total.toLocaleString()} was successfully processed on {new Date(order.placedDate).toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Payment Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Receipt className="w-5 h-5" />
                  <span>Payment Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Payment Method:</span>
                    <p className="font-medium">{order.paymentMethod || 'Credit Card'}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Payment Type:</span>
                    <p className="font-medium">{order.paymentDetails.frequency}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Transaction Date:</span>
                    <p className="font-medium">{new Date(order.placedDate).toLocaleDateString()}</p>
                  </div>
                  {order.paymentType === 'recurring' && (
                    <>
                      <div>
                        <span className="text-muted-foreground">Billing Cycle:</span>
                        <p className="font-medium">{order.paymentDetails.repeat}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Next Payment:</span>
                        <p className="font-medium">{order.nextPaymentDate || 'TBD'}</p>
                      </div>
                    </>
                  )}
                </div>

                <div className="space-y-2">
                  <Button variant="outline" className="w-full" onClick={handleDownloadInvoice}>
                    <Download className="w-4 h-4 mr-2" />
                    Download Invoice
                  </Button>
                  {order.invoiceUrl && (
                    <Button variant="outline" className="w-full">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Online
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Detailed Payment Information */}
            {detailedOrder && (
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <span>Detailed Payment Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">Order Information</h4>
                      <div className="text-sm space-y-1">
                        <p><span className="text-muted-foreground">Order ID:</span> {detailedOrder.orderId}</p>
                        <p><span className="text-muted-foreground">Status:</span> {detailedOrder.status}</p>
                        <p><span className="text-muted-foreground">Created:</span> {new Date(detailedOrder.createdAt).toLocaleDateString()}</p>
                        <p><span className="text-muted-foreground">Payment Date:</span> {new Date(detailedOrder.paymentDate).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Buyer Information</h4>
                      <div className="text-sm space-y-1">
                        <p><span className="text-muted-foreground">Name:</span> {detailedOrder.buyer?.name || detailedOrder.userEmail}</p>
                        <p><span className="text-muted-foreground">Company:</span> {detailedOrder.buyer?.company || 'N/A'}</p>
                        <p><span className="text-muted-foreground">Email:</span> {detailedOrder.buyer?.email || detailedOrder.userEmail}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Additional Details</h4>
                      <div className="text-sm space-y-1">
                        <p><span className="text-muted-foreground">Items:</span> {detailedOrder.items?.length || 1}</p>
                        <p><span className="text-muted-foreground">Payment Frequency:</span> {detailedOrder.paymentFrequency}</p>
                        <p><span className="text-muted-foreground">Invoice Generated:</span> {detailedOrder.generateInvoice ? 'Yes' : 'No'}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Campaign Tab */}
        <TabsContent value="campaign" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Campaign Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5" />
                  <span>Campaign Status</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Current Status</span>
                  {getCampaignStatusBadge(order.campaignStatus)}
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Duration</span>
                    <span>{order.mediaSpace.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Estimated Impressions</span>
                    <span>{order.mediaSpace.impressions}</span>
                  </div>
                </div>

                {order.campaignStatus === 'active' && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-2">
                      <PlayCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-900">Campaign is Live</span>
                    </div>
                    <p className="text-xs text-green-700 mt-1">
                      Your advertisement is currently being displayed and generating impressions.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Related Campaigns */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Related Campaigns</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {relatedCampaigns.length > 0 ? (
                  <div className="space-y-3">
                    {relatedCampaigns.slice(0, 3).map((campaign) => (
                      <div key={campaign.id} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm">{campaign.name}</h4>
                          <Badge 
                            className={`text-xs ${
                              campaign.status === 'active' ? 'bg-green-100 text-green-800' : 
                              campaign.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {campaign.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{campaign.description}</p>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-muted-foreground">Budget:</span>
                            <p>₦{campaign.budget.toLocaleString()}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Spent:</span>
                            <p>₦{campaign.spent.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <Target className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No related campaigns found</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Key Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Key Metrics</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-2xl font-semibold">{order.mediaSpace.impressions}</p>
                  <p className="text-sm text-muted-foreground">Estimated Impressions</p>
                </div>
                
                {relatedMediaSpace && (
                  <div className="grid grid-cols-1 gap-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Reach</span>
                      <span>{(relatedMediaSpace.analytics.reach / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Frequency</span>
                      <span>{relatedMediaSpace.analytics.frequency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Impressions</span>
                      <span>{(relatedMediaSpace.analytics.impressions / 1000).toFixed(0)}k</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Performance Insights */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Performance Insights</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-900">Location Performance</h4>
                      <p className="text-sm text-blue-700 mt-1">
                        High-traffic area with excellent visibility during peak hours.
                      </p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-green-900">Audience Reach</h4>
                      <p className="text-sm text-green-700 mt-1">
                        Reaching target demographics with optimal frequency.
                      </p>
                    </div>
                  </div>
                  
                  {order.campaignStatus === 'active' && (
                    <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <h4 className="font-medium text-yellow-900">Live Performance</h4>
                      <p className="text-sm text-yellow-700 mt-1">
                        Campaign is currently active and performance data will be updated in real-time.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Timeline Tab */}
        <TabsContent value="timeline" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Order Timeline</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Timeline items */}
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium">Order Placed</h4>
                    <p className="text-sm text-muted-foreground">{new Date(order.placedDate).toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Order was successfully submitted</p>
                  </div>
                </div>

                {order.status === 'paid' && (
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">Payment Confirmed</h4>
                      <p className="text-sm text-muted-foreground">{new Date(order.placedDate).toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Payment of ₦{order.total.toLocaleString()} was processed</p>
                    </div>
                  </div>
                )}

                {order.campaignStatus === 'active' && (
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-medium">Campaign Activated</h4>
                      <p className="text-sm text-muted-foreground">Campaign is now live and displaying</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-muted-foreground">Campaign Completion</h4>
                    <p className="text-sm text-muted-foreground">{order.expirationDate}</p>
                    <p className="text-xs text-muted-foreground">Estimated completion date</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-6 border-t">
        <div className="flex space-x-3">
          <Button variant="outline" onClick={handleContactManager}>
            <MessageCircle className="w-4 h-4 mr-2" />
            Contact Support
          </Button>
          <Button variant="outline" onClick={handleDownloadInvoice}>
            <Download className="w-4 h-4 mr-2" />
            Download Documents
          </Button>
        </div>

        <div className="flex space-x-3">
          {!order.isFromPaymentSystem && (
            <>
              <Button variant="outline" onClick={handleEditOrder}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Order
              </Button>
              <Button variant="destructive" onClick={handleCancelOrder}>
                <Trash2 className="w-4 h-4 mr-2" />
                Cancel Order
              </Button>
            </>
          )}
          <Button onClick={() => toast.info('Share functionality')}>
            <Share2 className="w-4 h-4 mr-2" />
            Share Order
          </Button>
        </div>
      </div>
    </div>
  );
}