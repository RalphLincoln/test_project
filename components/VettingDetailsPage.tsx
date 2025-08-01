import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, CheckCircle, XCircle, Clock, AlertTriangle,
  FileText, User, Calendar, MessageSquare
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface VettingDetailsPageProps {
  onBack: () => void;
  onLaunchPrinting: () => void;
  vettingStatus: 'pending' | 'approved' | 'rejected';
}

export function VettingDetailsPage({ 
  onBack, 
  onLaunchPrinting, 
  vettingStatus = 'approved' 
}: VettingDetailsPageProps) {
  const [showRejectionDetails, setShowRejectionDetails] = useState(false);

  const vettingData = {
    submittedDate: '23 Sept 2023, 14:30',
    reviewedDate: '24 Sept 2023, 10:15',
    reviewer: 'Sarah Johnson',
    reviewerId: 'REV001',
    campaignId: 'SP08521',
    rejectionReasons: [
      'Content contains inappropriate language',
      'Image resolution too low (minimum 300 DPI required)',
      'Missing brand compliance guidelines'
    ]
  };

  const getStatusConfig = () => {
    switch (vettingStatus) {
      case 'approved':
        return {
          icon: CheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          title: 'Vetting Approved',
          description: 'Your creative content has been approved and is ready for printing.',
          actionText: 'Launch Printing'
        };
      case 'rejected':
        return {
          icon: XCircle,
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          title: 'Vetting Rejected',
          description: 'Your creative content requires modifications before approval.',
          actionText: 'Resubmit for Vetting'
        };
      case 'pending':
      default:
        return {
          icon: Clock,
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          title: 'Vetting Pending',
          description: 'Your creative content is currently under review.',
          actionText: 'Wait for Review'
        };
    }
  };

  const statusConfig = getStatusConfig();
  const StatusIcon = statusConfig.icon;

  const handleLaunchPrinting = () => {
    if (vettingStatus === 'approved') {
      onLaunchPrinting();
    } else {
      toast.error('Vetting must be approved before launching printing');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-xl">Vetting Details</h1>
              <p className="text-sm text-muted-foreground">Campaign {vettingData.campaignId}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="px-6 py-3 text-sm text-muted-foreground">
        <span>Campaign</span> › <span>Details</span> › <span>Vetting</span>
      </div>

      <div className="p-6 space-y-6">
        {/* Status Card */}
        <Card className={`${statusConfig.borderColor} ${statusConfig.bgColor}`}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 rounded-full ${statusConfig.bgColor} flex items-center justify-center`}>
                <StatusIcon className={`w-6 h-6 ${statusConfig.color}`} />
              </div>
              <div className="flex-1">
                <h3 className={`text-lg font-medium ${statusConfig.color}`}>
                  {statusConfig.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {statusConfig.description}
                </p>
              </div>
              {vettingStatus === 'approved' && (
                <Button 
                  onClick={handleLaunchPrinting}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {statusConfig.actionText}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Rejection Details */}
        {vettingStatus === 'rejected' && (
          <Card className="border-red-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-red-600">Rejection Details</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowRejectionDetails(!showRejectionDetails)}
                >
                  {showRejectionDetails ? 'Hide Details' : 'View Details'}
                </Button>
              </div>
            </CardHeader>
            {showRejectionDetails && (
              <CardContent className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="font-medium text-red-800 mb-3">Issues Found:</h4>
                  <ul className="space-y-2">
                    {vettingData.rejectionReasons.map((reason, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-red-700">{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex space-x-3 mt-4">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Edit Creative
                  </Button>
                  <Button variant="outline">
                    Contact Reviewer
                  </Button>
                </div>
              </CardContent>
            )}
          </Card>
        )}

        {/* Vetting Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Vetting Timeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
                  1
                </div>
                <div className="flex-1">
                  <p className="font-medium">Creative Submitted</p>
                  <p className="text-sm text-muted-foreground">{vettingData.submittedDate}</p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>

              <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  vettingStatus === 'pending' ? 'bg-yellow-500 text-white' : 'bg-blue-600 text-white'
                }`}>
                  2
                </div>
                <div className="flex-1">
                  <p className="font-medium">Under Review</p>
                  <p className="text-sm text-muted-foreground">
                    {vettingStatus === 'pending' ? 'In progress...' : vettingData.reviewedDate}
                  </p>
                </div>
                {vettingStatus === 'pending' ? (
                  <Clock className="w-5 h-5 text-yellow-600" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                )}
              </div>

              <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  vettingStatus === 'approved' ? 'bg-green-600 text-white' :
                  vettingStatus === 'rejected' ? 'bg-red-600 text-white' :
                  'bg-gray-300 text-gray-600'
                }`}>
                  3
                </div>
                <div className="flex-1">
                  <p className="font-medium">
                    {vettingStatus === 'approved' ? 'Approved' :
                     vettingStatus === 'rejected' ? 'Rejected' : 'Awaiting Decision'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {vettingStatus === 'pending' ? 'Pending review completion' : vettingData.reviewedDate}
                  </p>
                </div>
                {vettingStatus === 'approved' && <CheckCircle className="w-5 h-5 text-green-600" />}
                {vettingStatus === 'rejected' && <XCircle className="w-5 h-5 text-red-600" />}
                {vettingStatus === 'pending' && <Clock className="w-5 h-5 text-gray-400" />}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Creative Details */}
        <Card>
          <CardHeader>
            <CardTitle>Submitted Creative</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border rounded-lg p-4">
              <div className="aspect-video bg-gray-100 rounded-lg mb-4 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=300&fit=crop"
                  alt="Tesla Advertisement"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Filename:</span>
                  <span className="ml-2">Tesla_ad.jpg</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Dimensions:</span>
                  <span className="ml-2">1500w x 500h pixels</span>
                </div>
                <div>
                  <span className="text-muted-foreground">File Size:</span>
                  <span className="ml-2">2.4 MB</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Format:</span>
                  <span className="ml-2">JPEG</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reviewer Information */}
        <Card>
          <CardHeader>
            <CardTitle>Reviewer Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="font-medium">{vettingData.reviewer}</p>
                <p className="text-sm text-muted-foreground">Senior Content Reviewer</p>
                <p className="text-sm text-muted-foreground">ID: {vettingData.reviewerId}</p>
              </div>
            </div>
            
            {vettingStatus === 'rejected' && (
              <div className="mt-4">
                <Button variant="outline" className="w-full">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact Reviewer
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}