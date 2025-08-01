import { Order, Campaign } from '../types';
import oscarBillboard from 'figma:asset/88999bc7a2fa4f572753664538751647c2e297ae.png';
import highwayDigitalBillboard from 'figma:asset/3c8ee456433e71b3c765e2065b0c0864f667f487.png';
import nordstromBillboard from 'figma:asset/aea1bbba85eb184a6a20aea950b5507a203abeeb.png';

export const createSampleOrders = (): Order[] => [
  {
    id: '1',
    campaignName: 'Tesla Campaign',
    mediaSpace: 'Times Square Oscar Billboard',
    amount: 850000,
    status: 'confirmed',
    createdAt: new Date(),
    clientName: 'Tesla Motors'
  },
  {
    id: '2',
    campaignName: 'Nike Campaign',
    mediaSpace: 'Highway Digital LED Display',
    amount: 650000,
    status: 'pending',
    createdAt: new Date(),
    clientName: 'Nike Inc'
  },
  {
    id: '3',
    campaignName: 'Apple iPhone 15',
    mediaSpace: 'Manhattan Transit Billboard',
    amount: 1200000,
    status: 'confirmed',
    createdAt: new Date(),
    clientName: 'Apple Inc'
  },
  {
    id: '4',
    campaignName: 'Coca-Cola Summer',
    mediaSpace: 'Beach Boulevard Digital',
    amount: 450000,
    status: 'pending',
    createdAt: new Date(),
    clientName: 'The Coca-Cola Company'
  }
];

export const createSampleCampaigns = (): Campaign[] => [
  // INSTALLED STATUS
  {
    id: '1',
    name: 'Tesla Model S Launch',
    status: 'installed',
    budget: 850000,
    spent: 425000,
    impressions: 1200000,
    image: oscarBillboard,
    description: 'Tesla Model S luxury electric vehicle launch campaign featuring cutting-edge design and performance.',
    createdAt: new Date('2024-01-15'),
    flightDate: '15 Dec 24',
    expiringDate: '15 Mar 25',
    board: 'Times Square Oscar Billboard',
    type: 'static',
    printingDetails: {
      vendor: 'Premium Print Solutions',
      cost: 55000,
      completedDate: '2024-12-10T14:00:00Z',
      documents: ['print-specs.pdf', 'quality-check.pdf'],
      photos: []
    },
    installationDetails: {
      vendor: 'NYC Installation Services',
      cost: 45000,
      completedDate: '2024-12-14T16:00:00Z',
      documents: ['installation-plan.pdf', 'completion-report.pdf'],
      photos: [oscarBillboard]
    }
  },

  // PRINTING STATUS
  {
    id: '2',
    name: 'Nike Air Max Revolution',
    status: 'printing',
    budget: 650000,
    spent: 325000,
    impressions: 180000,
    image: highwayDigitalBillboard,
    description: 'Nike Air Max revolutionary sneaker campaign targeting urban millennials and Gen Z.',
    createdAt: new Date('2024-02-01'),
    flightDate: '01 Feb 25',
    expiringDate: '01 May 25',
    board: 'Highway Digital LED Display',
    type: 'digital',
    printingDetails: {
      vendor: 'Digital Media Solutions',
      cost: 45000,
      completedDate: new Date().toISOString(),
      documents: ['print-specs.pdf'],
      photos: []
    }
  },

  // COMPLETED STATUS
  {
    id: '3',
    name: 'Nordstrom Rack Grand Opening',
    status: 'completed',
    budget: 420000,
    spent: 380000,
    impressions: 850000,
    image: nordstromBillboard,
    description: 'Nordstrom Rack grand opening celebration campaign for Colorado Springs location.',
    createdAt: new Date('2024-01-10'),
    flightDate: '10 Jan 24',
    expiringDate: '10 Apr 24',
    board: 'Nordstrom Rack Mall Billboard',
    type: 'static',
    printingDetails: {
      vendor: 'Mall Print Solutions',
      cost: 35000,
      completedDate: '2024-01-05T10:00:00Z',
      documents: ['print-specs.pdf', 'quality-report.pdf'],
      photos: []
    },
    installationDetails: {
      vendor: 'Colorado Installation Services',
      cost: 25000,
      completedDate: '2024-01-09T12:00:00Z',
      documents: ['installation-plan.pdf', 'completion-certificate.pdf'],
      photos: [nordstromBillboard, highwayDigitalBillboard]
    },
    proofSubmitted: true,
    proofSubmittedAt: new Date('2024-04-12')
  },

  // ACTIVE STATUS
  {
    id: '4',
    name: 'Apple iPhone 15 Pro',
    status: 'active',
    budget: 1200000,
    spent: 800000,
    impressions: 2500000,
    image: oscarBillboard,
    description: 'Apple iPhone 15 Pro flagship device campaign showcasing professional photography capabilities.',
    createdAt: new Date('2024-03-01'),
    flightDate: '01 Mar 24',
    expiringDate: '01 Jun 24',
    board: 'Manhattan Transit Billboard',
    type: 'static',
    printingDetails: {
      vendor: 'Apple Certified Printing',
      cost: 85000,
      completedDate: '2024-02-25T09:00:00Z',
      documents: ['apple-brand-guidelines.pdf', 'print-specs.pdf'],
      photos: []
    },
    installationDetails: {
      vendor: 'Metro Installation Group',
      cost: 65000,
      completedDate: '2024-02-28T11:00:00Z',
      documents: ['installation-report.pdf', 'metro-approval.pdf'],
      photos: [oscarBillboard]
    }
  },

  // VETTING STATUS
  {
    id: '5',
    name: 'Coca-Cola Summer Refresh',
    status: 'vetting',
    budget: 750000,
    spent: 0,
    impressions: 0,
    image: highwayDigitalBillboard,
    description: 'Coca-Cola summer campaign featuring refreshing moments and happiness.',
    createdAt: new Date('2024-11-20'),
    flightDate: '01 Jun 25',
    expiringDate: '31 Aug 25',
    board: 'Beach Boulevard Digital Display',
    type: 'digital'
  },

  // INSTALLING STATUS
  {
    id: '6',
    name: 'Amazon Prime Day',
    status: 'installing',
    budget: 980000,
    spent: 650000,
    impressions: 0,
    image: nordstromBillboard,
    description: 'Amazon Prime Day exclusive deals campaign targeting prime members.',
    createdAt: new Date('2024-06-01'),
    flightDate: '15 Jul 24',
    expiringDate: '15 Jul 24',
    board: 'Shopping Center Digital Wall',
    type: 'digital',
    printingDetails: {
      vendor: 'Amazon Media Services',
      cost: 75000,
      completedDate: '2024-07-10T08:00:00Z',
      documents: ['prime-day-specs.pdf', 'amazon-guidelines.pdf'],
      photos: []
    },
    installationDetails: {
      vendor: 'Digital Installation Experts',
      cost: 55000,
      completedDate: null,
      documents: ['installation-schedule.pdf'],
      photos: []
    }
  },

  // PRINTED STATUS
  {
    id: '7',
    name: 'Netflix Original Series',
    status: 'printed',
    budget: 550000,
    spent: 350000,
    impressions: 0,
    image: oscarBillboard,
    description: 'Netflix original series promotion campaign featuring exclusive content.',
    createdAt: new Date('2024-08-15'),
    flightDate: '01 Sep 24',
    expiringDate: '01 Dec 24',
    board: 'Entertainment District Billboard',
    type: 'static',
    printingDetails: {
      vendor: 'Entertainment Print Co',
      cost: 48000,
      completedDate: '2024-08-28T15:00:00Z',
      documents: ['netflix-brand-guide.pdf', 'print-approval.pdf'],
      photos: []
    }
  },

  // CANCELLED STATUS
  {
    id: '8',
    name: 'Samsung Galaxy S24',
    status: 'cancelled',
    budget: 680000,
    spent: 120000,
    impressions: 0,
    image: highwayDigitalBillboard,
    description: 'Samsung Galaxy S24 launch campaign - cancelled due to budget reallocation.',
    createdAt: new Date('2024-01-20'),
    flightDate: '01 Mar 24',
    expiringDate: '01 Jun 24',
    board: 'Tech Hub Digital Display',
    type: 'digital'
  },

  // ACTIVE STATUS - More campaigns
  {
    id: '9',
    name: 'McDonald\'s McRib Return',
    status: 'active',
    budget: 420000,
    spent: 280000,
    impressions: 1850000,
    image: nordstromBillboard,
    description: 'McDonald\'s limited-time McRib sandwich return campaign.',
    createdAt: new Date('2024-10-01'),
    flightDate: '01 Nov 24',
    expiringDate: '31 Dec 24',
    board: 'Food Court Digital Screen',
    type: 'digital',
    printingDetails: {
      vendor: 'Food Marketing Media',
      cost: 32000,
      completedDate: '2024-10-28T12:00:00Z',
      documents: ['mcdonalds-guidelines.pdf'],
      photos: []
    },
    installationDetails: {
      vendor: 'Mall Media Installation',
      cost: 28000,
      completedDate: '2024-10-31T10:00:00Z',
      documents: ['installation-complete.pdf'],
      photos: [nordstromBillboard]
    }
  },

  // VETTING STATUS - More campaigns
  {
    id: '10',
    name: 'Starbucks Holiday Collection',
    status: 'vetting',
    budget: 890000,
    spent: 0,
    impressions: 0,
    image: oscarBillboard,
    description: 'Starbucks holiday drinks and merchandise collection campaign.',
    createdAt: new Date('2024-11-25'),
    flightDate: '01 Dec 24',
    expiringDate: '31 Jan 25',
    board: 'Downtown Shopping District',
    type: 'static'
  },

  // PRINTING STATUS - More campaigns
  {
    id: '11',
    name: 'BMW Electric Series',
    status: 'printing',
    budget: 1100000,
    spent: 450000,
    impressions: 0,
    image: highwayDigitalBillboard,
    description: 'BMW electric vehicle series campaign promoting sustainable luxury.',
    createdAt: new Date('2024-09-10'),
    flightDate: '15 Jan 25',
    expiringDate: '15 Apr 25',
    board: 'Highway Premium Display',
    type: 'digital',
    printingDetails: {
      vendor: 'Luxury Auto Media',
      cost: 78000,
      completedDate: new Date().toISOString(),
      documents: ['bmw-brand-standards.pdf', 'electric-campaign-specs.pdf'],
      photos: []
    }
  },

  // COMPLETED STATUS - More campaigns
  {
    id: '12',
    name: 'Target Back-to-School',
    status: 'completed',
    budget: 320000,
    spent: 315000,
    impressions: 950000,
    image: nordstromBillboard,
    description: 'Target back-to-school essentials campaign targeting families.',
    createdAt: new Date('2024-07-01'),
    flightDate: '15 Jul 24',
    expiringDate: '15 Sep 24',
    board: 'Suburban Mall Billboard',
    type: 'static',
    printingDetails: {
      vendor: 'Family Marketing Print',
      cost: 28000,
      completedDate: '2024-07-10T14:00:00Z',
      documents: ['target-guidelines.pdf', 'back-to-school-specs.pdf'],
      photos: []
    },
    installationDetails: {
      vendor: 'Suburban Installation Co',
      cost: 22000,
      completedDate: '2024-07-14T09:00:00Z',
      documents: ['installation-report.pdf'],
      photos: [nordstromBillboard]
    },
    proofSubmitted: true,
    proofSubmittedAt: new Date('2024-09-16')
  },

  // INSTALLED STATUS - More campaigns
  {
    id: '13',
    name: 'Disney+ New Releases',
    status: 'installed',
    budget: 760000,
    spent: 520000,
    impressions: 1650000,
    image: oscarBillboard,
    description: 'Disney+ streaming service campaign featuring new original content.',
    createdAt: new Date('2024-05-15'),
    flightDate: '01 Jun 24',
    expiringDate: '31 Aug 24',
    board: 'Family Entertainment Center',
    type: 'static',
    printingDetails: {
      vendor: 'Disney Approved Media',
      cost: 58000,
      completedDate: '2024-05-28T11:00:00Z',
      documents: ['disney-brand-guide.pdf', 'streaming-campaign-specs.pdf'],
      photos: []
    },
    installationDetails: {
      vendor: 'Entertainment Installation Services',
      cost: 42000,
      completedDate: '2024-05-31T13:00:00Z',
      documents: ['disney-installation-report.pdf'],
      photos: [oscarBillboard]
    }
  },

  // ACTIVE STATUS - More campaigns
  {
    id: '14',
    name: 'Uber Eats Holiday Menu',
    status: 'active',
    budget: 480000,
    spent: 320000,
    impressions: 1200000,
    image: highwayDigitalBillboard,
    description: 'Uber Eats holiday menu campaign featuring seasonal restaurant offerings.',
    createdAt: new Date('2024-11-01'),
    flightDate: '15 Nov 24',
    expiringDate: '15 Jan 25',
    board: 'City Center Digital Board',
    type: 'digital',
    printingDetails: {
      vendor: 'Food Delivery Media',
      cost: 35000,
      completedDate: '2024-11-12T16:00:00Z',
      documents: ['uber-eats-guidelines.pdf'],
      photos: []
    },
    installationDetails: {
      vendor: 'Urban Digital Solutions',
      cost: 30000,
      completedDate: '2024-11-14T10:00:00Z',
      documents: ['city-center-installation.pdf'],
      photos: [highwayDigitalBillboard]
    }
  },

  // VETTING STATUS - More campaigns
  {
    id: '15',
    name: 'Microsoft Surface Pro',
    status: 'vetting',
    budget: 920000,
    spent: 0,
    impressions: 0,
    image: nordstromBillboard,
    description: 'Microsoft Surface Pro productivity campaign targeting professionals.',
    createdAt: new Date('2024-12-01'),
    flightDate: '15 Jan 25',
    expiringDate: '15 Apr 25',
    board: 'Business District Premium',
    type: 'static'
  },

  // PRINTING STATUS - More campaigns
  {
    id: '16',
    name: 'Adidas Football Season',
    status: 'printing',
    budget: 640000,
    spent: 380000,
    impressions: 0,
    image: oscarBillboard,
    description: 'Adidas football season campaign featuring professional athletes.',
    createdAt: new Date('2024-08-20'),
    flightDate: '01 Feb 25',
    expiringDate: '01 May 25',
    board: 'Sports Arena Billboard',
    type: 'static',
    printingDetails: {
      vendor: 'Sports Marketing Print',
      cost: 52000,
      completedDate: new Date().toISOString(),
      documents: ['adidas-brand-book.pdf', 'football-campaign-specs.pdf'],
      photos: []
    }
  },

  // INSTALLING STATUS - More campaigns
  {
    id: '17',
    name: 'Spotify Year in Music',
    status: 'installing',
    budget: 580000,
    spent: 420000,
    impressions: 0,
    image: highwayDigitalBillboard,
    description: 'Spotify Year in Music campaign celebrating user listening habits.',
    createdAt: new Date('2024-11-15'),
    flightDate: '01 Dec 24',
    expiringDate: '31 Dec 24',
    board: 'Music District Digital Wall',
    type: 'digital',
    printingDetails: {
      vendor: 'Music Media Solutions',
      cost: 38000,
      completedDate: '2024-11-28T14:00:00Z',
      documents: ['spotify-guidelines.pdf', 'year-in-music-specs.pdf'],
      photos: []
    },
    installationDetails: {
      vendor: 'Digital Music Displays',
      cost: 32000,
      completedDate: null,
      documents: ['installation-timeline.pdf'],
      photos: []
    }
  },

  // PRINTED STATUS - More campaigns
  {
    id: '18',
    name: 'PlayStation 5 Pro',
    status: 'printed',
    budget: 820000,
    spent: 550000,
    impressions: 0,
    image: nordstromBillboard,
    description: 'PlayStation 5 Pro gaming console launch campaign.',
    createdAt: new Date('2024-10-10'),
    flightDate: '15 Dec 24',
    expiringDate: '15 Mar 25',
    board: 'Gaming Center Mega Display',
    type: 'static',
    printingDetails: {
      vendor: 'Gaming Media Print',
      cost: 65000,
      completedDate: '2024-12-08T12:00:00Z',
      documents: ['playstation-brand-guide.pdf', 'ps5-pro-specs.pdf'],
      photos: []
    }
  }
];

export const createDefaultProject = () => ({
  id: '1',
  name: 'Flashboard Campaign',
  icon: '🚀',
  description: 'Campaign Project',
  createdAt: new Date(),
  members: [
    {
      id: 'current-user',
      name: 'Current User',
      email: 'user@example.com',
      role: 'owner',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
    }
  ]
});