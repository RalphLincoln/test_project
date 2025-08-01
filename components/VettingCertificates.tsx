import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockCertificates } from '../data/vettingData';
import { Certificate, APCON_MEDIA_TYPES, APCON_CATEGORIES } from '../types/vetting';
import {
  Award,
  Download,
  Search,
  Filter,
  Calendar,
  Building2,
  FileText,
  Eye,
  AlertTriangle,
  CheckCircle,
  Clock,
  QrCode,
  Share,
  Printer,
  X
} from 'lucide-react';

export function VettingCertificates() {
  const [certificates] = useState(mockCertificates);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [mediaFilter, setMediaFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'expired':
        return 'bg-yellow-100 text-yellow-800';
      case 'revoked':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4" />;
      case 'expired':
        return <Clock className="w-4 h-4" />;
      case 'revoked':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getMediaTypeLabel = (mediaType: string) => {
    const media = APCON_MEDIA_TYPES.find(m => m.value === mediaType);
    return media ? media.label : mediaType;
  };

  const getCategoryLabel = (category: string) => {
    const cat = APCON_CATEGORIES.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  const filteredCertificates = certificates.filter(cert => {
    const matchesSearch = cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.advertiser.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.certificateNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || cert.status === statusFilter;
    const matchesMedia = mediaFilter === 'all' || cert.mediaType === mediaFilter;
    const matchesCategory = categoryFilter === 'all' || cert.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesMedia && matchesCategory;
  });

  const handleViewCertificate = (certificate: Certificate) => {
    setSelectedCertificate(certificate);
    setShowCertificateModal(true);
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setMediaFilter('all');
    setCategoryFilter('all');
  };

  const hasActiveFilters = searchTerm || statusFilter !== 'all' || mediaFilter !== 'all' || categoryFilter !== 'all';

  const totalCertificates = certificates.length;
  const activeCertificates = certificates.filter(c => c.status === 'active').length;
  const expiredCertificates = certificates.filter(c => c.status === 'expired').length;
  const totalRevenue = certificates.reduce((sum, c) => sum + c.fee, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">APCON Vetting Certificates</h1>
          <p className="text-muted-foreground">
            Manage and track all issued advertising approval certificates
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 flex items-center space-x-2">
            <Award className="w-4 h-4" />
            <span>Certificate Registry</span>
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Certificates</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{totalCertificates}</div>
            <p className="text-xs text-muted-foreground">
              All time issued
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Certificates</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{activeCertificates}</div>
            <p className="text-xs text-muted-foreground">
              Currently valid
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired/Revoked</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{expiredCertificates}</div>
            <p className="text-xs text-muted-foreground">
              Require renewal
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Certificate Revenue</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">₦{totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total fees collected
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Filters */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium">Filter Certificates</h3>
          {hasActiveFilters && (
            <Button variant="outline" size="sm" onClick={clearAllFilters}>
              <X className="w-4 h-4 mr-2" />
              Clear All Filters
            </Button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search certificates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
              <SelectItem value="revoked">Revoked</SelectItem>
            </SelectContent>
          </Select>

          {/* Media Type Filter */}
          <Select value={mediaFilter} onValueChange={setMediaFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Media Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Media Types</SelectItem>
              {APCON_MEDIA_TYPES.map((media) => (
                <SelectItem key={media.value} value={media.value}>
                  {media.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Category Filter */}
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {APCON_CATEGORIES.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Advanced Filter Button */}
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Advanced</span>
          </Button>
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2">
            {searchTerm && (
              <Badge variant="secondary" className="flex items-center space-x-1">
                <span>Search: {searchTerm}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 w-4 h-4"
                  onClick={() => setSearchTerm('')}
                >
                  <X className="w-3 h-3" />
                </Button>
              </Badge>
            )}
            {statusFilter !== 'all' && (
              <Badge variant="secondary" className="flex items-center space-x-1">
                <span>Status: {statusFilter}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 w-4 h-4"
                  onClick={() => setStatusFilter('all')}
                >
                  <X className="w-3 h-3" />
                </Button>
              </Badge>
            )}
            {mediaFilter !== 'all' && (
              <Badge variant="secondary" className="flex items-center space-x-1">
                <span>Media: {getMediaTypeLabel(mediaFilter)}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 w-4 h-4"
                  onClick={() => setMediaFilter('all')}
                >
                  <X className="w-3 h-3" />
                </Button>
              </Badge>
            )}
            {categoryFilter !== 'all' && (
              <Badge variant="secondary" className="flex items-center space-x-1">
                <span>Category: {getCategoryLabel(categoryFilter)}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 w-4 h-4"
                  onClick={() => setCategoryFilter('all')}
                >
                  <X className="w-3 h-3" />
                </Button>
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {filteredCertificates.length} of {totalCertificates} certificates
        </span>
        <span>
          {filteredCertificates.length !== totalCertificates && 
            `${totalCertificates - filteredCertificates.length} filtered out`
          }
        </span>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCertificates.map((certificate) => (
          <Card key={certificate.id} className="overflow-hidden">
            <div className="relative">
              <ImageWithFallback
                src={certificate.thumbnail}
                alt={certificate.title}
                className="w-full h-32 object-cover"
              />
              <div className="absolute top-3 right-3">
                <Badge className={getStatusColor(certificate.status)}>
                  <div className="flex items-center space-x-1">
                    {getStatusIcon(certificate.status)}
                    <span className="capitalize">{certificate.status}</span>
                  </div>
                </Badge>
              </div>
              <div className="absolute top-3 left-3">
                <Badge className="bg-blue-600 text-white">
                  <Award className="w-3 h-3 mr-1" />
                  APCON
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium line-clamp-1">{certificate.title}</h3>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <Building2 className="w-3 h-3 mr-1" />
                    <span className="line-clamp-1">{certificate.advertiser}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {certificate.agency} • {getCategoryLabel(certificate.category)}
                  </div>
                </div>

                <div className="text-sm">
                  <div className="font-medium text-blue-600">{certificate.certificateNumber}</div>
                  <div className="text-xs text-muted-foreground">Certificate Number</div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1">
                    <Badge variant="outline" className="text-xs">
                      {getMediaTypeLabel(certificate.mediaType)}
                    </Badge>
                  </div>
                  <div className="text-muted-foreground">
                    Fee: ₦{certificate.fee.toLocaleString()}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <div className="font-medium">
                      <Calendar className="w-3 h-3 inline mr-1" />
                      Issued
                    </div>
                    <div className="text-muted-foreground">{certificate.issueDate}</div>
                  </div>
                  <div>
                    <div className="font-medium">
                      <Clock className="w-3 h-3 inline mr-1" />
                      Expires
                    </div>
                    <div className="text-muted-foreground">{certificate.expiryDate}</div>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground">
                  Reviewed by: {certificate.reviewer}
                </div>

                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleViewCertificate(certificate)}
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Download className="w-3 h-3 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredCertificates.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">No certificates found</h3>
          <p className="text-muted-foreground mb-4">
            {hasActiveFilters 
              ? 'Try adjusting your search or filters'
              : 'No certificates have been issued yet'
            }
          </p>
          {hasActiveFilters && (
            <Button variant="outline" onClick={clearAllFilters}>
              <X className="w-4 h-4 mr-2" />
              Clear All Filters
            </Button>
          )}
        </div>
      )}

      {/* Certificate Detail Modal */}
      <Dialog open={showCertificateModal} onOpenChange={setShowCertificateModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-blue-600" />
              <span>APCON Certificate of Approval</span>
            </DialogTitle>
            <DialogDescription>
              Official certificate for approved advertising material
            </DialogDescription>
          </DialogHeader>
          
          {selectedCertificate && (
            <div className="space-y-6">
              {/* Certificate Header */}
              <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-blue-900">
                    ADVERTISING PRACTITIONERS COUNCIL OF NIGERIA
                  </h2>
                  <h3 className="text-lg font-medium text-blue-800">
                    CERTIFICATE OF APPROVAL
                  </h3>
                </div>
                
                <div className="text-lg font-semibold text-blue-900">
                  Certificate No: {selectedCertificate.certificateNumber}
                </div>
              </div>

              {/* Certificate Details */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Advertisement Title</Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      {selectedCertificate.title}
                    </p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Advertiser</Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      {selectedCertificate.advertiser}
                    </p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Advertising Agency</Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      {selectedCertificate.agency}
                    </p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Category</Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      {getCategoryLabel(selectedCertificate.category)}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <ImageWithFallback
                    src={selectedCertificate.thumbnail}
                    alt={selectedCertificate.title}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  
                  <div>
                    <Label className="text-sm font-medium">Media Type</Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      {getMediaTypeLabel(selectedCertificate.mediaType)}
                    </p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Status</Label>
                    <Badge className={`${getStatusColor(selectedCertificate.status)} mt-1`}>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(selectedCertificate.status)}
                        <span className="capitalize">{selectedCertificate.status}</span>
                      </div>
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Certificate Dates */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-lg">
                <div className="text-center">
                  <div className="text-sm font-medium">Issue Date</div>
                  <div className="text-sm text-muted-foreground">{selectedCertificate.issueDate}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium">Expiry Date</div>
                  <div className="text-sm text-muted-foreground">{selectedCertificate.expiryDate}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium">Validity Period</div>
                  <div className="text-sm text-muted-foreground">{selectedCertificate.validityPeriod}</div>
                </div>
              </div>

              {/* Certificate Footer */}
              <div className="text-center p-4 border-t">
                <p className="text-sm text-muted-foreground mb-2">
                  This certificate confirms that the above advertisement has been reviewed and approved
                  by the Advertising Standards Panel (ASP) of APCON and complies with the Nigerian
                  Code of Advertising Practice and Sales Promotion.
                </p>
                <div className="text-sm font-medium">
                  Reviewed by: {selectedCertificate.reviewer}
                </div>
                <div className="text-xs text-muted-foreground">
                  Chairman, Advertising Standards Panel
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center space-x-3">
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="outline">
                  <QrCode className="w-4 h-4 mr-2" />
                  QR Code
                </Button>
                <Button variant="outline">
                  <Share className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline">
                  <Printer className="w-4 h-4 mr-2" />
                  Print
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}