import { toast } from 'sonner@2.0.3';
import { Campaign } from '../types';

export const createProjectHandlers = (
  updateState: (updates: any) => void,
  state: any
) => ({
  handleProjectCreated: async (project: any) => {
    try {
      updateState({ loading: true });
      const updatedProjects = [...state.projects, project];
      updateState({
        projects: updatedProjects,
        currentProject: project,
        newProjectName: project.name,
        showTeamInvitation: true,
        loading: false
      });
      toast.success(`Project "${project.name}" created successfully`);
    } catch (error) {
      console.error('Error creating project:', error);
      toast.error('Failed to create project');
      updateState({ loading: false });
    }
  },

  handleProjectChange: async (project: any) => {
    try {
      updateState({ currentProject: project });
      toast.success(`Switched to "${project.name}" project`);
    } catch (error) {
      console.error('Error switching project:', error);
      toast.error('Failed to switch project');
    }
  },

  handleTeamInvitationsSent: (invitations: any[]) => {
    toast.success(`${invitations.length} team invitations sent successfully`);
    updateState({ showTeamInvitation: false });
  },

  handleJoinProjectPageOpen: () => {
    updateState({
      showCreateProject: false,
      showJoinProjectPage: true
    });
  },

  handleJoinProjectPageClose: () => {
    updateState({ showJoinProjectPage: false });
  }
});

export const createAccountHandlers = (
  updateState: (updates: any) => void
) => ({
  handleAccountTypeChange: (type: 'media-buyer' | 'media-owner') => {
    updateState({
      accountType: type,
      activeTab: 'dashboard'
    });
    toast.success(`Switched to ${type.replace('-', ' ')} account`);
  }
});

export const createMediaHandlers = (
  updateState: (updates: any) => void,
  addMediaItem: (data: any) => void
) => ({
  handleAddMedia: () => {
    updateState({ showAddMedia: true });
  },

  handleViewMedia: (media: any) => {
    updateState({ selectedMedia: media });
    toast.info(`Viewing media: ${media.name}`);
  },

  handleSaveMedia: async (data: any) => {
    try {
      updateState({ loading: true });
      addMediaItem(data);
      updateState({
        showAddMedia: false,
        loading: false
      });
      toast.success('Media space added successfully');
    } catch (error) {
      console.error('Error saving media:', error);
      toast.error('Failed to save media space');
      updateState({ loading: false });
    }
  },

  handleLocationConfirm: (locationData: any) => {
    toast.success('Location confirmed');
    updateState({ showLocationModal: false });
  },

  handlePhotoPreview: (file: File) => {
    updateState({
      previewPhoto: file,
      showPhotoPreview: true
    });
  },

  handlePhotoDone: (adjustedPhoto: any) => {
    toast.success('Photo processed successfully');
    updateState({ showPhotoPreview: false });
  }
});

export const createOrderHandlers = (
  updateState: (updates: any) => void,
  addOrder: () => void
) => ({
  handleViewOrder: (order: any) => {
    toast.info(`Viewing order: ${order.id}`);
  },

  handleNewOrder: async () => {
    try {
      addOrder();
      toast.success('New order created');
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Failed to create order');
    }
  }
});

export const createCampaignHandlers = (
  updateState: (updates: any) => void,
  updateCampaignStatus: (id: string, status: Campaign['status'], details?: any) => void,
  completeProofOfPerformance: (id: string) => void,
  requestProofOfPerformance: (id: string) => void,
  addNotification: (notification: any) => void,
  state: any
) => ({
  handleViewCampaign: (campaign: any) => {
    updateState({ selectedCampaign: campaign });
    if (state.accountType === 'media-owner') {
      updateState({ showCampaignDetails: true });
    } else {
      updateState({ showMediaBuyerCampaignDetails: true });
    }
  },

  handleStartPrinting: async (campaign?: any) => {
    try {
      const targetCampaign = campaign || state.selectedCampaign;
      if (!targetCampaign) {
        toast.error('No campaign selected');
        return;
      }

      updateState({ loading: true });
      updateCampaignStatus(targetCampaign.id, 'printed', {
        printingDetails: {
          vendor: 'Digital Print Solutions',
          cost: 45000,
          completedDate: new Date().toISOString(),
          documents: ['print-specs.pdf', 'completion-report.pdf'],
          photos: []
        }
      });
      
      updateState({ 
        loading: false,
        selectedCampaign: {
          ...targetCampaign,
          status: 'printed'
        },
        showProofModal: true // Automatically show proof modal
      });
      
      toast.success('Printing completed successfully! Please provide proof of performance.');
    } catch (error) {
      console.error('Error completing printing:', error);
      toast.error('Failed to complete printing process');
      updateState({ loading: false });
    }
  },

  handleStartInstallation: async (campaign?: any) => {
    try {
      const targetCampaign = campaign || state.selectedCampaign;
      if (!targetCampaign) {
        toast.error('No campaign selected');
        return;
      }

      updateState({ loading: true });
      updateCampaignStatus(targetCampaign.id, 'installing', {
        installationDetails: {
          vendor: 'Professional Installation Services',
          cost: 25000,
          startedDate: new Date().toISOString(),
          documents: ['installation-plan.pdf'],
          photos: []
        }
      });
      updateState({ loading: false });
      toast.success('Installation process started successfully');
    } catch (error) {
      console.error('Error starting installation:', error);
      toast.error('Failed to start installation process');
      updateState({ loading: false });
    }
  },

  handleMarkCompleted: async (campaign?: any) => {
    try {
      const targetCampaign = campaign || state.selectedCampaign;
      if (!targetCampaign) {
        toast.error('No campaign selected');
        return;
      }

      updateState({ loading: true });
      updateCampaignStatus(targetCampaign.id, 'installed', {
        installationDetails: {
          ...(targetCampaign.installationDetails || {}),
          completedDate: new Date().toISOString(),
          documents: ['installation-report.pdf', 'completion-certificate.pdf'],
          photos: [
            'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop'
          ]
        }
      });
      
      // Update the selected campaign in state to reflect the completed status
      updateState({ 
        selectedCampaign: {
          ...targetCampaign,
          status: 'installed'
        },
        loading: false,
        showProofModal: true // Automatically show proof modal
      });
      
      toast.success('Installation completed successfully! Please provide proof of performance.');
    } catch (error) {
      console.error('Error marking campaign as completed:', error);
      toast.error('Failed to complete campaign');
      updateState({ loading: false });
    }
  },

  handleBackFromCampaignDetails: () => {
    updateState({
      showCampaignDetails: false,
      selectedCampaign: null
    });
  },

  handleBackFromMediaBuyerCampaignDetails: () => {
    updateState({
      showMediaBuyerCampaignDetails: false,
      selectedCampaign: null
    });
  },

  handleViewMediaBuyerCampaign: (campaign: any) => {
    updateState({
      selectedCampaign: campaign,
      showMediaBuyerCampaignDetails: true
    });
  },

  handleProofOfPerformance: () => {
    updateState({ showProofModal: true });
  },

  handleSubmitProof: async (proofData: any) => {
    try {
      updateState({ loading: true });
      if (state.selectedCampaign) {
        completeProofOfPerformance(state.selectedCampaign.id);
        
        // Add notification for media buyer
        addNotification({
          type: 'proof-submitted',
          title: 'Proof of Performance Submitted',
          message: `Media owner has submitted proof of performance for campaign "${state.selectedCampaign.name}"`,
          campaignId: state.selectedCampaign.id,
          isRead: false,
          actionRequired: false
        });

        updateState({
          selectedCampaign: {
            ...state.selectedCampaign,
            status: 'completed' as const,
            proofRequested: false,
            proofSubmitted: true,
            proofSubmittedAt: new Date()
          }
        });
      }
      updateState({
        showProofModal: false,
        loading: false
      });
      toast.success('Proof of performance sent successfully');
    } catch (error) {
      console.error('Error submitting proof:', error);
      toast.error('Failed to send proof of performance');
      updateState({ loading: false });
    }
  },

  handleRequestProof: async (campaignId?: string) => {
    try {
      const targetCampaignId = campaignId || state.selectedCampaign?.id;
      if (!targetCampaignId) {
        toast.error('No campaign selected');
        return;
      }

      requestProofOfPerformance(targetCampaignId);
      
      // Add specific notification message for media buyers
      const campaign = state.campaigns.find((c: any) => c.id === targetCampaignId);
      if (campaign) {
        toast.success(`Proof of performance requested for "${campaign.name}". The media owner will be notified.`);
      } else {
        toast.success('Proof of performance requested successfully');
      }
    } catch (error) {
      console.error('Error requesting proof:', error);
      toast.error('Failed to request proof of performance');
    }
  }
});