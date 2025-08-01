import { useCallback } from 'react';
import { useNotifications } from './useNotifications';
import { toast } from 'sonner@2.0.3';

interface CreateNotificationParams {
  type: 'info' | 'success' | 'warning' | 'error' | 'update';
  title: string;
  message: string;
  category: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  actionUrl?: string;
  actionLabel?: string;
  metadata?: Record<string, any>;
  showToast?: boolean;
}

export function useNotificationService(userRole: 'media-buyer' | 'media-owner' | 'vetting-panel') {
  const { addNotification } = useNotifications(userRole);

  const createNotification = useCallback((params: CreateNotificationParams) => {
    const notification = {
      type: params.type,
      title: params.title,
      message: params.message,
      category: params.category,
      priority: params.priority || 'medium',
      actionUrl: params.actionUrl,
      actionLabel: params.actionLabel,
      metadata: params.metadata,
      isRead: false
    };

    addNotification(notification);

    // Optionally show a toast notification
    if (params.showToast) {
      const toastConfig = {
        description: params.message
      };

      switch (params.type) {
        case 'success':
          toast.success(params.title, toastConfig);
          break;
        case 'warning':
          toast.warning(params.title, toastConfig);
          break;
        case 'error':
          toast.error(params.title, toastConfig);
          break;
        default:
          toast.info(params.title, toastConfig);
      }
    }
  }, [addNotification]);

  // Predefined notification creators for common scenarios
  const notificationCreators = {
    // Media Buyer notifications
    campaignApproved: useCallback((campaignId: string, campaignName: string) => {
      if (userRole === 'media-buyer') {
        createNotification({
          type: 'success',
          title: 'Campaign Approved',
          message: `Your campaign "${campaignName}" has been approved and is ready for production.`,
          category: 'campaigns',
          priority: 'high',
          actionUrl: `/campaigns/${campaignId}`,
          actionLabel: 'View Campaign',
          metadata: { campaignId, campaignName },
          showToast: true
        });
      }
    }, [userRole, createNotification]),

    creativeRejected: useCallback((creativeId: string, creativeName: string, reason: string) => {
      if (userRole === 'media-buyer') {
        createNotification({
          type: 'error',
          title: 'Creative Rejected',
          message: `Your creative "${creativeName}" was rejected. Reason: ${reason}`,
          category: 'creatives',
          priority: 'urgent',
          actionUrl: `/creatives/${creativeId}`,
          actionLabel: 'Fix Issues',
          metadata: { creativeId, reason },
          showToast: true
        });
      }
    }, [userRole, createNotification]),

    budgetAlert: useCallback((campaignId: string, percentage: number) => {
      if (userRole === 'media-buyer') {
        createNotification({
          type: 'warning',
          title: 'Budget Alert',
          message: `Your campaign budget has reached ${percentage}% of the allocated amount.`,
          category: 'billing',
          priority: 'high',
          actionUrl: `/campaigns/${campaignId}`,
          actionLabel: 'Manage Budget',
          metadata: { campaignId, percentage }
        });
      }
    }, [userRole, createNotification]),

    paymentProcessed: useCallback((orderId: string, amount: number) => {
      if (userRole === 'media-buyer') {
        createNotification({
          type: 'success',
          title: 'Payment Processed',
          message: `Payment of ₦${amount.toLocaleString()} for Order #${orderId} has been processed.`,
          category: 'billing',
          priority: 'low',
          actionUrl: `/orders/${orderId}`,
          actionLabel: 'View Receipt',
          metadata: { orderId, amount }
        });
      }
    }, [userRole, createNotification]),

    // Media Owner notifications
    newBooking: useCallback((bookingId: string, clientName: string, revenue: number) => {
      if (userRole === 'media-owner') {
        createNotification({
          type: 'success',
          title: 'New Booking Confirmed',
          message: `${clientName} has booked your media space. Revenue: ₦${revenue.toLocaleString()}`,
          category: 'bookings',
          priority: 'high',
          actionUrl: `/bookings/${bookingId}`,
          actionLabel: 'View Booking',
          metadata: { bookingId, clientName, revenue },
          showToast: true
        });
      }
    }, [userRole, createNotification]),

    productionRequired: useCallback((campaignId: string, campaignName: string, estimatedDays: number) => {
      if (userRole === 'media-owner') {
        createNotification({
          type: 'info',
          title: 'Production Required',
          message: `Campaign "${campaignName}" requires production. Estimated completion: ${estimatedDays} days.`,
          category: 'production',
          priority: 'high',
          actionUrl: `/campaigns/${campaignId}`,
          actionLabel: 'Start Production',
          metadata: { campaignId, estimatedDays }
        });
      }
    }, [userRole, createNotification]),

    maintenanceRequired: useCallback((mediaSpaceId: string, issue: string) => {
      if (userRole === 'media-owner') {
        createNotification({
          type: 'warning',
          title: 'Maintenance Required',
          message: `Your media space requires maintenance: ${issue}`,
          category: 'maintenance',
          priority: 'high',
          actionUrl: `/inventory/${mediaSpaceId}`,
          actionLabel: 'Schedule Maintenance',
          metadata: { mediaSpaceId, issue }
        });
      }
    }, [userRole, createNotification]),

    paymentReceived: useCallback((orderId: string, amount: number, clientName: string) => {
      if (userRole === 'media-owner') {
        createNotification({
          type: 'success',
          title: 'Payment Received',
          message: `Payment of ₦${amount.toLocaleString()} received from ${clientName}.`,
          category: 'finance',
          priority: 'medium',
          actionUrl: `/finance/payments`,
          actionLabel: 'View Details',
          metadata: { orderId, amount, clientName }
        });
      }
    }, [userRole, createNotification]),

    // ASP Vetting Panel notifications
    urgentReview: useCallback((submissionId: string, clientName: string, hoursRemaining: number) => {
      if (userRole === 'vetting-panel') {
        createNotification({
          type: 'urgent',
          title: 'Urgent Review Required',
          message: `High-priority submission from ${clientName} requires review. SLA: ${hoursRemaining} hours remaining.`,
          category: 'review',
          priority: 'urgent',
          actionUrl: `/review/${submissionId}`,
          actionLabel: 'Review Now',
          metadata: { submissionId, clientName, hoursRemaining },
          showToast: true
        });
      }
    }, [userRole, createNotification]),

    complianceViolation: useCallback((violationId: string, mediaOwner: string) => {
      if (userRole === 'vetting-panel') {
        createNotification({
          type: 'warning',
          title: 'Compliance Violation',
          message: `Media Owner "${mediaOwner}" has violated advertising guidelines.`,
          category: 'compliance',
          priority: 'high',
          actionUrl: `/compliance/${violationId}`,
          actionLabel: 'Investigate',
          metadata: { violationId, mediaOwner }
        });
      }
    }, [userRole, createNotification]),

    certificateIssued: useCallback((certificateId: string, recipientName: string) => {
      if (userRole === 'vetting-panel') {
        createNotification({
          type: 'success',
          title: 'Certificate Issued',
          message: `APCON Certificate #${certificateId} has been issued to ${recipientName}.`,
          category: 'certificates',
          priority: 'low',
          actionUrl: `/certificates/${certificateId}`,
          actionLabel: 'View Certificate',
          metadata: { certificateId, recipientName }
        });
      }
    }, [userRole, createNotification]),

    overduePayment: useCallback((clientName: string, amount: number, daysPastDue: number) => {
      if (userRole === 'vetting-panel') {
        createNotification({
          type: 'warning',
          title: 'Fee Payment Overdue',
          message: `Vetting fee of ₦${amount.toLocaleString()} from ${clientName} is ${daysPastDue} days overdue.`,
          category: 'billing',
          priority: 'high',
          actionUrl: '/billing/overdue',
          actionLabel: 'Send Reminder',
          metadata: { clientName, amount, daysPastDue }
        });
      }
    }, [userRole, createNotification])
  };

  return {
    createNotification,
    ...notificationCreators
  };
}