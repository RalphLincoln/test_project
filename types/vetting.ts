export interface VettingSubmission {
  id: string;
  title: string;
  advertiser: string;
  agency: string;
  category: string;
  mediaType: string;
  submissionDate: string;
  status: 'pending' | 'under-review' | 'approved' | 'rejected';
  priority: 'standard' | 'accelerated-8h' | 'accelerated-16h';
  fee: number;
  thumbnail: string;
  reviewDate?: string;
  certificateId?: string;
}

export interface VettingItem extends VettingSubmission {
  reviewStatus: 'pending' | 'under-review' | 'approved' | 'rejected';
  reviewer?: string;
  rejectionReason?: string;
  materials: {
    script?: string;
    storyboard?: string;
    videoFile?: string;
    audioFile?: string;
    printLayout?: string;
    productSamples: number;
  };
  documents: {
    nafdacCertificate: boolean;
    clientAuthorization: boolean;
    productRegistration: boolean;
    apconPractitioner: string;
  };
  content: {
    thumbnail: string;
    description: string;
    targetAudience: string;
    claims: string[];
  };
  complianceChecks: {
    legalCompliance: boolean;
    culturalSensitivity: boolean;
    truthfulness: boolean;
    socialResponsibility: boolean;
    fairCompetition: boolean;
  };
}

export interface Certificate {
  id: string;
  certificateNumber: string;
  title: string;
  advertiser: string;
  agency: string;
  category: string;
  mediaType: string;
  issueDate: string;
  expiryDate: string;
  status: 'active' | 'expired' | 'revoked';
  fee: number;
  thumbnail: string;
  reviewer: string;
  validityPeriod: string;
}

export interface ComplianceViolation {
  id: string;
  advertiser: string;
  agency: string;
  adTitle: string;
  violationType: 'pre-exposure' | 'foreign-model' | 'content-violation' | 'documentation';
  severity: 'low' | 'medium' | 'high';
  description: string;
  detectionDate: string;
  status: 'open' | 'investigating' | 'closed' | 'appealed';
  penalty: number;
  reportedBy: string;
}

export interface VettingFee {
  id: string;
  submissionId: string;
  advertiser: string;
  agency: string;
  adTitle: string;
  feeType: 'regular' | 'accelerated-8h' | 'accelerated-16h' | 'foreign-model';
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'pending' | 'paid' | 'overdue' | 'waived';
  description: string;
}

export interface RegulatoryAgency {
  name: string;
  acronym: string;
  focus: string;
  collaborationLevel: number;
  recentUpdates: number;
  contactPerson: string;
}

export interface FeeStructure {
  type: string;
  description: string;
  amount: number;
  conditions: string;
}

// APCON Media Types
export const APCON_MEDIA_TYPES = [
  { value: 'print', label: 'Print (Newspapers, Magazines, Posters)' },
  { value: 'broadcast', label: 'Broadcast (Television, Radio)' },
  { value: 'out-of-home', label: 'Out-of-Home (Billboards, Transit)' },
  { value: 'cinema', label: 'Cinema (Movie Theater Ads)' },
  { value: 'ambient', label: 'Ambient (Environmental/Guerrilla)' },
  { value: 'direct-mail', label: 'Direct Mail (Postal Marketing)' },
  { value: 'internet', label: 'Internet (Digital/Social Media)' }
];

// APCON Product/Service Categories
export const APCON_CATEGORIES = [
  { value: 'foods', label: 'Foods' },
  { value: 'drinks', label: 'Drinks' },
  { value: 'cosmetics', label: 'Cosmetics' },
  { value: 'pharmaceuticals', label: 'Pharmaceuticals' },
  { value: 'financial-services', label: 'Financial Services' },
  { value: 'telecommunications', label: 'Telecommunications' },
  { value: 'alcoholic-beverages', label: 'Alcoholic Beverages' },
  { value: 'tobacco', label: 'Tobacco Products' },
  { value: 'automobiles', label: 'Automobiles' },
  { value: 'real-estate', label: 'Real Estate' },
  { value: 'education', label: 'Education' },
  { value: 'healthcare', label: 'Healthcare Services' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'fashion', label: 'Fashion & Clothing' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'home-appliances', label: 'Home Appliances' },
  { value: 'furniture', label: 'Furniture' },
  { value: 'building-materials', label: 'Building Materials' },
  { value: 'agriculture', label: 'Agriculture' },
  { value: 'energy', label: 'Energy & Utilities' },
  { value: 'transport', label: 'Transport Services' },
  { value: 'travel-tourism', label: 'Travel & Tourism' },
  { value: 'sports', label: 'Sports & Recreation' },
  { value: 'insurance', label: 'Insurance' },
  { value: 'legal-services', label: 'Legal Services' },
  { value: 'professional-services', label: 'Professional Services' },
  { value: 'government', label: 'Government/Public Service' },
  { value: 'non-profit', label: 'Non-Profit Organizations' },
  { value: 'retail', label: 'Retail' },
  { value: 'general-goods-services', label: 'General Goods and Services' }
];