export interface RegulatoryBody {
  id: string;
  name: string;
  acronym: string;
  country: string;
  logo: string;
  description: string;
  specializations: string[];
  processingTime: string;
  website: string;
  contactEmail: string;
  isActive: boolean;
}

export interface VettingFee {
  id: string;
  regulatoryBodyId: string;
  category: string;
  description: string;
  baseAmount: number;
  currency: string;
  expeditedAmount?: number;
  additionalFees?: {
    name: string;
    amount: number;
    description: string;
  }[];
}

export interface DocumentRequirement {
  id: string;
  regulatoryBodyId: string;
  name: string;
  description: string;
  isRequired: boolean;
  acceptedFormats: string[];
  maxSize: number; // in MB
  category: 'creative' | 'legal' | 'compliance' | 'business';
}

export interface VettingApplication {
  id: string;
  applicantId: string;
  regulatoryBodyId: string;
  creativeId: string;
  creativeTitle: string;
  mediaType: 'billboard' | 'digital-display' | 'transit' | 'street-furniture' | 'aerial';
  campaignDetails: {
    advertiser: string;
    agency: string;
    targetAudience: string;
    campaignDuration: string;
    estimatedImpressions: number;
    locations: string[];
  };
  selectedFees: {
    feeId: string;
    amount: number;
    isExpedited: boolean;
  }[];
  uploadedDocuments: {
    requirementId: string;
    fileName: string;
    fileSize: number;
    uploadDate: string;
    status: 'uploaded' | 'verified' | 'rejected';
  }[];
  applicationDate: string;
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'rejected' | 'requires-changes';
  reviewNotes?: string;
  estimatedCompletion?: string;
  certificateId?: string;
  totalFee: number;
  paymentStatus: 'pending' | 'paid' | 'failed';
}