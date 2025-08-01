import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Progress } from './ui/progress';
import { Textarea } from './ui/textarea';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import {
  CreditCard,
  Download,
  Search,
  Filter,
  Eye,
  RefreshCcw,
  AlertCircle,
  CheckCircle,
  XCircle,
  Calendar,
  DollarSign,
  Receipt,
  TrendingUp,
  TrendingDown,
  Plus,
  Edit,
  Trash2,
  FileText,
  Send,
  Clock,
  CheckSquare,
  X,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard as CardIcon,
  PaypalIcon,
  Banknote,
  Loader2,
  Archive,
  Star,
  MessageSquare
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';

interface Payment {
  id: string;
  mediaName: string;
  mediaLocation: string;
  mediaImage: string;
  amount: number;
  currency: string;
  date: string;
  status: 'paid' | 'pending' | 'failed' | 'reversed' | 'processing';
  campaignName: string;
  duration: string;
  paymentMethod: string;
  transactionId: string;
  refundAmount?: number;
  refundDate?: string;
  refundReason?: string;
  invoice?: string;
  notes?: string;
  dueDate?: string;
  lastFourDigits?: string;
  merchantFee?: number;
  netAmount?: number;
}

interface PaymentMethod {
  id: string;
  type: 'credit_card' | 'bank_account' | 'paypal' | 'wallet';
  name: string;
  lastFour: string;
  isDefault: boolean;
  expiryDate?: string;
  bankName?: string;
}

interface Invoice {
  id: string;
  number: string;
  date: string;
  dueDate: string;
  amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  clientName: string;
  items: Array<{
    description: string;
    quantity: number;
    rate: number;
    amount: number;
  }>;
}

const mockPayments: Payment[] = [
  {
    id: 'PAY-001',
    mediaName: 'Lagos Island Digital Billboard',
    mediaLocation: 'Victoria Island, Lagos',
    mediaImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop',
    amount: 450000,
    currency: '₦',
    date: '2024-01-15',
    status: 'paid',
    campaignName: 'Tesla Model Y Launch',
    duration: '30 days',
    paymentMethod: 'Credit Card',
    transactionId: 'TXN-789123456',
    invoice: 'INV-001-2024',
    lastFourDigits: '4567',
    merchantFee: 13500,
    netAmount: 436500,
    notes: 'Campaign executed successfully'
  },
  {
    id: 'PAY-002',
    mediaName: 'Abuja Highway LED Display',
    mediaLocation: 'Central Business District, Abuja',
    mediaImage: 'https://images.unsplash.com/photo-1516981988155-40b4a0163cc4?w=400&h=300&fit=crop',
    amount: 320000,
    currency: '₦',
    date: '2024-01-10',
    status: 'reversed',
    campaignName: 'Nike Air Max Campaign',
    duration: '14 days',
    paymentMethod: 'Bank Transfer',
    transactionId: 'TXN-789123457',
    refundAmount: 320000,
    refundDate: '2024-01-18',
    refundReason: 'Campaign cancelled by advertiser',
    invoice: 'INV-002-2024',
    merchantFee: 9600,
    netAmount: 310400
  },
  {
    id: 'PAY-003',
    mediaName: 'Port Harcourt Mall Digital Screen',
    mediaLocation: 'GRA, Port Harcourt',
    mediaImage: 'https://images.unsplash.com/photo-1573152143286-0c422b4d2175?w=400&h=300&fit=crop',
    amount: 180000,
    currency: '₦',
    date: '2024-01-05',
    status: 'pending',
    campaignName: 'Coca-Cola Summer Campaign',
    duration: '21 days',
    paymentMethod: 'Credit Card',
    transactionId: 'TXN-789123458',
    invoice: 'INV-003-2024',
    dueDate: '2024-01-20',
    lastFourDigits: '8901',
    merchantFee: 5400,
    netAmount: 174600
  },
  {
    id: 'PAY-004',
    mediaName: 'Kano City LED Billboard',
    mediaLocation: 'Sabon Gari, Kano',
    mediaImage: 'https://images.unsplash.com/photo-1573152143286-0c422b4d2175?w=400&h=300&fit=crop',
    amount: 275000,
    currency: '₦',
    date: '2023-12-28',
    status: 'failed',
    campaignName: 'MTN Data Campaign',
    duration: '30 days',
    paymentMethod: 'Bank Transfer',
    transactionId: 'TXN-789123459',
    invoice: 'INV-004-2024',
    merchantFee: 8250,
    netAmount: 266750,
    notes: 'Payment failed due to insufficient funds'
  },
  {
    id: 'PAY-005',
    mediaName: 'Ibadan Ring Road Digital Display',
    mediaLocation: 'Ringroad, Ibadan',
    mediaImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop',
    amount: 390000,
    currency: '₦',
    date: '2023-12-20',
    status: 'processing',
    campaignName: 'Samsung Galaxy Launch',
    duration: '45 days',
    paymentMethod: 'Paypal',
    transactionId: 'TXN-789123460',
    invoice: 'INV-005-2024',
    merchantFee: 11700,
    netAmount: 378300
  }
];

const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'PM-001',
    type: 'credit_card',
    name: 'Visa ending in 4567',
    lastFour: '4567',
    isDefault: true,
    expiryDate: '12/2026'
  },
  {
    id: 'PM-002',
    type: 'credit_card',
    name: 'Mastercard ending in 8901',
    lastFour: '8901',
    isDefault: false,
    expiryDate: '08/2025'
  },
  {
    id: 'PM-003',
    type: 'bank_account',
    name: 'GTBank Business Account',
    lastFour: '2345',
    isDefault: false,
    bankName: 'Guaranty Trust Bank'
  }
];

const mockInvoices: Invoice[] = [
  {
    id: 'INV-001',
    number: 'INV-001-2024',
    date: '2024-01-15',
    dueDate: '2024-02-15',
    amount: 450000,
    status: 'paid',
    clientName: 'Premium Ad Agency',
    items: [
      { description: 'Lagos Island Digital Billboard - 30 days', quantity: 1, rate: 450000, amount: 450000 }
    ]
  },
  {
    id: 'INV-002',
    number: 'INV-002-2024',
    date: '2024-01-10',
    dueDate: '2024-02-10',
    amount: 320000,
    status: 'cancelled',
    clientName: 'Nike Marketing Ltd',
    items: [
      { description: 'Abuja Highway LED Display - 14 days', quantity: 1, rate: 320000, amount: 320000 }
    ]
  },
  {
    id: 'INV-003',
    number: 'INV-003-2024',
    date: '2024-01-05',
    dueDate: '2024-02-05',
    amount: 180000,
    status: 'overdue',
    clientName: 'Coca Cola Nigeria',
    items: [
      { description: 'Port Harcourt Mall Digital Screen - 21 days', quantity: 1, rate: 180000, amount: 180000 }
    ]
  }
];

// Chart data
const monthlySpendingData = [
  { month: 'Jul', amount: 280000, transactions: 4 },
  { month: 'Aug', amount: 420000, transactions: 6 },
  { month: 'Sep', amount: 380000, transactions: 5 },
  { month: 'Oct', amount: 560000, transactions: 8 },
  { month: 'Nov', amount: 490000, transactions: 7 },
  { month: 'Dec', amount: 650000, transactions: 9 },
  { month: 'Jan', amount: 970000, transactions: 12 }
];

const paymentMethodData = [
  { method: 'Credit Card', amount: 850000, percentage: 55, color: '#3b82f6' },
  { method: 'Bank Transfer', amount: 480000, percentage: 31, color: '#10b981' },
  { method: 'PayPal', amount: 215000, percentage: 14, color: '#f59e0b' }
];

const statusData = [
  { status: 'Paid', count: 8, color: '#10b981' },
  { status: 'Pending', count: 3, color: '#f59e0b' },
  { status: 'Failed', count: 2, color: '#ef4444' },
  { status: 'Reversed', count: 1, color: '#6b7280' }
];

export function BillingDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(mockPaymentMethods);
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [payments, setPayments] = useState<Payment[]>(mockPayments);
  const [isExporting, setIsExporting] = useState(false);
  const [showRefundDialog, setShowRefundDialog] = useState(false);
  const [showAddPaymentMethod, setShowAddPaymentMethod] = useState(false);
  const [showInvoiceDialog, setShowInvoiceDialog] = useState(false);
  const [refundReason, setRefundReason] = useState('');
  const [refundAmount, setRefundAmount] = useState(0);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Filter logic with date filtering
  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.mediaName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.campaignName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
    
    // Date filtering logic
    const paymentDate = new Date(payment.date);
    const now = new Date();
    let matchesDate = true;
    
    switch (dateFilter) {
      case 'today':
        matchesDate = paymentDate.toDateString() === now.toDateString();
        break;
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        matchesDate = paymentDate >= weekAgo;
        break;
      case 'month':
        matchesDate = paymentDate.getMonth() === now.getMonth() && 
                     paymentDate.getFullYear() === now.getFullYear();
        break;
      case 'quarter':
        const currentQuarter = Math.floor(now.getMonth() / 3);
        const paymentQuarter = Math.floor(paymentDate.getMonth() / 3);
        matchesDate = paymentQuarter === currentQuarter && 
                     paymentDate.getFullYear() === now.getFullYear();
        break;
      default:
        matchesDate = true;
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  // Calculate totals based on filtered data
  const totalSpent = filteredPayments
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalReversed = filteredPayments
    .filter(p => p.status === 'reversed')
    .reduce((sum, p) => sum + (p.refundAmount || 0), 0);

  const pendingPayments = filteredPayments.filter(p => p.status === 'pending').length;
  
  const thisMonthSpent = filteredPayments
    .filter(p => {
      const paymentDate = new Date(p.date);
      const now = new Date();
      return paymentDate.getMonth() === now.getMonth() && 
             paymentDate.getFullYear() === now.getFullYear() &&
             p.status === 'paid';
    })
    .reduce((sum, p) => sum + p.amount, 0);

  // Export functionality
  const handleExportStatement = async () => {
    setIsExporting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate CSV content
      const csvContent = generateCSVContent(filteredPayments);
      
      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `billing-statement-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success('Statement exported successfully!', {
        description: 'Your billing statement has been downloaded.'
      });
    } catch (error) {
      toast.error('Export failed', {
        description: 'Please try again later.'
      });
    } finally {
      setIsExporting(false);
    }
  };

  const generateCSVContent = (data: Payment[]) => {
    const headers = ['Date', 'Transaction ID', 'Media Space', 'Campaign', 'Amount', 'Status', 'Payment Method'];
    const rows = data.map(payment => [
      new Date(payment.date).toLocaleDateString(),
      payment.transactionId,
      payment.mediaName,
      payment.campaignName,
      `${payment.currency}${payment.amount}`,
      payment.status,
      payment.paymentMethod
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  };

  // Refund functionality
  const handleRefund = async () => {
    if (!selectedPayment) return;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Update payment status
      const updatedPayments = payments.map(p => 
        p.id === selectedPayment.id 
          ? { 
              ...p, 
              status: 'reversed' as const, 
              refundAmount: refundAmount || p.amount,
              refundDate: new Date().toISOString().split('T')[0],
              refundReason
            }
          : p
      );
      
      setPayments(updatedPayments);
      setShowRefundDialog(false);
      setRefundReason('');
      setRefundAmount(0);
      
      toast.success('Refund processed successfully!', {
        description: `₦${(refundAmount || selectedPayment.amount).toLocaleString()} has been refunded.`
      });
    } catch (error) {
      toast.error('Refund failed', {
        description: 'Please try again later.'
      });
    }
  };

  // Download receipt functionality
  const handleDownloadReceipt = async (payment: Payment) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Receipt downloaded!', {
        description: `Receipt for ${payment.transactionId} has been downloaded.`
      });
    } catch (error) {
      toast.error('Download failed', {
        description: 'Please try again later.'
      });
    }
  };

  // Retry payment functionality
  const handleRetryPayment = async (paymentId: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const updatedPayments = payments.map(p => 
        p.id === paymentId 
          ? { ...p, status: 'processing' as const }
          : p
      );
      
      setPayments(updatedPayments);
      
      toast.success('Payment retry initiated!', {
        description: 'We are processing your payment. You will receive an update shortly.'
      });
    } catch (error) {
      toast.error('Retry failed', {
        description: 'Please try again later.'
      });
    }
  };

  // Add payment method functionality
  const handleAddPaymentMethod = async (methodData: any) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newMethod: PaymentMethod = {
        id: `PM-${Date.now()}`,
        type: methodData.type,
        name: methodData.name,
        lastFour: methodData.lastFour,
        isDefault: methodData.isDefault,
        expiryDate: methodData.expiryDate,
        bankName: methodData.bankName
      };
      
      setPaymentMethods([...paymentMethods, newMethod]);
      setShowAddPaymentMethod(false);
      
      toast.success('Payment method added!', {
        description: 'Your new payment method has been saved.'
      });
    } catch (error) {
      toast.error('Failed to add payment method', {
        description: 'Please try again later.'
      });
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case 'processing':
        return <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'reversed':
        return <RefreshCcw className="w-4 h-4 text-blue-600" />;
      default:
        return null;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'paid':
        return 'default';
      case 'pending':
        return 'secondary';
      case 'processing':
        return 'outline';
      case 'failed':
        return 'destructive';
      case 'reversed':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  const getPaymentMethodIcon = (type: string) => {
    switch (type) {
      case 'credit_card':
        return <CreditCard className="w-4 h-4" />;
      case 'bank_account':
        return <Building2 className="w-4 h-4" />;
      case 'paypal':
        return <CardIcon className="w-4 h-4" />;
      case 'wallet':
        return <Banknote className="w-4 h-4" />;
      default:
        return <CreditCard className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Billing & Payments</h1>
          <p className="text-muted-foreground mt-1">
            Track your media purchases, payments, and refunds
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={() => setShowAddPaymentMethod(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Payment Method
          </Button>
          <Button 
            onClick={handleExportStatement}
            disabled={isExporting}
            className="flex items-center space-x-2"
          >
            {isExporting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>{isExporting ? 'Exporting...' : 'Export Statement'}</span>
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">₦{totalSpent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              +12.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reversed</CardTitle>
            <RefreshCcw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">₦{totalReversed.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline w-3 h-3 mr-1" />
              {filteredPayments.filter(p => p.status === 'reversed').length} transactions reversed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{pendingPayments}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting confirmation
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">₦{thisMonthSpent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {filteredPayments.filter(p => {
                const paymentDate = new Date(p.date);
                const now = new Date();
                return paymentDate.getMonth() === now.getMonth() && 
                       paymentDate.getFullYear() === now.getFullYear();
              }).length} transactions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Spending Trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Spending Trend</CardTitle>
            <CardDescription>Your spending patterns over the last 7 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlySpendingData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    tickFormatter={(value) => `₦${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip 
                    formatter={(value: any) => [`₦${Number(value).toLocaleString()}`, 'Amount']}
                    labelStyle={{ color: '#374151' }}
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="amount"
                    stroke="#3b82f6" 
                    fill="#3b82f6"
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
            <CardDescription>Distribution by payment method</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-32 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentMethodData}
                    cx="50%"
                    cy="50%"
                    innerRadius={25}
                    outerRadius={60}
                    dataKey="amount"
                    startAngle={90}
                    endAngle={450}
                  >
                    {paymentMethodData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="space-y-2">
              {paymentMethodData.map((method, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: method.color }}
                    />
                    <span>{method.method}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">₦{method.amount.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">{method.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Filters and Search */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search payments, campaigns, or transaction IDs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
                <SelectItem value="reversed">Reversed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-[180px]">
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

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>
                {filteredPayments.length} transaction{filteredPayments.length !== 1 ? 's' : ''} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredPayments.slice(0, 5).map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <ImageWithFallback
                        src={payment.mediaImage}
                        alt={payment.mediaName}
                        className="w-12 h-8 object-cover rounded border"
                      />
                      <div>
                        <h4 className="font-medium text-sm">{payment.campaignName}</h4>
                        <p className="text-sm text-muted-foreground">{payment.mediaName}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-medium">₦{payment.amount.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(payment.date).toLocaleDateString()}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(payment.status)}
                        <Badge variant={getStatusBadgeVariant(payment.status)}>
                          {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                        </Badge>
                      </div>
                      
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setSelectedPayment(payment)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredPayments.length > 5 && (
                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={() => setActiveTab('payments')}
                >
                  View All Payments ({filteredPayments.length})
                </Button>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-6">
          {/* Payment History Table */}
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>
                Complete history of your media purchases and transactions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Media Space</TableHead>
                    <TableHead>Campaign</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <ImageWithFallback
                            src={payment.mediaImage}
                            alt={payment.mediaName}
                            className="w-12 h-8 object-cover rounded border"
                          />
                          <div>
                            <div className="font-medium text-sm">{payment.mediaName}</div>
                            <div className="text-xs text-muted-foreground">{payment.mediaLocation}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-sm">{payment.campaignName}</div>
                          <div className="text-xs text-muted-foreground">{payment.duration}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {payment.currency}{payment.amount.toLocaleString()}
                        </div>
                        {payment.status === 'reversed' && payment.refundAmount && (
                          <div className="text-sm text-blue-600">
                            Refunded: {payment.currency}{payment.refundAmount.toLocaleString()}
                          </div>
                        )}
                        {payment.merchantFee && (
                          <div className="text-xs text-muted-foreground">
                            Fee: {payment.currency}{payment.merchantFee.toLocaleString()}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">{new Date(payment.date).toLocaleDateString()}</div>
                        {payment.refundDate && (
                          <div className="text-xs text-muted-foreground">
                            Refunded: {new Date(payment.refundDate).toLocaleDateString()}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(payment.status)}
                          <Badge variant={getStatusBadgeVariant(payment.status)}>
                            {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => setSelectedPayment(payment)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-3xl">
                              <DialogHeader>
                                <DialogTitle>Payment Details</DialogTitle>
                                <DialogDescription>
                                  Transaction ID: {payment.transactionId}
                                </DialogDescription>
                              </DialogHeader>
                              {selectedPayment && (
                                <div className="space-y-6">
                                  {/* Media Details */}
                                  <div className="flex items-start space-x-4">
                                    <ImageWithFallback
                                      src={selectedPayment.mediaImage}
                                      alt={selectedPayment.mediaName}
                                      className="w-24 h-16 object-cover rounded border"
                                    />
                                    <div className="flex-1">
                                      <h3 className="font-medium">{selectedPayment.mediaName}</h3>
                                      <p className="text-muted-foreground">{selectedPayment.mediaLocation}</p>
                                      <p className="text-sm text-muted-foreground">Campaign: {selectedPayment.campaignName}</p>
                                      {selectedPayment.notes && (
                                        <p className="text-sm text-muted-foreground mt-2">{selectedPayment.notes}</p>
                                      )}
                                    </div>
                                  </div>

                                  {/* Payment Information */}
                                  <div className="grid grid-cols-2 gap-6">
                                    <div>
                                      <label className="text-sm font-medium">Amount</label>
                                      <p className="text-lg font-medium">
                                        {selectedPayment.currency}{selectedPayment.amount.toLocaleString()}
                                      </p>
                                      {selectedPayment.merchantFee && (
                                        <p className="text-sm text-muted-foreground">
                                          Merchant Fee: {selectedPayment.currency}{selectedPayment.merchantFee.toLocaleString()}
                                        </p>
                                      )}
                                      {selectedPayment.netAmount && (
                                        <p className="text-sm font-medium text-green-600">
                                          Net Amount: {selectedPayment.currency}{selectedPayment.netAmount.toLocaleString()}
                                        </p>
                                      )}
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Payment Method</label>
                                      <p>{selectedPayment.paymentMethod}</p>
                                      {selectedPayment.lastFourDigits && (
                                        <p className="text-sm text-muted-foreground">
                                          Ending in {selectedPayment.lastFourDigits}
                                        </p>
                                      )}
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Duration</label>
                                      <p>{selectedPayment.duration}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Status</label>
                                      <div className="flex items-center space-x-2">
                                        {getStatusIcon(selectedPayment.status)}
                                        <Badge variant={getStatusBadgeVariant(selectedPayment.status)}>
                                          {selectedPayment.status.charAt(0).toUpperCase() + selectedPayment.status.slice(1)}
                                        </Badge>
                                      </div>
                                    </div>
                                    {selectedPayment.invoice && (
                                      <div>
                                        <label className="text-sm font-medium">Invoice</label>
                                        <p>{selectedPayment.invoice}</p>
                                      </div>
                                    )}
                                    {selectedPayment.dueDate && (
                                      <div>
                                        <label className="text-sm font-medium">Due Date</label>
                                        <p>{new Date(selectedPayment.dueDate).toLocaleDateString()}</p>
                                      </div>
                                    )}
                                  </div>

                                  {/* Refund Information */}
                                  {selectedPayment.status === 'reversed' && (
                                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                      <h4 className="font-medium text-blue-900 mb-2">Refund Information</h4>
                                      <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                          <span className="text-blue-700">Refund Amount:</span>
                                          <span className="font-medium text-blue-900">
                                            {selectedPayment.currency}{selectedPayment.refundAmount?.toLocaleString()}
                                          </span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-blue-700">Refund Date:</span>
                                          <span className="text-blue-900">
                                            {selectedPayment.refundDate && new Date(selectedPayment.refundDate).toLocaleDateString()}
                                          </span>
                                        </div>
                                        <div>
                                          <span className="text-blue-700">Reason:</span>
                                          <p className="text-blue-900 mt-1">{selectedPayment.refundReason}</p>
                                        </div>
                                      </div>
                                    </div>
                                  )}

                                  {/* Actions */}
                                  <div className="flex flex-wrap gap-2">
                                    <Button 
                                      variant="outline" 
                                      onClick={() => handleDownloadReceipt(selectedPayment)}
                                      className="flex items-center space-x-2"
                                    >
                                      <Receipt className="w-4 h-4" />
                                      <span>Download Receipt</span>
                                    </Button>
                                    
                                    {selectedPayment.status === 'paid' && (
                                      <Button 
                                        variant="outline" 
                                        onClick={() => setShowRefundDialog(true)}
                                        className="flex items-center space-x-2"
                                      >
                                        <RefreshCcw className="w-4 h-4" />
                                        <span>Request Refund</span>
                                      </Button>
                                    )}
                                    
                                    {selectedPayment.status === 'failed' && (
                                      <Button 
                                        variant="default"
                                        onClick={() => handleRetryPayment(selectedPayment.id)}
                                        className="flex items-center space-x-2"
                                      >
                                        <RefreshCcw className="w-4 h-4" />
                                        <span>Retry Payment</span>
                                      </Button>
                                    )}
                                    
                                    {selectedPayment.invoice && (
                                      <Button variant="outline" className="flex items-center space-x-2">
                                        <FileText className="w-4 h-4" />
                                        <span>View Invoice</span>
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                          
                          {payment.status === 'failed' && (
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleRetryPayment(payment.id)}
                            >
                              <RefreshCcw className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Methods Tab */}
        <TabsContent value="methods" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Payment Methods</CardTitle>
                  <CardDescription>Manage your payment methods and billing information</CardDescription>
                </div>
                <Button onClick={() => setShowAddPaymentMethod(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Method
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <div key={method.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                        {getPaymentMethodIcon(method.type)}
                      </div>
                      <div>
                        <h4 className="font-medium">{method.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {method.type === 'bank_account' ? method.bankName : `Expires ${method.expiryDate}`}
                        </p>
                        {method.isDefault && (
                          <Badge variant="secondary" className="mt-1">Default</Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      {!method.isDefault && (
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Invoices Tab */}
        <TabsContent value="invoices" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Invoices</CardTitle>
                  <CardDescription>Manage your invoices and billing documents</CardDescription>
                </div>
                <Button onClick={() => setShowInvoiceDialog(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Invoice
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-medium">{invoice.number}</h4>
                        <p className="text-sm text-muted-foreground">{invoice.clientName}</p>
                        <p className="text-xs text-muted-foreground">
                          Due: {new Date(invoice.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-medium">₦{invoice.amount.toLocaleString()}</div>
                        <Badge variant={
                          invoice.status === 'paid' ? 'default' :
                          invoice.status === 'overdue' ? 'destructive' :
                          invoice.status === 'cancelled' ? 'secondary' : 'outline'
                        }>
                          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                        {invoice.status === 'draft' && (
                          <Button variant="ghost" size="sm">
                            <Send className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Refund Dialog */}
      <Dialog open={showRefundDialog} onOpenChange={setShowRefundDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Refund</DialogTitle>
            <DialogDescription>
              Please provide details for your refund request.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Refund Amount</label>
              <Input
                type="number"
                placeholder={selectedPayment?.amount?.toString()}
                value={refundAmount || ''}
                onChange={(e) => setRefundAmount(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Reason for Refund</label>
              <Textarea
                placeholder="Please explain why you're requesting this refund..."
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowRefundDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleRefund}>
                Request Refund
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}