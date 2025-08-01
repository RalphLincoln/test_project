import { useState, useEffect, useCallback } from 'react';

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'update';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  actionUrl?: string;
  actionLabel?: string;
  metadata?: Record<string, any>;
}

interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  categories: {
    [key: string]: boolean;
  };
}

// Mock notification generators for different roles
const generateMediaBuyerNotifications = (): Notification[] => [
  {
    id: 'MB-001',
    type: 'success',
    title: 'Campaign Approved',
    message: 'Your campaign "Tesla Model Y Launch" has been approved by APCON and is ready for production.',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'campaigns',
    priority: 'high',
    actionUrl: '/campaigns/CMP-001',
    actionLabel: 'View Campaign',
    metadata: { campaignId: 'CMP-001', campaignName: 'Tesla Model Y Launch' }
  },
  {
    id: 'MB-002',
    type: 'info',
    title: 'Creative Under Review',
    message: 'Your creative "Nike Air Max Hero" is currently being reviewed by APCON. Expected completion: 2 business days.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'creatives',
    priority: 'medium',
    actionUrl: '/creatives/CRT-002',
    actionLabel: 'View Creative',
    metadata: { creativeId: 'CRT-002' }
  },
  {
    id: 'MB-003',
    type: 'warning',
    title: 'Budget Alert',
    message: 'Your campaign budget has reached 85% of the allocated amount. Consider adjusting spend limits.',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'billing',
    priority: 'high',
    actionUrl: '/campaigns/CMP-003',
    actionLabel: 'Manage Budget'
  },
  {
    id: 'MB-004',
    type: 'update',
    title: 'Installation Complete',
    message: 'Your billboard campaign at Victoria Island has been successfully installed and is now live.',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    isRead: true,
    category: 'campaigns',
    priority: 'medium',
    actionUrl: '/campaigns/CMP-002',
    actionLabel: 'View Performance'
  },
  {
    id: 'MB-005',
    type: 'success',
    title: 'Payment Processed',
    message: 'Payment of ₦1,250,000 for Order #ORD-2024-001 has been successfully processed.',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    isRead: true,
    category: 'billing',
    priority: 'low',
    actionUrl: '/orders/ORD-2024-001',
    actionLabel: 'View Receipt'
  },
  {
    id: 'MB-006',
    type: 'info',
    title: 'Premium Feature Alert',
    message: 'Unlock advanced analytics and exclusive inventory with Premium. Special offer: 20% off first year!',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'premium',
    priority: 'low',
    actionLabel: 'Upgrade Now'
  },
  {
    id: 'MB-007',
    type: 'error',
    title: 'Creative Rejected',
    message: 'Your creative "Beverage Summer Ad" was rejected. Reason: Missing disclaimer text. Please revise and resubmit.',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'creatives',
    priority: 'urgent',
    actionUrl: '/creatives/CRT-005',
    actionLabel: 'Fix Issues'
  }
];

const generateMediaOwnerNotifications = (): Notification[] => [
  {
    id: 'MO-001',
    type: 'success',
    title: 'New Booking Confirmed',
    message: 'Premium Ad Agency has booked your billboard at Lekki-Ikoyi Link Bridge for 30 days. Revenue: ₦850,000.',
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'bookings',
    priority: 'high',
    actionUrl: '/bookings/BKG-2024-045',
    actionLabel: 'View Booking',
    metadata: { bookingId: 'BKG-2024-045', revenue: 850000 }
  },
  {
    id: 'MO-002',
    type: 'info',
    title: 'Production Required',
    message: 'Campaign "Samsung Galaxy Launch" requires printing and installation. Estimated completion: 3 days.',
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'production',
    priority: 'high',
    actionUrl: '/campaigns/CMP-001',
    actionLabel: 'Start Production'
  },
  {
    id: 'MO-003',
    type: 'success',
    title: 'Payment Received',
    message: 'Payment of ₦1,250,000 received from Premium Ad Agency for Order #ORD-2024-001.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'finance',
    priority: 'medium',
    actionUrl: '/finance/payments',
    actionLabel: 'View Details'
  },
  {
    id: 'MO-004',
    type: 'warning',
    title: 'Maintenance Required',
    message: 'Your digital billboard at Surulere requires maintenance. Screen brightness below optimal levels.',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'maintenance',
    priority: 'high',
    actionUrl: '/inventory/MS-015',
    actionLabel: 'Schedule Maintenance'
  },
  {
    id: 'MO-005',
    type: 'update',
    title: 'Installation Completed',
    message: 'Billboard installation for "Coca Cola Campaign" at Allen Avenue has been completed successfully.',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    isRead: true,
    category: 'production',
    priority: 'medium',
    actionUrl: '/campaigns/CMP-003',
    actionLabel: 'View Campaign'
  },
  {
    id: 'MO-006',
    type: 'info',
    title: 'Performance Milestone',
    message: 'Your media space at Victoria Island has reached 1M impressions this month! Top performing location.',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    isRead: true,
    category: 'analytics',
    priority: 'low',
    actionUrl: '/analytics/performance',
    actionLabel: 'View Analytics'
  }
];

const generateVettingPanelNotifications = (): Notification[] => [
  {
    id: 'VP-001',
    type: 'urgent',
    title: 'Urgent Review Required',
    message: 'High-priority creative submission from Premium Ad Agency requires immediate review. SLA: 4 hours remaining.',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'review',
    priority: 'urgent',
    actionUrl: '/review/CRV-2024-089',
    actionLabel: 'Review Now',
    metadata: { submissionId: 'CRV-2024-089', slaHours: 4 }
  },
  {
    id: 'VP-002',
    type: 'warning',
    title: 'Compliance Violation',
    message: 'Media Owner "Lagos Outdoor" has violated advertising guidelines. Case ID: VIO-2024-012 requires investigation.',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'compliance',
    priority: 'high',
    actionUrl: '/compliance/VIO-2024-012',
    actionLabel: 'Investigate',
    metadata: { violationId: 'VIO-2024-012' }
  },
  {
    id: 'VP-003',
    type: 'info',
    title: 'New Submission Received',
    message: '15 new creative submissions received today. Total pending reviews: 47. Average review time: 1.8 days.',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'review',
    priority: 'medium',
    actionUrl: '/review/queue',
    actionLabel: 'View Queue'
  },
  {
    id: 'VP-004',
    type: 'success',
    title: 'Certificate Issued',
    message: 'APCON Certificate #CERT-2024-156 has been successfully issued to Global Media Agency.',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    isRead: true,
    category: 'certificates',
    priority: 'low',
    actionUrl: '/certificates/CERT-2024-156',
    actionLabel: 'View Certificate'
  },
  {
    id: 'VP-005',
    type: 'update',
    title: 'Fee Payment Overdue',
    message: 'Vetting fee payment of ₦75,000 from City Billboards Ltd is 5 days overdue. Consider sending reminder.',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    isRead: false,
    category: 'billing',
    priority: 'high',
    actionUrl: '/billing/overdue',
    actionLabel: 'Send Reminder'
  },
  {
    id: 'VP-006',
    type: 'info',
    title: 'Monthly Report Ready',
    message: 'July 2024 APCON compliance report is ready for download. 234 reviews completed, 96.8% approval rate.',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    isRead: true,
    category: 'reports',
    priority: 'low',
    actionUrl: '/reports/monthly',
    actionLabel: 'Download Report'
  }
];

export function useNotifications(userRole: 'media-buyer' | 'media-owner' | 'vetting-panel') {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [settings, setSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    categories: {
      campaigns: true,
      creatives: true,
      billing: true,
      premium: true,
      bookings: true,
      production: true,
      finance: true,
      maintenance: true,
      analytics: true,
      review: true,
      compliance: true,
      certificates: true,
      reports: true
    }
  });

  // Load notifications based on user role
  useEffect(() => {
    setIsLoading(true);
    
    let roleNotifications: Notification[] = [];
    switch (userRole) {
      case 'media-buyer':
        roleNotifications = generateMediaBuyerNotifications();
        break;
      case 'media-owner':
        roleNotifications = generateMediaOwnerNotifications();
        break;
      case 'vetting-panel':
        roleNotifications = generateVettingPanelNotifications();
        break;
    }
    
    setNotifications(roleNotifications.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    ));
    
    setTimeout(() => setIsLoading(false), 500);
  }, [userRole]);

  const getUnreadCount = useCallback(() => {
    return notifications.filter(n => !n.isRead).length;
  }, [notifications]);

  const getNotificationsByCategory = useCallback((category: string) => {
    return notifications.filter(n => n.category === category);
  }, [notifications]);

  const getNotificationsByPriority = useCallback((priority: Notification['priority']) => {
    return notifications.filter(n => n.priority === priority);
  }, [notifications]);

  const markAsRead = useCallback((notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => 
        n.id === notificationId ? { ...n, isRead: true } : n
      )
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, isRead: true }))
    );
  }, []);

  const deleteNotification = useCallback((notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  }, []);

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `${userRole.toUpperCase()}-${Date.now()}`,
      timestamp: new Date().toISOString()
    };
    
    setNotifications(prev => [newNotification, ...prev]);
  }, [userRole]);

  const updateSettings = useCallback((newSettings: Partial<NotificationSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.1) { // 10% chance every 30 seconds
        const mockNotifications = {
          'media-buyer': [
            {
              type: 'info' as const,
              title: 'Campaign Update',
              message: 'Your campaign performance has improved by 15% this week.',
              category: 'campaigns',
              priority: 'low' as const,
              isRead: false
            }
          ],
          'media-owner': [
            {
              type: 'success' as const,
              title: 'New Inquiry',
              message: 'A new client is interested in your premium billboard location.',
              category: 'bookings',
              priority: 'medium' as const,
              isRead: false
            }
          ],
          'vetting-panel': [
            {
              type: 'info' as const,
              title: 'New Submission',
              message: 'A new creative has been submitted for APCON review.',
              category: 'review',
              priority: 'medium' as const,
              isRead: false
            }
          ]
        };

        const roleNotifications = mockNotifications[userRole];
        if (roleNotifications && roleNotifications.length > 0) {
          const randomNotification = roleNotifications[Math.floor(Math.random() * roleNotifications.length)];
          addNotification(randomNotification);
        }
      }
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [userRole, addNotification]);

  return {
    notifications,
    isLoading,
    settings,
    getUnreadCount,
    getNotificationsByCategory,
    getNotificationsByPriority,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    addNotification,
    updateSettings
  };
}