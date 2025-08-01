import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  Shield,
  FileCheck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Award,
  Eye,
  MoreHorizontal,
  Calendar,
  Target,
  BarChart3,
  FileText,
  Download,
  Filter,
  Search
} from 'lucide-react';

interface VettingSubmission {
  id: string;
  title: string;
  advertiser: string;
  agency: string;
  category: string;
  mediaType: string;
  submissionDate: string;
  status: 'pending' | 'approved' | 'rejected' | 'under-review';
  priority: 'standard' | 'accelerated-8h' | 'accelerated-16h';
  fee: number;
  thumbnail: string;
  reviewDate?: string;
  certificateId?: string;
}

const mockSubmissions: VettingSubmission[] = [
  {
    id: 'VET-001',
    title: 'Coca-Cola Summer Campaign',
    advertiser: 'The Coca-Cola Company',
    agency: 'McCann Lagos',
    category: 'Foods Consumables',
    mediaType: 'Television',
    submissionDate: '2024-07-22',
    status: 'pending',
    priority: 'standard',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop'
  },
  {
    id: 'VET-002',
    title: 'GTBank Digital Banking Ad',
    advertiser: 'Guaranty Trust Bank',
    agency: 'X3M Ideas',
    category: 'Financial Services',
    mediaType: 'Digital Display',
    submissionDate: '2024-07-21',
    status: 'under-review',
    priority: 'accelerated-8h',
    fee: 280000,
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
  },
  {
    id: 'VET-003',
    title: 'MTN Data Promotion',
    advertiser: 'MTN Nigeria',
    agency: 'SO&U Saatchi & Saatchi',
    category: 'Telecommunications',
    mediaType: 'Radio',
    submissionDate: '2024-07-20',
    status: 'approved',
    priority: 'standard',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
    reviewDate: '2024-07-21',
    certificateId: 'CERT-MTN-2024-078'
  },
  {
    id: 'VET-004',
    title: 'Dangote Cement Billboard',
    advertiser: 'Dangote Cement',
    agency: 'Insight Communications',
    category: 'Building Materials',
    mediaType: 'Outdoor',
    submissionDate: '2024-07-19',
    status: 'rejected',
    priority: 'standard',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    reviewDate: '2024-07-20'
  },
  {
    id: 'VET-005',
    title: 'Indomie Noodles TV Commercial',
    advertiser: 'Dufil Prima Foods',
    agency: 'Rosabel Leo Burnett',
    category: 'Foods Consumables',
    mediaType: 'Television',
    submissionDate: '2024-07-18',
    status: 'approved',
    priority: 'accelerated-16h',
    fee: 150000,
    thumbnail: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
    reviewDate: '2024-07-19',
    certificateId: 'CERT-IND-2024-077'
  }
];

export function VettingDashboard() {
  const [submissions] = useState(mockSubmissions);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'under-review':
        return 'bg-blue-100 text-blue-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'under-review':
        return <Eye className="w-4 h-4" />;
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return <FileCheck className="w-4 h-4" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'accelerated-8h':
        return <Badge className="bg-orange-100 text-orange-800">8H Rush</Badge>;
      case 'accelerated-16h':
        return <Badge className="bg-red-100 text-red-800">16H Rush</Badge>;
      default:
        return <Badge variant="outline">Standard</Badge>;
    }
  };

  // Calculate dashboard metrics
  const totalSubmissions = submissions.length;
  const pendingSubmissions = submissions.filter(s => s.status === 'pending').length;
  const approvedToday = submissions.filter(s => 
    s.status === 'approved' && s.reviewDate === '2024-07-21'
  ).length;
  const totalFees = submissions.reduce((sum, s) => sum + s.fee, 0);
  const approvalRate = Math.round((submissions.filter(s => s.status === 'approved').length / totalSubmissions) * 100);

  const filteredSubmissions = selectedFilter === 'all' 
    ? submissions 
    : submissions.filter(s => s.status === selectedFilter);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">APCON Vetting Panel Dashboard</h1>
          <p className="text-muted-foreground">
            Advertising Standards Panel - Ensuring decent, honest, and truthful advertisements
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 flex items-center space-x-2">
            <FileCheck className="w-4 h-4" />
            <span>Review Queue</span>
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{pendingSubmissions}</div>
            <p className="text-xs text-muted-foreground">
              <AlertTriangle className="inline w-3 h-3 mr-1" />
              Require attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{approvedToday}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              +25% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approval Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{approvalRate}%</div>
            <Progress value={approvalRate} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vetting Fees</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">₦{totalFees.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              +15% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & APCON Guidelines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-blue-600" />
              <span>APCON Vetting Guidelines</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-medium">Basic Principles</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Legal, decent, honest, truthful</li>
                  <li>• Respectful of Nigerian culture</li>
                  <li>• High sense of social responsibility</li>
                  <li>• Fair competition principles</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Mandatory Categories</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Foods & Consumables</li>
                  <li>• Financial Services</li>
                  <li>• Telecommunications</li>
                  <li>• Medical & Healthcare</li>
                </ul>
              </div>
            </div>
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Working with NBC, NAFDAC, NCC, CPC, FIIRO, SON
                </span>
                <Button variant="outline" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  Full Guidelines
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full" variant="outline">
              <FileCheck className="w-4 h-4 mr-2" />
              Review Pending Ads
            </Button>
            <Button className="w-full" variant="outline">
              <Award className="w-4 h-4 mr-2" />
              Generate Certificate
            </Button>
            <Button className="w-full" variant="outline">
              <Users className="w-4 h-4 mr-2" />
              Panel Meeting
            </Button>
            <Button className="w-full" variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Monthly Report
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Submissions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Vetting Submissions</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="flex items-center space-x-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <ImageWithFallback
                  src={submission.thumbnail}
                  alt={submission.title}
                  className="w-16 h-12 object-cover rounded"
                />
                
                <div className="flex-1 space-y-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium">{submission.title}</h4>
                    {getPriorityBadge(submission.priority)}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span>{submission.advertiser}</span>
                    <span>•</span>
                    <span>{submission.agency}</span>
                    <span>•</span>
                    <span>{submission.category}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>Submitted: {submission.submissionDate}</span>
                    {submission.reviewDate && (
                      <>
                        <span>•</span>
                        <span>Reviewed: {submission.reviewDate}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="text-right space-y-2">
                  <Badge className={getStatusColor(submission.status)}>
                    <div className="flex items-center space-x-1">
                      {getStatusIcon(submission.status)}
                      <span className="capitalize">{submission.status.replace('-', ' ')}</span>
                    </div>
                  </Badge>
                  <div className="text-sm font-medium">₦{submission.fee.toLocaleString()}</div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    Review
                  </Button>
                  <Button variant="ghost" size="sm" className="p-2">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Review Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Average Review Time</span>
                <span className="font-medium">1.2 days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Accelerated Requests</span>
                <span className="font-medium">23% of total</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Foreign Model Penalties</span>
                <span className="font-medium">₦1.5M collected</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Appeal Rate</span>
                <span className="font-medium">5.2%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Financial Services</span>
                <div className="flex items-center space-x-2">
                  <Progress value={35} className="w-20" />
                  <span className="text-sm font-medium">35%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Telecommunications</span>
                <div className="flex items-center space-x-2">
                  <Progress value={28} className="w-20" />
                  <span className="text-sm font-medium">28%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Foods & Consumables</span>
                <div className="flex items-center space-x-2">
                  <Progress value={22} className="w-20" />
                  <span className="text-sm font-medium">22%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Others</span>
                <div className="flex items-center space-x-2">
                  <Progress value={15} className="w-20" />
                  <span className="text-sm font-medium">15%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}