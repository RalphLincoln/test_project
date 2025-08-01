import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MediaSpace } from './MediaDetailModal';
import {
  CheckCircle,
  Download,
  Calendar,
  MapPin,
  Receipt,
  Mail,
  Phone,
  Clock,
  Eye,
  Share,
  CreditCard,
  FileText,
  ArrowRight
} from 'lucide-react';

interface CartItem {
  id: string;
  media: MediaSpace;
  duration: number;
  price: number;
  impressions: number;
}

interface OrderConfirmationProps {
  orderId: string;
  items: CartItem[];
  total: number;
  campaignName: string;
  estimatedStartDate: string;
  paymentMethod: string;
  billingEmail: string;
  onClose: () => void;
}

export function OrderConfirmation({
  orderId,
  items,
  total,
  campaignName,
  estimatedStartDate,
  paymentMethod,
  billingEmail,
  onClose
}: OrderConfirmationProps) {
  const formatPrice = (price: number) => {
    return `₦${price.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const nextSteps = [
    {
      title: 'Order Confirmation',
      description: 'You will receive an email confirmation within 15 minutes',
      icon: Mail,
      status: 'pending'
    },
    {
      title: 'Media Space Verification',
      description: 'Our team will verify availability within 24 hours',
      icon: Eye,
      status: 'upcoming'
    },
    {
      title: 'Contract & Payment',
      description: 'Complete contract signing and payment processing',
      icon: FileText,
      status: 'upcoming'
    },
    {
      title: 'Campaign Launch',
      description: 'Your campaign goes live on the scheduled date',
      icon: Calendar,
      status: 'upcoming'
    }
  ];

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-center pb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <DialogTitle className="text-2xl">Order Confirmed!</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Your media booking request has been submitted successfully. Here are the details of your order and next steps.
          </DialogDescription>
          <div className="flex items-center justify-center space-x-2 mt-2">
            <span className="text-sm text-muted-foreground">Order ID:</span>
            <Badge variant="outline" className="font-mono">{orderId}</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 px-6 pb-6">
          {/* Order Summary */}
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center space-x-2">
                <Receipt className="w-5 h-5" />
                <span>Order Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Campaign Name</div>
                  <div className="font-medium">{campaignName}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Estimated Start Date</div>
                  <div className="font-medium">{formatDate(estimatedStartDate)}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Media Spaces</div>
                  <div className="font-medium">{items.length} location{items.length > 1 ? 's' : ''}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Payment Method</div>
                  <div className="font-medium">{paymentMethod}</div>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <span className="font-medium">Total Amount</span>
                <span className="text-xl font-medium text-green-600">{formatPrice(total)}</span>
              </div>
            </CardContent>
          </Card>

          {/* Booked Media Spaces */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Booked Media Spaces</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {items.map((item, index) => (
                  <div key={item.id} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div className="w-16 h-12 rounded overflow-hidden">
                      <ImageWithFallback
                        src={String(item.media?.image || '')}
                        alt={String(item.media?.name || 'Media Image')}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{String(item.media?.name || 'Unknown Media')}</h4>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground mt-1">
                        <MapPin className="w-3 h-3" />
                        <span>{String(item.media?.location || 'Unknown Location')}</span>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {item.duration} month{item.duration > 1 ? 's' : ''}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          ~{item.impressions?.toLocaleString()} impressions
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatPrice(item.price || 0)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>What Happens Next?</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {nextSteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.status === 'pending' ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <step.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                    {index === 0 && (
                      <Badge variant="secondary" className="text-xs">In Progress</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Important Information */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900">Email Confirmation</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    A detailed confirmation email has been sent to <strong>{billingEmail}</strong>. 
                    Please check your inbox and spam folder.
                  </p>
                  <p className="text-sm text-blue-700 mt-2">
                    <strong>Important:</strong> Your booking is subject to availability confirmation. 
                    We'll contact you within 24 hours to confirm space availability and next steps.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" className="flex-1">
              <Download className="w-4 h-4 mr-2" />
              Download Receipt
            </Button>
            <Button variant="outline" className="flex-1">
              <Share className="w-4 h-4 mr-2" />
              Share Order Details
            </Button>
            <Button variant="outline" className="flex-1">
              <Phone className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
            <Button onClick={onClose} className="flex-1 bg-blue-600 hover:bg-blue-700">
              Continue to Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Support Information */}
          <div className="text-center pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Need help? Contact our support team at{' '}
              <a href="mailto:support@flashboard.com" className="text-blue-600 hover:underline">
                support@flashboard.com
              </a>{' '}
              or call{' '}
              <a href="tel:+2348012345678" className="text-blue-600 hover:underline">
                +234 801 234 5678
              </a>
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}