import { RegulatoryBody, VettingFee, DocumentRequirement } from '../types/vettingApplication';

export const africaRegulatoryBodies: RegulatoryBody[] = [
  {
    id: 'apcon-ng',
    name: 'Advertising Practitioners Council of Nigeria',
    acronym: 'APCON',
    country: 'Nigeria',
    logo: '🇳🇬',
    description: 'The statutory regulatory body for advertising practice in Nigeria',
    specializations: ['OOH Advertising', 'Broadcast Media', 'Print Media', 'Digital Advertising'],
    processingTime: '5-10 business days',
    website: 'www.apcon.gov.ng',
    contactEmail: 'vetting@apcon.gov.ng',
    isActive: true
  },
  {
    id: 'agg-gh',
    name: 'Association of Ghana Advertisers',
    acronym: 'AGG',
    country: 'Ghana',
    logo: '🇬🇭',
    description: 'Premier advertising industry association in Ghana',
    specializations: ['Outdoor Advertising', 'Digital Displays', 'Radio/TV Commercials'],
    processingTime: '7-14 business days',
    website: 'www.agg.org.gh',
    contactEmail: 'compliance@agg.org.gh',
    isActive: true
  },
  {
    id: 'arb-za',
    name: 'Advertising Regulatory Board',
    acronym: 'ARB',
    country: 'South Africa',
    logo: '🇿🇦',
    description: 'Self-regulatory organization for the advertising industry in South Africa',
    specializations: ['Outdoor Media', 'Broadcast Advertising', 'Print Advertising', 'Online Advertising'],
    processingTime: '10-15 business days',
    website: 'www.arb.org.za',
    contactEmail: 'vetting@arb.org.za',
    isActive: true
  },
  {
    id: 'asbk-ke',
    name: 'Advertising Standards Board of Kenya',
    acronym: 'ASBK',
    country: 'Kenya',
    logo: '🇰🇪',
    description: 'Self-regulatory body for advertising standards in Kenya',
    specializations: ['Billboard Advertising', 'Transit Media', 'Digital Outdoor'],
    processingTime: '7-12 business days',
    website: 'www.asbk.co.ke',
    contactEmail: 'standards@asbk.co.ke',
    isActive: true
  },
  {
    id: 'asssa-ss',
    name: 'Advertising Standards Authority of South Sudan',
    acronym: 'ASSSA',
    country: 'South Sudan',
    logo: '🇸🇸',
    description: 'Regulatory authority for advertising standards in South Sudan',
    specializations: ['Outdoor Advertising', 'Print Media'],
    processingTime: '14-21 business days',
    website: 'www.asssa.gov.ss',
    contactEmail: 'vetting@asssa.gov.ss',
    isActive: true
  },
  {
    id: 'arb-bw',
    name: 'Advertising Regulatory Board of Botswana',
    acronym: 'ARB-BW',
    country: 'Botswana',
    logo: '🇧🇼',
    description: 'Advertising regulatory body for Botswana',
    specializations: ['OOH Media', 'Digital Advertising'],
    processingTime: '10-15 business days',
    website: 'www.arb.gov.bw',
    contactEmail: 'compliance@arb.gov.bw',
    isActive: true
  }
];

export const vettingFees: VettingFee[] = [
  // APCON Nigeria
  {
    id: 'apcon-standard',
    regulatoryBodyId: 'apcon-ng',
    category: 'Standard Vetting',
    description: 'Regular advertisement vetting (5-10 business days)',
    baseAmount: 25000,
    currency: 'NGN',
    expeditedAmount: 75000
  },
  {
    id: 'apcon-billboard',
    regulatoryBodyId: 'apcon-ng',
    category: 'Billboard Specific',
    description: 'Outdoor billboard advertisement vetting',
    baseAmount: 35000,
    currency: 'NGN',
    expeditedAmount: 105000,
    additionalFees: [
      { name: 'Location Premium (High Traffic)', amount: 15000, description: 'Additional fee for high-traffic locations' },
      { name: 'Foreign Model Usage', amount: 500000, description: 'Fee for using non-Nigerian models' }
    ]
  },
  {
    id: 'apcon-digital',
    regulatoryBodyId: 'apcon-ng',
    category: 'Digital Display',
    description: 'Digital outdoor display advertisement vetting',
    baseAmount: 45000,
    currency: 'NGN',
    expeditedAmount: 135000
  },

  // AGG Ghana
  {
    id: 'agg-standard',
    regulatoryBodyId: 'agg-gh',
    category: 'Standard Review',
    description: 'Standard advertisement review (7-14 business days)',
    baseAmount: 500,
    currency: 'GHS',
    expeditedAmount: 1500
  },
  {
    id: 'agg-outdoor',
    regulatoryBodyId: 'agg-gh',
    category: 'Outdoor Media',
    description: 'Outdoor advertising compliance review',
    baseAmount: 750,
    currency: 'GHS',
    expeditedAmount: 2250,
    additionalFees: [
      { name: 'Multiple Location Fee', amount: 200, description: 'Per additional location beyond the first' }
    ]
  },

  // ARB South Africa
  {
    id: 'arb-standard',
    regulatoryBodyId: 'arb-za',
    category: 'Standard Clearance',
    description: 'Standard advertising clearance (10-15 business days)',
    baseAmount: 1200,
    currency: 'ZAR',
    expeditedAmount: 3600
  },
  {
    id: 'arb-outdoor',
    regulatoryBodyId: 'arb-za',
    category: 'Outdoor Advertising',
    description: 'Outdoor media compliance clearance',
    baseAmount: 1800,
    currency: 'ZAR',
    expeditedAmount: 5400,
    additionalFees: [
      { name: 'Provincial Compliance', amount: 400, description: 'Additional provincial regulatory compliance' }
    ]
  },

  // ASBK Kenya
  {
    id: 'asbk-standard',
    regulatoryBodyId: 'asbk-ke',
    category: 'Standard Approval',
    description: 'Standard advertisement approval (7-12 business days)',
    baseAmount: 8500,
    currency: 'KES',
    expeditedAmount: 25500
  },
  {
    id: 'asbk-billboard',
    regulatoryBodyId: 'asbk-ke',
    category: 'Billboard Approval',
    description: 'Billboard advertisement approval',
    baseAmount: 12000,
    currency: 'KES',
    expeditedAmount: 36000
  }
];

export const documentRequirements: DocumentRequirement[] = [
  // APCON Nigeria Requirements
  {
    id: 'apcon-creative-artwork',
    regulatoryBodyId: 'apcon-ng',
    name: 'Creative Artwork',
    description: 'High-resolution creative artwork files (minimum 300 DPI)',
    isRequired: true,
    acceptedFormats: ['PDF', 'AI', 'PSD', 'EPS', 'JPEG', 'PNG'],
    maxSize: 50,
    category: 'creative'
  },
  {
    id: 'apcon-nafdac-cert',
    regulatoryBodyId: 'apcon-ng',
    name: 'NAFDAC Certificate',
    description: 'NAFDAC approval certificate (for food, drug, and cosmetic products)',
    isRequired: false,
    acceptedFormats: ['PDF', 'JPEG', 'PNG'],
    maxSize: 10,
    category: 'legal'
  },
  {
    id: 'apcon-client-auth',
    regulatoryBodyId: 'apcon-ng',
    name: 'Client Authorization Letter',
    description: 'Letter of authorization from the advertiser',
    isRequired: true,
    acceptedFormats: ['PDF', 'DOC', 'DOCX'],
    maxSize: 5,
    category: 'legal'
  },
  {
    id: 'apcon-practitioner-cert',
    regulatoryBodyId: 'apcon-ng',
    name: 'APCON Practitioner Certificate',
    description: 'Valid APCON practitioner certificate of the agency',
    isRequired: true,
    acceptedFormats: ['PDF', 'JPEG', 'PNG'],
    maxSize: 5,
    category: 'compliance'
  },
  {
    id: 'apcon-product-samples',
    regulatoryBodyId: 'apcon-ng',
    name: 'Product Samples',
    description: 'Physical or digital product samples (if applicable)',
    isRequired: false,
    acceptedFormats: ['PDF', 'JPEG', 'PNG', 'ZIP'],
    maxSize: 20,
    category: 'creative'
  },

  // AGG Ghana Requirements
  {
    id: 'agg-creative-files',
    regulatoryBodyId: 'agg-gh',
    name: 'Creative Files',
    description: 'Complete creative files and artwork',
    isRequired: true,
    acceptedFormats: ['PDF', 'AI', 'JPEG', 'PNG'],
    maxSize: 30,
    category: 'creative'
  },
  {
    id: 'agg-compliance-doc',
    regulatoryBodyId: 'agg-gh',
    name: 'Compliance Documentation',
    description: 'Proof of compliance with local advertising standards',
    isRequired: true,
    acceptedFormats: ['PDF', 'DOC'],
    maxSize: 10,
    category: 'compliance'
  },
  {
    id: 'agg-business-reg',
    regulatoryBodyId: 'agg-gh',
    name: 'Business Registration',
    description: 'Valid business registration certificate',
    isRequired: true,
    acceptedFormats: ['PDF', 'JPEG', 'PNG'],
    maxSize: 5,
    category: 'business'
  },

  // ARB South Africa Requirements
  {
    id: 'arb-artwork',
    regulatoryBodyId: 'arb-za',
    name: 'Advertisement Artwork',
    description: 'Final advertisement artwork for clearance',
    isRequired: true,
    acceptedFormats: ['PDF', 'AI', 'EPS', 'JPEG'],
    maxSize: 40,
    category: 'creative'
  },
  {
    id: 'arb-claims-substantiation',
    regulatoryBodyId: 'arb-za',
    name: 'Claims Substantiation',
    description: 'Documentation supporting any claims made in the advertisement',
    isRequired: false,
    acceptedFormats: ['PDF', 'DOC', 'DOCX'],
    maxSize: 15,
    category: 'legal'
  },
  {
    id: 'arb-agency-accreditation',
    regulatoryBodyId: 'arb-za',
    name: 'Agency Accreditation',
    description: 'Proof of agency accreditation or membership',
    isRequired: true,
    acceptedFormats: ['PDF', 'JPEG', 'PNG'],
    maxSize: 5,
    category: 'compliance'
  },

  // ASBK Kenya Requirements
  {
    id: 'asbk-creative-materials',
    regulatoryBodyId: 'asbk-ke',
    name: 'Creative Materials',
    description: 'All creative materials and supporting assets',
    isRequired: true,
    acceptedFormats: ['PDF', 'AI', 'JPEG', 'PNG'],
    maxSize: 35,
    category: 'creative'
  },
  {
    id: 'asbk-legal-clearance',
    regulatoryBodyId: 'asbk-ke',
    name: 'Legal Clearance',
    description: 'Legal clearance and copyright documentation',
    isRequired: true,
    acceptedFormats: ['PDF', 'DOC'],
    maxSize: 10,
    category: 'legal'
  }
];