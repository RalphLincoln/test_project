import { VettingSubmission, Certificate, ComplianceViolation, VettingFee, RegulatoryAgency, VettingItem, FeeStructure } from '../types/vetting';

export const mockVettingSubmissions: VettingSubmission[] = [
  {
    id: 'VET-001',
    title: 'Coca-Cola Summer Campaign',
    advertiser: 'The Coca-Cola Company',
    agency: 'McCann Lagos',
    category: 'drinks',
    mediaType: 'broadcast',
    submissionDate: '2024-07-22',
    status: 'pending',
    priority: 'standard',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop'
  },
  {
    id: 'VET-002',
    title: 'GTBank Digital Banking Ad',
    advertiser: 'Guaranty Trust Bank',
    agency: 'X3M Ideas',
    category: 'financial-services',
    mediaType: 'internet',
    submissionDate: '2024-07-21',
    status: 'under-review',
    priority: 'accelerated-8h',
    fee: 280000,
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
  },
  {
    id: 'VET-003',
    title: 'MTN Data Promotion',
    advertiser: 'MTN Nigeria',
    agency: 'SO&U Saatchi & Saatchi',
    category: 'telecommunications',
    mediaType: 'broadcast',
    submissionDate: '2024-07-20',
    status: 'approved',
    priority: 'standard',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
    reviewDate: '2024-07-21',
    certificateId: 'CERT-MTN-2024-078'
  },
  {
    id: 'VET-004',
    title: 'Dangote Cement Billboard',
    advertiser: 'Dangote Cement',
    agency: 'Insight Communications',
    category: 'building-materials',
    mediaType: 'out-of-home',
    submissionDate: '2024-07-19',
    status: 'rejected',
    priority: 'standard',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    reviewDate: '2024-07-20'
  },
  {
    id: 'VET-005',
    title: 'Indomie Noodles TV Commercial',
    advertiser: 'Dufil Prima Foods',
    agency: 'Rosabel Leo Burnett',
    category: 'foods',
    mediaType: 'broadcast',
    submissionDate: '2024-07-18',
    status: 'approved',
    priority: 'accelerated-16h',
    fee: 150000,
    thumbnail: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
    reviewDate: '2024-07-19',
    certificateId: 'CERT-IND-2024-077'
  },
  {
    id: 'VET-006',
    title: 'Nivea Skincare Print Ad',
    advertiser: 'Nivea Nigeria',
    agency: 'FCB Lagos',
    category: 'cosmetics',
    mediaType: 'print',
    submissionDate: '2024-07-17',
    status: 'approved',
    priority: 'standard',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop',
    reviewDate: '2024-07-18',
    certificateId: 'CERT-NIV-2024-076'
  }
];

export const mockCertificates: Certificate[] = [
  {
    id: 'VET-003',
    certificateNumber: 'CERT-MTN-2024-078',
    title: 'MTN Data Promotion',
    advertiser: 'MTN Nigeria',
    agency: 'SO&U Saatchi & Saatchi',
    category: 'telecommunications',
    mediaType: 'broadcast',
    issueDate: '2024-07-21',
    expiryDate: '2025-07-21',
    status: 'active',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
    reviewer: 'Dr. Adebayo Johnson',
    validityPeriod: '1 Year'
  },
  {
    id: 'VET-005',
    certificateNumber: 'CERT-IND-2024-077',
    title: 'Indomie Noodles TV Commercial',
    advertiser: 'Dufil Prima Foods',
    agency: 'Rosabel Leo Burnett',
    category: 'foods',
    mediaType: 'broadcast',
    issueDate: '2024-07-19',
    expiryDate: '2025-07-19',
    status: 'active',
    fee: 150000,
    thumbnail: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
    reviewer: 'Prof. Sarah Okafor',
    validityPeriod: '1 Year'
  },
  {
    id: 'VET-006',
    certificateNumber: 'CERT-NIV-2024-076',
    title: 'Nivea Skincare Print Ad',
    advertiser: 'Nivea Nigeria',
    agency: 'FCB Lagos',
    category: 'cosmetics',
    mediaType: 'print',
    issueDate: '2024-07-18',
    expiryDate: '2025-07-18',
    status: 'active',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop',
    reviewer: 'Dr. Funmilayo Adebayo',
    validityPeriod: '1 Year'
  },
  {
    id: 'VET-007',
    certificateNumber: 'CERT-GTB-2024-075',
    title: 'GTBank Mobile Banking',
    advertiser: 'Guaranty Trust Bank',
    agency: 'X3M Ideas',
    category: 'financial-services',
    mediaType: 'internet',
    issueDate: '2024-07-15',
    expiryDate: '2024-01-15',
    status: 'expired',
    fee: 280000,
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
    reviewer: 'Dr. Michael Emeka',
    validityPeriod: '6 Months'
  },
  {
    id: 'VET-008',
    certificateNumber: 'CERT-DAN-2024-074',
    title: 'Dangote Cement Billboard',
    advertiser: 'Dangote Cement',
    agency: 'Insight Communications',
    category: 'building-materials',
    mediaType: 'out-of-home',
    issueDate: '2024-06-20',
    expiryDate: '2025-06-20',
    status: 'revoked',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    reviewer: 'Dr. Fatima Hassan',
    validityPeriod: '1 Year'
  },
  {
    id: 'VET-009',
    certificateNumber: 'CERT-COC-2024-073',
    title: 'Coca-Cola Ramadan Campaign',
    advertiser: 'The Coca-Cola Company',
    agency: 'McCann Lagos',
    category: 'drinks',
    mediaType: 'broadcast',
    issueDate: '2024-03-15',
    expiryDate: '2025-03-15',
    status: 'active',
    fee: 25000,
    thumbnail: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop',
    reviewer: 'Prof. Grace Adamu',
    validityPeriod: '1 Year'
  }
];

export const mockViolations: ComplianceViolation[] = [
  {
    id: 'VIO-001',
    advertiser: 'Quick Loans Ltd',
    agency: 'Fast Media',
    adTitle: 'Instant Cash Loans',
    violationType: 'pre-exposure',
    severity: 'high',
    description: 'Advertisement aired without APCON vetting certificate',
    detectionDate: '2024-07-20',
    status: 'investigating',
    penalty: 500000,
    reportedBy: 'APCON Monitoring Unit'
  },
  {
    id: 'VIO-002',
    advertiser: 'Fashion House X',
    agency: 'Creative Solutions',
    adTitle: 'Summer Collection',
    violationType: 'foreign-model',
    severity: 'medium',
    description: 'Use of non-Nigerian models without additional fee payment',
    detectionDate: '2024-07-18',
    status: 'open',
    penalty: 500000,
    reportedBy: 'ASP Review Panel'
  }
];

export const mockVettingFees: VettingFee[] = [
  {
    id: 'FEE-001',
    submissionId: 'VET-001',
    advertiser: 'The Coca-Cola Company',
    agency: 'McCann Lagos',
    adTitle: 'Coca-Cola Summer Campaign',
    feeType: 'regular',
    amount: 25000,
    dueDate: '2024-07-30',
    paidDate: '2024-07-22',
    status: 'paid',
    description: 'Regular vetting fee for television commercial'
  },
  {
    id: 'FEE-002',
    submissionId: 'VET-002',
    advertiser: 'Guaranty Trust Bank',
    agency: 'X3M Ideas',
    adTitle: 'GTBank Digital Banking Ad',
    feeType: 'accelerated-8h',
    amount: 280000,
    dueDate: '2024-07-25',
    status: 'pending',
    description: '8-hour accelerated vetting for urgent campaign'
  }
];

// Extended VettingItem data for the review interface
export const mockVettingItems: VettingItem[] = [
  // PENDING ITEMS
  {
    id: 'VET-001',
    title: 'Coca-Cola Summer Campaign',
    advertiser: 'The Coca-Cola Company',
    agency: 'McCann Lagos',
    category: 'drinks',
    mediaType: 'broadcast',
    submissionDate: '2024-07-22',
    priority: 'standard',
    fee: 25000,
    reviewStatus: 'pending',
    materials: {
      script: 'Full script available',
      storyboard: 'A4 color storyboard',
      videoFile: 'HD commercial video',
      productSamples: 12
    },
    documents: {
      nafdacCertificate: true,
      clientAuthorization: true,
      productRegistration: true,
      apconPractitioner: 'ARPA 1234 - John Adebayo'
    },
    content: {
      thumbnail: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop',
      description: 'Summer-themed television commercial promoting Coca-Cola as the perfect refreshment for hot weather',
      targetAudience: 'Adults 18-45, urban and semi-urban areas',
      claims: ['Refreshing taste', 'Perfect for summer', 'Original formula']
    },
    complianceChecks: {
      legalCompliance: true,
      culturalSensitivity: true,
      truthfulness: true,
      socialResponsibility: true,
      fairCompetition: true
    }
  },
  {
    id: 'VET-002',
    title: 'GTBank Digital Banking Ad',
    advertiser: 'Guaranty Trust Bank',
    agency: 'X3M Ideas',
    category: 'financial-services',
    mediaType: 'internet',
    submissionDate: '2024-07-21',
    priority: 'accelerated-8h',
    fee: 280000,
    reviewStatus: 'under-review',
    materials: {
      printLayout: 'Digital banner layouts',
      productSamples: 0
    },
    documents: {
      nafdacCertificate: false,
      clientAuthorization: true,
      productRegistration: true,
      apconPractitioner: 'ARPA 2567 - Sarah Okafor'
    },
    content: {
      thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
      description: 'Digital banking campaign highlighting convenience and security features',
      targetAudience: 'Tech-savvy professionals 25-55',
      claims: ['Fastest transactions', 'Bank-level security', '24/7 availability']
    },
    complianceChecks: {
      legalCompliance: true,
      culturalSensitivity: true,
      truthfulness: false,
      socialResponsibility: true,
      fairCompetition: false
    }
  },
  {
    id: 'VET-007',
    title: 'First Bank Mobile App',
    advertiser: 'First Bank of Nigeria',
    agency: 'Publicis Lagos',
    category: 'financial-services',
    mediaType: 'internet',
    submissionDate: '2024-07-23',
    priority: 'standard',
    fee: 25000,
    reviewStatus: 'pending',
    materials: {
      printLayout: 'Mobile app screenshots',
      productSamples: 0
    },
    documents: {
      nafdacCertificate: false,
      clientAuthorization: true,
      productRegistration: true,
      apconPractitioner: 'ARPA 3789 - Chidi Okeke'
    },
    content: {
      thumbnail: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop',
      description: 'Mobile banking app promotional campaign showcasing digital convenience',
      targetAudience: 'Smartphone users 20-50, urban areas',
      claims: ['Seamless banking', 'Secure transactions', 'Easy to use']
    },
    complianceChecks: {
      legalCompliance: true,
      culturalSensitivity: true,
      truthfulness: true,
      socialResponsibility: true,
      fairCompetition: true
    }
  },
  // REVIEWED ITEMS - APPROVED
  {
    id: 'VET-003',
    title: 'MTN Data Promotion',
    advertiser: 'MTN Nigeria',
    agency: 'SO&U Saatchi & Saatchi',
    category: 'telecommunications',
    mediaType: 'broadcast',
    submissionDate: '2024-07-20',
    priority: 'standard',
    fee: 25000,
    reviewStatus: 'approved',
    reviewDate: '2024-07-21',
    reviewer: 'Dr. Adebayo Johnson',
    certificateId: 'CERT-MTN-2024-078',
    materials: {
      script: 'Radio advertisement script',
      audioFile: 'MP3 radio commercial',
      productSamples: 0
    },
    documents: {
      nafdacCertificate: false,
      clientAuthorization: true,
      productRegistration: true,
      apconPractitioner: 'ARPA 4567 - Amina Hassan'
    },
    content: {
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
      description: 'Radio promotional campaign for MTN data packages',
      targetAudience: 'Mobile phone users 16-45, nationwide',
      claims: ['Affordable data', 'Nationwide coverage', 'Fast internet']
    },
    complianceChecks: {
      legalCompliance: true,
      culturalSensitivity: true,
      truthfulness: true,
      socialResponsibility: true,
      fairCompetition: true
    }
  },
  {
    id: 'VET-005',
    title: 'Indomie Noodles TV Commercial',
    advertiser: 'Dufil Prima Foods',
    agency: 'Rosabel Leo Burnett',
    category: 'foods',
    mediaType: 'broadcast',
    submissionDate: '2024-07-18',
    priority: 'accelerated-16h',
    fee: 150000,
    reviewStatus: 'approved',
    reviewDate: '2024-07-19',
    reviewer: 'Prof. Sarah Okafor',
    certificateId: 'CERT-IND-2024-077',
    materials: {
      script: 'TV commercial script',
      storyboard: 'Complete storyboard',
      videoFile: '30-second TV commercial',
      productSamples: 24
    },
    documents: {
      nafdacCertificate: true,
      clientAuthorization: true,
      productRegistration: true,
      apconPractitioner: 'ARPA 5678 - Ibrahim Musa'
    },
    content: {
      thumbnail: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
      description: 'Television commercial showcasing Indomie noodles as a family meal',
      targetAudience: 'Families with children 5-17, urban and rural',
      claims: ['Nutritious meal', 'Family favorite', 'Quick preparation']
    },
    complianceChecks: {
      legalCompliance: true,
      culturalSensitivity: true,
      truthfulness: true,
      socialResponsibility: true,
      fairCompetition: true
    }
  },
  {
    id: 'VET-006',
    title: 'Nivea Skincare Print Ad',
    advertiser: 'Nivea Nigeria',
    agency: 'FCB Lagos',
    category: 'cosmetics',
    mediaType: 'print',
    submissionDate: '2024-07-17',
    priority: 'standard',
    fee: 25000,
    reviewStatus: 'approved',
    reviewDate: '2024-07-18',
    reviewer: 'Dr. Funmilayo Adebayo',
    certificateId: 'CERT-NIV-2024-076',
    materials: {
      printLayout: 'Magazine advertisement layout',
      productSamples: 24
    },
    documents: {
      nafdacCertificate: true,
      clientAuthorization: true,
      productRegistration: true,
      apconPractitioner: 'ARPA 3456 - Michael Obi'
    },
    content: {
      thumbnail: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop',
      description: 'Print advertisement showcasing Nivea skincare products for Nigerian market',
      targetAudience: 'Women 18-40, urban areas',
      claims: ['Dermatologist tested', 'Suitable for all skin types', 'Made in Nigeria']
    },
    complianceChecks: {
      legalCompliance: true,
      culturalSensitivity: true,
      truthfulness: true,
      socialResponsibility: true,
      fairCompetition: true
    }
  },
  // REVIEWED ITEMS - REJECTED
  {
    id: 'VET-004',
    title: 'Dangote Cement Billboard',
    advertiser: 'Dangote Cement',
    agency: 'Insight Communications',
    category: 'building-materials',
    mediaType: 'out-of-home',
    submissionDate: '2024-07-19',
    priority: 'standard',
    fee: 25000,
    reviewStatus: 'rejected',
    reviewDate: '2024-07-20',
    reviewer: 'Dr. Fatima Hassan',
    rejectionReason: 'Misleading environmental claims not substantiated with evidence',
    materials: {
      printLayout: 'Billboard design layout',
      productSamples: 12
    },
    documents: {
      nafdacCertificate: false,
      clientAuthorization: true,
      productRegistration: true,
      apconPractitioner: 'ARPA 6789 - Kemi Adeyemi'
    },
    content: {
      thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
      description: 'Billboard campaign for Dangote Cement with environmental claims',
      targetAudience: 'Construction industry professionals, contractors',
      claims: ['100% eco-friendly', 'Carbon neutral production', 'Strongest cement']
    },
    complianceChecks: {
      legalCompliance: true,
      culturalSensitivity: true,
      truthfulness: false,
      socialResponsibility: false,
      fairCompetition: true
    }
  },
  {
    id: 'VET-008',
    title: 'QuickLoan Fast Cash',
    advertiser: 'QuickLoan Nigeria',
    agency: 'Digital Media Plus',
    category: 'financial-services',
    mediaType: 'internet',
    submissionDate: '2024-07-16',
    priority: 'standard',
    fee: 25000,
    reviewStatus: 'rejected',
    reviewDate: '2024-07-17',
    reviewer: 'Dr. Michael Emeka',
    rejectionReason: 'Predatory lending practices promotion and misleading interest rate claims',
    materials: {
      printLayout: 'Web banner designs',
      productSamples: 0
    },
    documents: {
      nafdacCertificate: false,
      clientAuthorization: true,
      productRegistration: false,
      apconPractitioner: 'ARPA 7890 - Tunde Bakare'
    },
    content: {
      thumbnail: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=300&fit=crop',
      description: 'Digital lending platform promotional campaign',
      targetAudience: 'Working adults 25-45, urgent cash needs',
      claims: ['Get cash in 5 minutes', '0% interest first month', 'No collateral needed']
    },
    complianceChecks: {
      legalCompliance: false,
      culturalSensitivity: true,
      truthfulness: false,
      socialResponsibility: false,
      fairCompetition: false
    }
  }
];

export const regulatoryAgencies: RegulatoryAgency[] = [
  {
    name: 'National Broadcasting Commission',
    acronym: 'NBC',
    focus: 'Broadcast Media Regulation',
    collaborationLevel: 95,
    recentUpdates: 3,
    contactPerson: 'Dr. Balarabe Ilelah'
  },
  {
    name: 'National Agency for Food and Drug Administration',
    acronym: 'NAFDAC',
    focus: 'Food, Drug & Healthcare Ads',
    collaborationLevel: 88,
    recentUpdates: 7,
    contactPerson: 'Prof. Mojisola Adeyeye'
  }
];

export const feeStructure: FeeStructure[] = [
  {
    type: 'Regular Vetting',
    description: 'Standard advertisement vetting',
    amount: 25000,
    conditions: 'All mandatory category advertisements'
  },
  {
    type: '8 Hours Accelerated',
    description: 'Expedited 8-hour review',
    amount: 280000,
    conditions: 'Rush processing with 8-hour turnaround'
  },
  {
    type: 'Foreign Model Usage',
    description: 'Non-Nigerian model penalty',
    amount: 500000,
    conditions: 'Per concept/version using foreign models'
  }
];