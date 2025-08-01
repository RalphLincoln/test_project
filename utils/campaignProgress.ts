// Campaign progress utility functions
export type CampaignStatus = 
  | 'draft' 
  | 'active' 
  | 'paused' 
  | 'completed' 
  | 'not-running'
  | 'printing'
  | 'printed' 
  | 'installing'
  | 'installed'
  | 'live'
  | 'cancelled'
  | 'expired';

/**
 * Calculate campaign progress percentage based on status
 */
export function getCampaignProgress(status: CampaignStatus): number {
  switch (status) {
    case 'draft':
      return 10;
    case 'printing':
      return 25;
    case 'printed':
      return 40;
    case 'installing':
      return 60;
    case 'installed':
      return 80;
    case 'active':
    case 'live':
      return 100;
    case 'completed':
      return 100;
    case 'paused':
      return 75; // Assume paused campaigns are mostly complete but temporarily stopped
    case 'not-running':
      return 50; // Campaign is set up but not actively running
    case 'cancelled':
      return 0;
    case 'expired':
      return 100; // Expired campaigns have completed their lifecycle
    default:
      return 0;
  }
}

/**
 * Get progress bar width percentage for visual display
 */
export function getProgressBarWidth(status: CampaignStatus): string {
  return `${getCampaignProgress(status)}%`;
}

/**
 * Get workflow stage completion status
 */
export function getWorkflowStageStatus(status: CampaignStatus) {
  return {
    vetted: ['draft', 'printing', 'printed', 'installing', 'installed', 'active', 'live', 'completed', 'paused', 'not-running', 'expired'].includes(status),
    printing: ['printing', 'printed', 'installing', 'installed', 'active', 'live', 'completed', 'paused', 'expired'].includes(status),
    installing: ['installing', 'installed', 'active', 'live', 'completed', 'paused', 'expired'].includes(status),
    live: ['active', 'live', 'completed', 'expired'].includes(status)
  };
}

/**
 * Get workflow stage visual state
 */
export function getWorkflowStageState(status: CampaignStatus, stage: 'vetted' | 'printing' | 'installing' | 'live') {
  const stages = getWorkflowStageStatus(status);
  const isCompleted = stages[stage];
  
  // Determine if stage is current, completed, or pending
  switch (stage) {
    case 'vetted':
      return {
        completed: isCompleted,
        current: status === 'draft',
        pending: !isCompleted
      };
    case 'printing':
      return {
        completed: stages.printing && !['printing'].includes(status),
        current: status === 'printing',
        pending: !stages.printing
      };
    case 'installing':
      return {
        completed: stages.installing && !['installing'].includes(status),
        current: status === 'installing',
        pending: !stages.installing
      };
    case 'live':
      return {
        completed: stages.live && ['completed', 'expired'].includes(status),
        current: ['active', 'live', 'paused'].includes(status),
        pending: !stages.live
      };
    default:
      return { completed: false, current: false, pending: true };
  }
}

/**
 * Get campaign progress text description
 */
export function getCampaignProgressText(status: CampaignStatus): string {
  switch (status) {
    case 'draft':
      return 'Campaign created, awaiting approval';
    case 'printing':
      return 'Creative materials being printed';
    case 'printed':
      return 'Printing completed, ready for installation';
    case 'installing':
      return 'Installation in progress';
    case 'installed':
      return 'Installation completed, ready to go live';
    case 'active':
    case 'live':
      return 'Campaign is live and running';
    case 'completed':
      return 'Campaign completed successfully';
    case 'paused':
      return 'Campaign temporarily paused';
    case 'not-running':
      return 'Campaign set up but not running';
    case 'cancelled':
      return 'Campaign has been cancelled';
    case 'expired':
      return 'Campaign has expired';
    default:
      return 'Status unknown';
  }
}

/**
 * Get status color for visual indicators
 */
export function getStatusColor(status: CampaignStatus): string {
  switch (status) {
    case 'draft':
      return 'bg-gray-500';
    case 'printing':
      return 'bg-purple-500';
    case 'printed':
      return 'bg-indigo-500';
    case 'installing':
      return 'bg-orange-500';
    case 'installed':
      return 'bg-teal-500';
    case 'active':
    case 'live':
      return 'bg-green-500';
    case 'completed':
      return 'bg-blue-500';
    case 'paused':
      return 'bg-yellow-500';
    case 'not-running':
      return 'bg-red-500';
    case 'cancelled':
      return 'bg-red-600';
    case 'expired':
      return 'bg-gray-600';
    default:
      return 'bg-gray-500';
  }
}

/**
 * Get display-friendly status text
 */
export function getStatusText(status: CampaignStatus): string {
  switch (status) {
    case 'draft':
      return 'Draft';
    case 'active':
      return 'Active';
    case 'paused':
      return 'Paused';
    case 'completed':
      return 'Completed';
    case 'not-running':
      return 'Not Running';
    case 'printing':
      return 'Printing';
    case 'printed':
      return 'Printed';
    case 'installing':
      return 'Installing';
    case 'installed':
      return 'Installed';
    case 'live':
      return 'Live';
    case 'cancelled':
      return 'Cancelled';
    case 'expired':
      return 'Expired';
    default:
      return status.charAt(0).toUpperCase() + status.slice(1);
  }
}