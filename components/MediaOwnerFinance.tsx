import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Checkbox } from './ui/checkbox';
import { DateRange } from 'react-day-picker';
import { format, subDays, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { 
  Filter, Search, Plus, MoreVertical, Download, FileText, 
  Printer, SortAsc, Eye, Edit, CheckCircle, Clock, AlertTriangle,
  DollarSign, TrendingUp, TrendingDown, Calendar as CalendarIcon,
  CreditCard, Building, Users, RefreshCw, Send, AlertCircle
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

interface Payment {
  id: string;
  invoiceNumber: string;
  client: string;
  campaign: string;
  amount: number;
  status: 'pending' | 'submitted' | 'received' | 'completed' | 'overdue';
  dueDate: Date;
  paidDate?: Date;
  paymentMethod?: string;
  description: string;
  location: string;
}

interface FinanceFilters {
  status: string;
  dateRange?: DateRange;
  amountMin?: number;
  amountMax?: number;
  client?: string;
  paymentMethod?: string;
}

export function MediaOwnerFinance() {
  const [activeTab, setActiveTab] = useState('overview');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('dueDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedPayments, setSelectedPayments] = useState<string[]>([]);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [filters, setFilters] = useState<FinanceFilters>({
    status: 'all',
    dateRange: undefined,
    amountMin: undefined,
    amountMax: undefined,
    client: '',
    paymentMethod: ''
  });

  // Sample financial data
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: '1',
      invoiceNumber: 'INV-2024-001',
      client: 'Tesla Motors',
      campaign: 'Model Y Launch Campaign',
      amount: 85000,
      status: 'received',
      dueDate: new Date('2024-01-15'),
      paidDate: new Date('2024-01-12'),
      paymentMethod: 'Bank Transfer',
      description: 'Times Square Billboard - Q1 2024',
      location: 'Times Square, NY'
    },
    {
      id: '2',
      invoiceNumber: 'INV-2024-002',
      client: 'Nike Inc.',
      campaign: 'Summer Collection 2024',
      amount: 65000,
      status: 'submitted',
      dueDate: new Date('2024-02-01'),
      paymentMethod: 'Credit Card',
      description: 'Highway Digital Display - February',
      location: 'Highway 101, CA'
    },
    {
      id: '3',
      invoiceNumber: 'INV-2024-003',
      client: 'Coca-Cola',
      campaign: 'Holiday Campaign',
      amount: 42000,
      status: 'overdue',
      dueDate: new Date('2024-01-30'),
      paymentMethod: 'Check',
      description: 'Mall Billboard - Holiday Season',
      location: 'Downtown Mall, CO'
    },
    {
      id: '4',
      invoiceNumber: 'INV-2024-004',
      client: 'Apple Inc.',
      campaign: 'iPhone 15 Launch',
      amount: 125000,
      status: 'pending',
      dueDate: new Date('2024-02-15'),
      description: 'Airport Terminal Display - Product Launch',
      location: 'Airport Terminal, NY'
    },
    {
      id: '5',
      invoiceNumber: 'INV-2024-005',
      client: 'Samsung',
      campaign: 'Galaxy S24 Campaign',
      amount: 95000,
      status: 'completed',
      dueDate: new Date('2024-01-20'),
      paidDate: new Date('2024-01-18'),
      paymentMethod: 'Bank Transfer',
      description: 'Digital Billboard Network - January',
      location: 'Multiple Locations'
    }
  ]);

  // Revenue analytics data
  const revenueData = [
    { month: 'Jan', revenue: 412000, payments: 8, avgAmount: 51500 },
    { month: 'Feb', revenue: 385000, payments: 6, avgAmount: 64167 },
    { month: 'Mar', revenue: 458000, payments: 9, avgAmount: 50889 },
    { month: 'Apr', revenue: 523000, payments: 11, avgAmount: 47545 },
    { month: 'May', revenue: 601000, payments: 13, avgAmount: 46231 },
    { month: 'Jun', revenue: 678000, payments: 15, avgAmount: 45200 }
  ];

  const paymentStatusData = [
    { name: 'Received', value: 45, amount: 412000 },
    { name: 'Pending', value: 25, amount: 220000 },
    { name: 'Submitted', value: 20, amount: 165000 },
    { name: 'Overdue', value: 10, amount: 84000 }
  ];

  // Filtered and sorted payments
  const filteredPayments = payments
    .filter(payment => {
      const matchesStatus = paymentFilter === 'all' || payment.status === paymentFilter;
      const matchesSearch = payment.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           payment.campaign.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           payment.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesFilters = true;
      if (filters.amountMin && payment.amount < filters.amountMin) matchesFilters = false;
      if (filters.amountMax && payment.amount > filters.amountMax) matchesFilters = false;
      if (filters.client && !payment.client.toLowerCase().includes(filters.client.toLowerCase())) matchesFilters = false;
      if (filters.paymentMethod && filters.paymentMethod !== 'all' && payment.paymentMethod !== filters.paymentMethod) matchesFilters = false;
      if (filters.dateRange?.from && filters.dateRange?.to) {
        const paymentDate = payment.paidDate || payment.dueDate;
        if (!isWithinInterval(paymentDate, { start: filters.dateRange.from, end: filters.dateRange.to })) {
          matchesFilters = false;
        }
      }
      
      return matchesStatus && matchesSearch && matchesFilters;
    })
    .sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortBy) {
        case 'amount':
          aValue = a.amount;
          bValue = b.amount;
          break;
        case 'client':
          aValue = a.client;
          bValue = b.client;
          break;
        case 'status':
          aValue = a.status;
          bValue = b.status;
          break;
        case 'dueDate':
        default:
          aValue = a.dueDate;
          bValue = b.dueDate;
          break;
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const handlePaymentStatusUpdate = (paymentId: string, newStatus: Payment['status']) => {
    setPayments(prev => prev.map(payment => 
      payment.id === paymentId 
        ? { 
            ...payment, 
            status: newStatus,
            paidDate: newStatus === 'received' || newStatus === 'completed' ? new Date() : payment.paidDate
          }
        : payment
    ));
    toast.success(`Payment status updated to ${newStatus}`);
  };

  const handleBulkStatusUpdate = (status: Payment['status']) => {
    if (selectedPayments.length === 0) {
      toast.error('Please select payments to update');
      return;
    }
    
    setPayments(prev => prev.map(payment => 
      selectedPayments.includes(payment.id)
        ? { 
            ...payment, 
            status,
            paidDate: status === 'received' || status === 'completed' ? new Date() : payment.paidDate
          }
        : payment
    ));
    
    setSelectedPayments([]);
    toast.success(`${selectedPayments.length} payments updated to ${status}`);
  };

  const handleExport = async (format: 'pdf' | 'excel' | 'csv') => {
    setIsExporting(true);
    
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const fileName = `finance_report_${format}_${format(new Date(), 'yyyy-MM-dd')}`;
      toast.success(`Finance report exported as ${fileName}.${format}`);
    } catch (error) {
      toast.error('Failed to export report');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
    toast.success('Print dialog opened');
  };

  const handleSendReminder = (paymentId: string) => {
    const payment = payments.find(p => p.id === paymentId);
    if (payment) {
      toast.success(`Payment reminder sent to ${payment.client}`);
    }
  };

  const getStatusColor = (status: Payment['status']) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'received': return 'bg-blue-100 text-blue-800';
      case 'submitted': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Payment['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'received': return <CheckCircle className="w-4 h-4" />;
      case 'submitted': return <Clock className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'overdue': return <AlertTriangle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const calculateTotals = () => {
    const total = filteredPayments.reduce((sum, payment) => sum + payment.amount, 0);
    const received = filteredPayments.filter(p => p.status === 'received' || p.status === 'completed').reduce((sum, payment) => sum + payment.amount, 0);
    const pending = filteredPayments.filter(p => p.status === 'pending' || p.status === 'submitted').reduce((sum, payment) => sum + payment.amount, 0);
    const overdue = filteredPayments.filter(p => p.status === 'overdue').reduce((sum, payment) => sum + payment.amount, 0);
    
    return { total, received, pending, overdue };
  };

  const totals = calculateTotals();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl">Finance Management</h1>
          <p className="text-muted-foreground">
            Track payments, revenue, and financial performance
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button 
            variant="outline" 
            onClick={() => toast.info('New invoice creation feature coming soon')}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Invoice
          </Button>
        </div>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <h3 className="text-2xl font-semibold">${totals.total.toLocaleString()}</h3>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+12.5%</span>
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Received</p>
                <h3 className="text-2xl font-semibold">${totals.received.toLocaleString()}</h3>
                <div className="flex items-center mt-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">Paid</span>
                </div>
              </div>
              <CreditCard className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <h3 className="text-2xl font-semibold">${totals.pending.toLocaleString()}</h3>
                <div className="flex items-center mt-2">
                  <Clock className="w-4 h-4 text-yellow-600 mr-1" />
                  <span className="text-sm text-yellow-600">Awaiting</span>
                </div>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overdue</p>
                <h3 className="text-2xl font-semibold">${totals.overdue.toLocaleString()}</h3>
                <div className="flex items-center mt-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 mr-1" />
                  <span className="text-sm text-red-600">Action Required</span>
                </div>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
                    <Area type="monotone" dataKey="revenue" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={paymentStatusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {paymentStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-6">
          {/* Filters and Controls */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Button 
                    variant={paymentFilter === 'all' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setPaymentFilter('all')}
                  >
                    All ({payments.length})
                  </Button>
                  <Button 
                    variant={paymentFilter === 'completed' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setPaymentFilter('completed')}
                  >
                    Completed ({payments.filter(p => p.status === 'completed').length})
                  </Button>
                  <Button 
                    variant={paymentFilter === 'received' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setPaymentFilter('received')}
                  >
                    Received ({payments.filter(p => p.status === 'received').length})
                  </Button>
                  <Button 
                    variant={paymentFilter === 'submitted' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setPaymentFilter('submitted')}
                  >
                    Submitted ({payments.filter(p => p.status === 'submitted').length})
                  </Button>
                  <Button 
                    variant={paymentFilter === 'pending' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setPaymentFilter('pending')}
                  >
                    Pending ({payments.filter(p => p.status === 'pending').length})
                  </Button>
                  <Button 
                    variant={paymentFilter === 'overdue' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setPaymentFilter('overdue')}
                  >
                    Overdue ({payments.filter(p => p.status === 'overdue').length})
                  </Button>
                </div>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search payments..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                <div className="flex items-center space-x-2">
                  {selectedPayments.length > 0 && (
                    <>
                      <span className="text-sm text-muted-foreground">
                        {selectedPayments.length} selected
                      </span>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleBulkStatusUpdate('received')}
                      >
                        Mark as Received
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleBulkStatusUpdate('completed')}
                      >
                        Mark as Completed
                      </Button>
                    </>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <Dialog open={showAdvancedFilters} onOpenChange={setShowAdvancedFilters}>
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Filter className="w-4 h-4 mr-2" />
                        Advanced Filters
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Advanced Filters</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label>Amount Range</Label>
                          <div className="flex space-x-2">
                            <Input
                              type="number"
                              placeholder="Min"
                              value={filters.amountMin || ''}
                              onChange={(e) => setFilters(prev => ({ ...prev, amountMin: Number(e.target.value) || undefined }))}
                            />
                            <Input
                              type="number"
                              placeholder="Max"
                              value={filters.amountMax || ''}
                              onChange={(e) => setFilters(prev => ({ ...prev, amountMax: Number(e.target.value) || undefined }))}
                            />
                          </div>
                        </div>
                        
                        <div>
                          <Label>Client</Label>
                          <Input
                            placeholder="Client name"
                            value={filters.client || ''}
                            onChange={(e) => setFilters(prev => ({ ...prev, client: e.target.value }))}
                          />
                        </div>

                        <div>
                          <Label>Payment Method</Label>
                          <Select value={filters.paymentMethod || 'all'} onValueChange={(value) => setFilters(prev => ({ ...prev, paymentMethod: value === 'all' ? '' : value }))}>
                            <SelectTrigger>
                              <SelectValue placeholder="All Methods" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Methods</SelectItem>
                              <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                              <SelectItem value="Credit Card">Credit Card</SelectItem>
                              <SelectItem value="Check">Check</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <Button 
                          className="w-full" 
                          onClick={() => setShowAdvancedFilters(false)}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Button 
                    variant="outline" 
                    onClick={() => handleExport('excel')}
                    disabled={isExporting}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    {isExporting ? 'Exporting...' : 'Excel'}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleExport('pdf')}
                    disabled={isExporting}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    PDF
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handlePrint}
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    Print
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline">
                        <SortAsc className="w-4 h-4 mr-2" />
                        Sort
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSortBy('dueDate')}>
                        Due Date
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy('amount')}>
                        Amount
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy('client')}>
                        Client
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy('status')}>
                        Status
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payments Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-left">
                      <th className="p-4">
                        <Checkbox
                          checked={selectedPayments.length === filteredPayments.length}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedPayments(filteredPayments.map(p => p.id));
                            } else {
                              setSelectedPayments([]);
                            }
                          }}
                        />
                      </th>
                      <th className="p-4 text-sm text-muted-foreground">Invoice</th>
                      <th className="p-4 text-sm text-muted-foreground">Client</th>
                      <th className="p-4 text-sm text-muted-foreground">Campaign</th>
                      <th className="p-4 text-sm text-muted-foreground">Amount</th>
                      <th className="p-4 text-sm text-muted-foreground">Status</th>
                      <th className="p-4 text-sm text-muted-foreground">Due Date</th>
                      <th className="p-4 text-sm text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPayments.map((payment) => (
                      <tr key={payment.id} className="border-b hover:bg-muted/50">
                        <td className="p-4">
                          <Checkbox
                            checked={selectedPayments.includes(payment.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedPayments(prev => [...prev, payment.id]);
                              } else {
                                setSelectedPayments(prev => prev.filter(id => id !== payment.id));
                              }
                            }}
                          />
                        </td>
                        <td className="p-4">
                          <div className="font-medium">{payment.invoiceNumber}</div>
                          <div className="text-sm text-muted-foreground">{payment.location}</div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <Building className="w-4 h-4 text-muted-foreground" />
                            <span>{payment.client}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="max-w-xs truncate">{payment.campaign}</div>
                          <div className="text-sm text-muted-foreground">{payment.description}</div>
                        </td>
                        <td className="p-4">
                          <span className="font-semibold">${payment.amount.toLocaleString()}</span>
                          {payment.paymentMethod && (
                            <div className="text-sm text-muted-foreground">{payment.paymentMethod}</div>
                          )}
                        </td>
                        <td className="p-4">
                          <Badge className={`${getStatusColor(payment.status)} flex items-center space-x-1`}>
                            {getStatusIcon(payment.status)}
                            <span className="capitalize">{payment.status}</span>
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div>{format(payment.dueDate, 'MMM dd, yyyy')}</div>
                          {payment.paidDate && (
                            <div className="text-sm text-green-600">
                              Paid: {format(payment.paidDate, 'MMM dd, yyyy')}
                            </div>
                          )}
                        </td>
                        <td className="p-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => toast.info('Payment details view coming soon')}>
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast.info('Edit payment feature coming soon')}>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              {payment.status === 'pending' && (
                                <DropdownMenuItem onClick={() => handlePaymentStatusUpdate(payment.id, 'submitted')}>
                                  <Send className="w-4 h-4 mr-2" />
                                  Mark as Submitted
                                </DropdownMenuItem>
                              )}
                              {(payment.status === 'submitted' || payment.status === 'pending') && (
                                <DropdownMenuItem onClick={() => handlePaymentStatusUpdate(payment.id, 'received')}>
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Mark as Received
                                </DropdownMenuItem>
                              )}
                              {payment.status === 'overdue' && (
                                <DropdownMenuItem onClick={() => handleSendReminder(payment.id)}>
                                  <Send className="w-4 h-4 mr-2" />
                                  Send Reminder
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                {filteredPayments.length === 0 && (
                  <div className="text-center py-12">
                    <DollarSign className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">No payments found</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Try adjusting your filters or search terms
                    </p>
                  </div>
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
                <CardTitle>Monthly Revenue & Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="revenue" name="Revenue ($)" fill="#8884d8" />
                    <Line yAxisId="right" type="monotone" dataKey="payments" name="Payment Count" stroke="#ff7300" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { method: 'Bank Transfer', count: 12, percentage: 60, amount: 520000 },
                    { method: 'Credit Card', count: 5, percentage: 25, amount: 217000 },
                    { method: 'Check', count: 3, percentage: 15, amount: 130000 }
                  ].map((item) => (
                    <div key={item.method} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{item.method}</span>
                        <span>{item.count} payments</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{item.percentage}%</span>
                        <span>${item.amount.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}