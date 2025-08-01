import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { MediaItem, Order, Campaign, AppState, Notification } from '../types';
import { STORAGE_KEYS } from '../constants/navigation';
import { createSampleOrders, createSampleCampaigns, createDefaultProject } from '../data/sampleData';
import oscarBillboard from 'figma:asset/88999bc7a2fa4f572753664538751647c2e297ae.png';
import highwayDigitalBillboard from 'figma:asset/3c8ee456433e71b3c765e2065b0c0864f667f487.png';

export const useAppData = () => {
  const [state, setState] = useState<AppState>({
    activeTab: 'dashboard',
    accountType: 'media-buyer',
    showCreateProject: false,
    showTeamInvitation: false,
    showJoinProjectPage: false,
    newProjectName: '',
    mobileMenuOpen: false,
    loading: false,
    error: null,
    
    // Media Owner states
    showAddMedia: false,
    showLocationModal: false,
    showPhotoPreview: false,
    previewPhoto: null,
    selectedMedia: null,
    showCampaignDetails: false,
    selectedCampaign: null,
    showMediaBuyerCampaignDetails: false,
    showProofModal: false,
    showMediaInventoryDetails: false,
    showMediaDetails: false,
    
    // Printing workflow states
    showPrintingPayment: false,
    showPrintingDetails: false,
    showInstallationDetails: false,

    // Notification states
    notifications: [],
    showNotifications: false,

    // Data states
    mediaInventory: [],
    orders: [],
    campaigns: [],
    projects: [createDefaultProject()],
    currentProject: createDefaultProject()
  });

  // Load initial data
  useEffect(() => {
    loadInitialData();
  }, []);

  // Save data to localStorage when state changes
  useEffect(() => {
    if (state.mediaInventory.length > 0) {
      localStorage.setItem(STORAGE_KEYS.MEDIA_INVENTORY, JSON.stringify(state.mediaInventory));
    }
  }, [state.mediaInventory]);

  useEffect(() => {
    if (state.orders.length > 0) {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
    }
  }, [state.orders]);

  useEffect(() => {
    if (state.campaigns.length > 0) {
      localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(state.campaigns));
    }
  }, [state.campaigns]);

  useEffect(() => {
    if (state.projects.length > 0) {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(state.projects));
    }
  }, [state.projects]);

  const loadInitialData = async () => {
    try {
      setState(prev => ({ ...prev, loading: true }));
      
      // Load from localStorage or set defaults
      const savedInventory = localStorage.getItem(STORAGE_KEYS.MEDIA_INVENTORY);
      const mediaInventory = savedInventory ? JSON.parse(savedInventory) : [];

      const savedOrders = localStorage.getItem(STORAGE_KEYS.ORDERS);
      const orders = savedOrders ? JSON.parse(savedOrders) : createSampleOrders();

      const savedCampaigns = localStorage.getItem(STORAGE_KEYS.CAMPAIGNS);
      const campaigns = savedCampaigns ? JSON.parse(savedCampaigns) : createSampleCampaigns();

      const savedProjects = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      let projects = [createDefaultProject()];
      let currentProject = createDefaultProject();
      
      if (savedProjects) {
        const parsedProjects = JSON.parse(savedProjects);
        projects = parsedProjects;
        currentProject = parsedProjects.length > 0 ? parsedProjects[0] : createDefaultProject();
      }

      setState(prev => ({
        ...prev,
        mediaInventory,
        orders,
        campaigns,
        projects,
        currentProject,
        loading: false
      }));

    } catch (error) {
      console.error('Error loading initial data:', error);
      setState(prev => ({
        ...prev,
        error: 'Failed to load application data',
        loading: false
      }));
      toast.error('Failed to load application data');
    }
  };

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const addMediaItem = (data: any) => {
    const newMedia: MediaItem = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date(),
      available: true
    };
    setState(prev => ({
      ...prev,
      mediaInventory: [newMedia, ...prev.mediaInventory]
    }));
  };

  const addOrder = () => {
    const newOrder: Order = {
      id: Date.now().toString(),
      campaignName: 'New Campaign',
      mediaSpace: 'TBD',
      amount: 0,
      status: 'pending',
      createdAt: new Date()
    };
    setState(prev => ({
      ...prev,
      orders: [newOrder, ...prev.orders]
    }));
  };

  const updateCampaign = (campaignId: string, updates: Partial<Campaign>) => {
    setState(prev => ({
      ...prev,
      campaigns: prev.campaigns.map(c => 
        c.id === campaignId ? { ...c, ...updates } : c
      )
    }));
  };

  const updateCampaignStatus = (campaignId: string, status: Campaign['status'], details?: any) => {
    setState(prev => ({
      ...prev,
      campaigns: prev.campaigns.map(c => 
        c.id === campaignId 
          ? { ...c, status, ...details }
          : c
      )
    }));
  };

  const completeProofOfPerformance = (campaignId: string) => {
    setState(prev => ({
      ...prev,
      campaigns: prev.campaigns.map(c => 
        c.id === campaignId 
          ? { 
              ...c, 
              status: 'completed' as const,
              proofSubmitted: true,
              proofSubmittedAt: new Date(),
              installationDetails: {
                ...c.installationDetails,
                completedDate: new Date().toISOString(),
                documents: [...(c.installationDetails?.documents || []), 'proof-of-performance.pdf'],
                photos: [
                  oscarBillboard,
                  highwayDigitalBillboard,
                  ...(c.installationDetails?.photos || [])
                ]
              }
            }
          : c
      )
    }));
  };

  const addNotification = (notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    
    setState(prev => ({
      ...prev,
      notifications: [newNotification, ...prev.notifications]
    }));

    // Show toast notification based on account type and notification type
    if (notification.type === 'proof-request') {
      // For media owners receiving proof requests
      toast.info('📸 Proof of performance requested', {
        description: notification.message,
        action: {
          label: 'View Campaign',
          onClick: () => {
            // This would navigate to the campaign details
            console.log('Navigate to campaign:', notification.campaignId);
          }
        }
      });
    } else if (notification.type === 'proof-submitted') {
      // For media buyers receiving proof submissions
      toast.success('✅ Proof of performance received', {
        description: notification.message
      });
    }
  };

  const markNotificationAsRead = (notificationId: string) => {
    setState(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => 
        n.id === notificationId ? { ...n, isRead: true } : n
      )
    }));
  };

  const requestProofOfPerformance = (campaignId: string) => {
    setState(prev => {
      const updatedCampaigns = prev.campaigns.map(c => 
        c.id === campaignId 
          ? { 
              ...c, 
              proofRequested: true,
              proofRequestedAt: new Date()
            }
          : c
      );

      // Also update selected campaign if it's the same one
      const updatedSelectedCampaign = prev.selectedCampaign?.id === campaignId
        ? { 
            ...prev.selectedCampaign, 
            proofRequested: true,
            proofRequestedAt: new Date()
          }
        : prev.selectedCampaign;

      return {
        ...prev,
        campaigns: updatedCampaigns,
        selectedCampaign: updatedSelectedCampaign
      };
    });

    // Add notification for media owner
    const campaign = state.campaigns.find(c => c.id === campaignId);
    if (campaign) {
      addNotification({
        type: 'proof-request',
        title: 'Proof of Performance Requested',
        message: `Media buyer has requested proof of performance for campaign "${campaign.name}". Please provide photo and video evidence of the installation.`,
        campaignId,
        isRead: false,
        actionRequired: true
      });
    }
  };

  return {
    state,
    updateState,
    addMediaItem,
    addOrder,
    updateCampaign,
    updateCampaignStatus,
    completeProofOfPerformance,
    addNotification,
    markNotificationAsRead,
    requestProofOfPerformance,
    loadInitialData
  };
};