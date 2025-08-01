import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { mockVettingFees, feeStructure } from '../data/vettingData';
import { VettingFee } from '../types/vetting';
import { getStatusColor, getFeeTypeLabel, calculateMetrics } from '../utils/vettingUtils';
import {
  DollarSign,
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  Eye,
  Download,
  Search,
  BarChart3,
  Receipt,
  Calendar,
  Building2
} from 'lucide-react';

export function VettingBilling() {
  const [fees] = useState(mockVettingFees);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredFees = fees.filter(fee => {
    const matchesSearch = fee.advertiser.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fee.adTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || fee.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalRevenue = fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
  const pendingRevenue = fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0);
  const overdueRevenue = fees.filter(f => f.status === 'overdue').reduce((sum, f) => sum + f.amount, 0);
  const collectionRate = Math.round((fees.filter(f => f.status === 'paid').length / fees.length) * 100);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'overdue': return <AlertTriangle className="w-4 h-4" />;
      default: return <DollarSign className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Vetting Fees & Billing Management</h1>
          <p className="text-muted-foreground">Track vetting fees, penalties, and revenue collection</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Financial Report</span>
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 flex items-center space-x-2">
            <Receipt className="w-4 h-4" />
            <span>Generate Invoice</span>
          </Button>
        </div>
      </div>

      {/* Revenue Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">₦{totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              +18% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">₦{pendingRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Awaiting payment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Amount</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">₦{overdueRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Require follow-up</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{collectionRate}%</div>
            <Progress value={collectionRate} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">Overall collection efficiency</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Fee Overview</TabsTrigger>
          <TabsTrigger value="structure">Fee Structure</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by advertiser, title, or fee ID..."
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
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="waived">Waived</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Fees List */}
          <Card>
            <CardHeader>
              <CardTitle>Vetting Fees & Penalties</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredFees.map((fee) => (
                  <div key={fee.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-medium">{fee.adTitle}</h4>
                        <Badge variant="outline">{getFeeTypeLabel(fee.feeType)}</Badge>
                        <Badge className={getStatusColor(fee.status)}>
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(fee.status)}
                            <span className="capitalize">{fee.status}</span>
                          </div>
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span><Building2 className="w-3 h-3 inline mr-1" />{fee.advertiser}</span>
                        <span>{fee.agency}</span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">{fee.description}</p>
                      
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span><Calendar className="w-3 h-3 inline mr-1" />Due: {fee.dueDate}</span>
                        {fee.paidDate && <span>Paid: {fee.paidDate}</span>}
                      </div>
                    </div>

                    <div className="text-right space-y-2">
                      <div className="text-lg font-semibold">₦{fee.amount.toLocaleString()}</div>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Fee Structure Tab */}
        <TabsContent value="structure" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {feeStructure.map((fee, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{fee.type}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-2xl font-semibold text-blue-600">₦{fee.amount.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">{fee.description}</div>
                  </div>
                  {fee.conditions && (
                    <div>
                      <div className="text-sm font-medium">Conditions</div>
                      <div className="text-sm text-muted-foreground">{fee.conditions}</div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue by Fee Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Regular Vetting</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={45} className="w-20" />
                      <span className="text-sm font-medium">45%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Accelerated Fees</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={30} className="w-20" />
                      <span className="text-sm font-medium">30%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Penalties</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={25} className="w-20" />
                      <span className="text-sm font-medium">25%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Average Payment Time</span>
                    <span className="font-medium">3.2 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">On-time Payment Rate</span>
                    <span className="font-medium">87%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Late Payment Rate</span>
                    <span className="font-medium">13%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}