import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { useNotificationService } from '../hooks/useNotificationService';
import { toast } from 'sonner@2.0.3';
import {
  Bell,
  Target,
  Palette,
  CreditCard,
  Calendar,
  Package,
  DollarSign,
  FileCheck,
  Shield,
  Award,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface NotificationDemoProps {
  userRole: 'media-buyer' | 'media-owner' | 'vetting-panel';
}

export function NotificationDemo({ userRole }: NotificationDemoProps) {
  const notificationService = useNotificationService(userRole);

  const mediaBuyerActions = [
    {
      label: 'Campaign Approved',
      icon: CheckCircle,
      color: 'bg-green-100 text-green-800',
      action: () => notificationService.campaignApproved('CMP-001', 'Tesla Model Y Launch')
    },
    {
      label: 'Creative Rejected',
      icon: AlertTriangle,
      color: 'bg-red-100 text-red-800',
      action: () => notificationService.creativeRejected('CRT-001', 'Summer Beverage Ad', 'Missing disclaimer text')
    },
    {
      label: 'Budget Alert',
      icon: AlertTriangle,
      color: 'bg-yellow-100 text-yellow-800',
      action: () => notificationService.budgetAlert('CMP-002', 85)
    },
    {
      label: 'Payment Processed',
      icon: CreditCard,
      color: 'bg-blue-100 text-blue-800',
      action: () => notificationService.paymentProcessed('ORD-2024-001', 1250000)
    }
  ];

  const mediaOwnerActions = [
    {
      label: 'New Booking',
      icon: Calendar,
      color: 'bg-green-100 text-green-800',
      action: () => notificationService.newBooking('BKG-2024-045', 'Premium Ad Agency', 850000)
    },
    {
      label: 'Production Required',
      icon: Package,
      color: 'bg-blue-100 text-blue-800',
      action: () => notificationService.productionRequired('CMP-003', 'Samsung Galaxy Launch', 3)
    },
    {
      label: 'Maintenance Alert',
      icon: AlertTriangle,
      color: 'bg-yellow-100 text-yellow-800',
      action: () => notificationService.maintenanceRequired('MS-015', 'Screen brightness below optimal levels')
    },
    {
      label: 'Payment Received',
      icon: DollarSign,
      color: 'bg-green-100 text-green-800',
      action: () => notificationService.paymentReceived('ORD-2024-002', 1250000, 'Global Media Corp')
    }
  ];

  const vettingPanelActions = [
    {
      label: 'Urgent Review',
      icon: FileCheck,
      color: 'bg-red-100 text-red-800',
      action: () => notificationService.urgentReview('CRV-2024-089', 'Premium Ad Agency', 4)
    },
    {
      label: 'Compliance Violation',
      icon: Shield,
      color: 'bg-yellow-100 text-yellow-800',
      action: () => notificationService.complianceViolation('VIO-2024-012', 'Lagos Outdoor')
    },
    {
      label: 'Certificate Issued',
      icon: Award,
      color: 'bg-green-100 text-green-800',
      action: () => notificationService.certificateIssued('CERT-2024-156', 'Global Media Agency')
    },
    {
      label: 'Overdue Payment',
      icon: AlertTriangle,
      color: 'bg-red-100 text-red-800',
      action: () => notificationService.overduePayment('City Billboards Ltd', 75000, 5)
    }
  ];

  const getActionsForRole = () => {
    switch (userRole) {
      case 'media-buyer':
        return mediaBuyerActions;
      case 'media-owner':
        return mediaOwnerActions;
      case 'vetting-panel':
        return vettingPanelActions;
      default:
        return [];
    }
  };

  const getRoleDisplayName = () => {
    switch (userRole) {
      case 'media-buyer':
        return 'Media Buyer';
      case 'media-owner':
        return 'Media Owner';
      case 'vetting-panel':
        return 'ASP Vetting Panel';
      default:
        return userRole;
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Bell className="w-5 h-5" />
          <span>Notification Demo</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Trigger {getRoleDisplayName()} notifications
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-2">
          {getActionsForRole().map((action, index) => {
            const Icon = action.icon;
            return (
              <Button
                key={index}
                variant="outline"
                className="justify-start h-auto p-3"
                onClick={() => {
                  action.action();
                  toast.success('Notification triggered!');
                }}
              >
                <div className="flex items-center space-x-3 w-full">
                  <div className={`p-2 rounded-full ${action.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-sm">{action.label}</div>
                  </div>
                </div>
              </Button>
            );
          })}
        </div>
        
        <div className="mt-4 p-3 bg-muted rounded-lg">
          <p className="text-xs text-muted-foreground">
            Click any button above to trigger a {getRoleDisplayName().toLowerCase()} notification. 
            The notification will appear in the notification center in the top navigation.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}