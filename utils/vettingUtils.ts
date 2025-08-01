export const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'under-review':
      return 'bg-blue-100 text-blue-800';
    case 'approved':
    case 'active':
    case 'paid':
      return 'bg-green-100 text-green-800';
    case 'rejected':
    case 'expired':
    case 'revoked':
    case 'overdue':
      return 'bg-red-100 text-red-800';
    case 'waived':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical':
      return 'bg-red-100 text-red-800';
    case 'high':
      return 'bg-orange-100 text-orange-800';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'low':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'accelerated-8h':
      return 'bg-orange-100 text-orange-800';
    case 'accelerated-16h':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-blue-100 text-blue-800';
  }
};

export const getFeeTypeLabel = (type: string) => {
  const labels = {
    'regular': 'Regular Vetting',
    'accelerated-8h': '8H Accelerated',
    'accelerated-16h': '16H Accelerated',
    'foreign-model': 'Foreign Model',
    'foreign-production': 'Foreign Production',
    'verification': 'Verification',
    'penalty': 'Penalty'
  };
  return labels[type as keyof typeof labels] || type;
};

export const getViolationTypeLabel = (type: string) => {
  const labels = {
    'pre-exposure': 'Pre-Exposure Violation',
    'content-violation': 'Content Violation',
    'foreign-model': 'Foreign Model Usage',
    'false-claims': 'False/Misleading Claims',
    'cultural-insensitivity': 'Cultural Insensitivity'
  };
  return labels[type as keyof typeof labels] || type;
};

export const getComplianceStatus = (checks: Record<string, boolean>) => {
  const totalChecks = Object.keys(checks).length;
  const passedChecks = Object.values(checks).filter(Boolean).length;
  const percentage = (passedChecks / totalChecks) * 100;
  
  if (percentage === 100) return { status: 'Compliant', color: 'text-green-600', percentage };
  if (percentage >= 80) return { status: 'Minor Issues', color: 'text-yellow-600', percentage };
  return { status: 'Non-Compliant', color: 'text-red-600', percentage };
};

export const calculateMetrics = <T extends { status: string; amount?: number; fee?: number }>(items: T[]) => {
  const total = items.length;
  const pending = items.filter(item => item.status === 'pending').length;
  const approved = items.filter(item => item.status === 'approved' || item.status === 'active').length;
  const totalRevenue = items.reduce((sum, item) => sum + ((item.amount || item.fee) || 0), 0);
  
  return { total, pending, approved, totalRevenue };
};