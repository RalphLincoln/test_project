import { useState, useContext, createContext, ReactNode, useEffect } from 'react';

export interface MediaSpace {
  id: string;
  title: string;
  description: string;
  type: string;
  location: {
    address: string;
    city: string;
    state: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  price: {
    daily: number;
    weekly: number;
    monthly: number;
  };
  dimensions: {
    width: number;
    height: number;
    unit: string;
  };
  availability: {
    startDate: string;
    endDate: string;
  };
  features: string[];
  images: string[];
  owner: {
    id: string;
    name: string;
    company: string;
    email: string;
    phone: string;
  };
  specifications: {
    illumination: string;
    material: string;
    visibility: string;
    traffic: string;
  };
  analytics: {
    impressions: number;
    reach: number;
    frequency: number;
  };
  status: 'available' | 'reserved' | 'booked' | 'maintenance';
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  mediaSpaceId: string;
  mediaSpace: MediaSpace;
  buyer: {
    id: string;
    name: string;
    company: string;
    email: string;
  };
  campaign: {
    name: string;
    startDate: string;
    endDate: string;
    budget: number;
  };
  pricing: {
    duration: number;
    rate: 'daily' | 'weekly' | 'monthly';
    subtotal: number;
    tax: number;
    total: number;
    basePrice?: number;
    reservationFee?: number;
    processingFee?: number;
    vat?: number;
  };
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled' | 'reserved';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod?: 'card' | 'bank' | 'ussd' | 'crypto';
  reservationExpiry?: string;
  type?: 'order' | 'reservation';
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface PaidOrder {
  orderId: string;
  items: Array<{
    id: string;
    space: MediaSpace;
    quantity: number;
    duration: number;
    startDate: string;
    endDate: string;
    totalPrice: number;
  }>;
  total: number;
  paymentMethod: string;
  paymentFrequency: 'onetime' | 'recurring';
  billingCycle?: string;
  recurringDetails?: {
    amountPerPayment: number;
    numberOfPayments: number;
    startDate: string;
    cycleName: string;
    totalAmount: number;
  };
  generateInvoice: boolean;
  userId: string;
  userEmail: string;
  status: 'paid' | 'processing' | 'failed';
  createdAt: string;
  paymentDate: string;
  invoiceUrl?: string;
  nextPaymentDate?: string;
  remainingPayments?: number;
  // Added for better tracking
  buyer: {
    id: string;
    name: string;
    company: string;
    email: string;
  };
  // Helper property to track involved media owners
  mediaOwners: Array<{
    id: string;
    name: string;
    company: string;
    email: string;
    itemIds: string[];
  }>;
}

export interface Campaign {
  id: string;
  name: string;
  description: string;
  orderId: string;
  mediaSpaceId: string;
  mediaSpace: MediaSpace;
  buyer: {
    id: string;
    name: string;
    company: string;
    email: string;
  };
  creative: {
    id: string;
    name: string;
    type: 'image' | 'video' | 'animation';
    url: string;
    specifications: {
      width: number;
      height: number;
      format: string;
      size: number;
    };
    vettingStatus: 'approved' | 'pending' | 'rejected';
    vettingDetails?: {
      approvedBy: string;
      approvedDate: string;
      certificate: string;
      expiryDate: string;
    };
  };
  schedule: {
    startDate: string;
    endDate: string;
    flightHours?: string;
    rotationSettings?: {
      duration: number;
      sequence: number;
    };
  };
  production: {
    printingRequired: boolean;
    installationRequired: boolean;
    printingStatus: 'not-started' | 'in-progress' | 'completed';
    installationStatus: 'not-started' | 'in-progress' | 'completed';
    printingOperator?: string;
    printingSupervisor?: string;
    installationOperator?: string;
    installationSupervisor?: string;
    startedAt?: string;
    completedAt?: string;
    notes?: string;
  };
  status: 'created' | 'approved' | 'printing' | 'printed' | 'installing' | 'installed' | 'active' | 'completed' | 'paused' | 'cancelled';
  budget: number;
  spent: number;
  performance: {
    impressions: number;
    reach: number;
    frequency: number;
    ctr?: number;
    engagement?: number;
  };
  tags: string[];
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}

interface SharedDataContextType {
  mediaSpaces: MediaSpace[];
  orders: Order[];
  campaigns: Campaign[];
  paidOrders: PaidOrder[];
  addMediaSpace: (mediaSpace: Omit<MediaSpace, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateMediaSpace: (id: string, updates: Partial<MediaSpace>) => void;
  deleteMediaSpace: (id: string) => void;
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => string;
  createReservation: (reservationData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateOrder: (id: string, updates: Partial<Order>) => void;
  cancelOrder: (id: string) => void;
  finalizeReservation: (reservationId: string, orderData: Partial<Order>) => string;
  addPaidOrder: (paidOrder: PaidOrder) => void;
  updatePaidOrder: (orderId: string, updates: Partial<PaidOrder>) => void;
  createCampaign: (campaignData: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateCampaign: (id: string, updates: Partial<Campaign>) => void;
  deleteCampaign: (id: string) => void;
  updateCampaignProduction: (id: string, productionUpdates: Partial<Campaign['production']>) => void;
  getMediaSpacesByOwner: (ownerId: string) => MediaSpace[];
  getOrdersByBuyer: (buyerId: string) => Order[];
  getOrdersByMediaOwner: (ownerId: string) => Order[];
  getReservationsByBuyer: (buyerId: string) => Order[];
  getReservationsByMediaOwner: (ownerId: string) => Order[];
  getPaidOrdersByBuyer: (buyerId: string) => PaidOrder[];
  getPaidOrdersByMediaOwner: (ownerId: string) => PaidOrder[];
  getCampaignsByBuyer: (buyerId: string) => Campaign[];
  getCampaignsByMediaOwner: (ownerId: string) => Campaign[];
  getActiveCampaignsByMediaSpace: (mediaSpaceId: string) => Campaign[];
  getAvailableMediaSpaces: () => MediaSpace[];
  isMediaSpacePurchased: (mediaSpaceId: string) => boolean;
  addAvailabilityNotification: (mediaSpaceId: string, userId: string, userEmail: string) => any;
  checkExpiredReservations: () => void;
}

const SharedDataContext = createContext<SharedDataContextType | undefined>(undefined);

export function useSharedData() {
  const context = useContext(SharedDataContext);
  if (!context) {
    throw new Error('useSharedData must be used within a SharedDataProvider');
  }
  return context;
}

interface SharedDataProviderProps {
  children: ReactNode;
}

export function SharedDataProvider({ children }: SharedDataProviderProps) {
  // Initialize with some sample media spaces - ALL SET TO AVAILABLE INITIALLY
  const [mediaSpaces, setMediaSpaces] = useState<MediaSpace[]>([
    {
      id: 'MS-001',
      title: 'Premium Billboard - Victoria Island',
      description: 'High-traffic digital billboard in the heart of Lagos business district',
      type: 'Digital Billboard',
      location: {
        address: 'Tiamiyu Savage Street, Victoria Island',
        city: 'Lagos',
        state: 'Lagos',
        coordinates: { lat: 6.4281, lng: 3.4219 }
      },
      price: {
        daily: 50000,
        weekly: 300000,
        monthly: 1200000
      },
      dimensions: {
        width: 12,
        height: 6,
        unit: 'meters'
      },
      availability: {
        startDate: '2024-08-01',
        endDate: '2024-12-31'
      },
      features: ['LED Display', 'Weather Resistant', 'Remote Control', '24/7 Operation'],
      images: [
        'https://images.unsplash.com/photo-1573152958734-1922c188fba3?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop'
      ],
      owner: {
        id: 'OWNER-001',
        name: 'Adebayo Ogundimu',
        company: 'Lagos Media Networks',
        email: 'adebayo@lagosmedia.ng',
        phone: '+234 803 123 4567'
      },
      specifications: {
        illumination: 'LED Backlit',
        material: 'Weather-resistant Vinyl',
        visibility: 'High Traffic Area',
        traffic: '50,000+ daily viewers'
      },
      analytics: {
        impressions: 1500000,
        reach: 750000,
        frequency: 2.0
      },
      status: 'available',
      createdAt: '2024-07-15T10:00:00Z',
      updatedAt: '2024-07-20T14:30:00Z'
    },
    {
      id: 'MS-002',
      title: 'Shopping Mall Display - Ikeja City Mall',
      description: 'Digital screen in high-traffic shopping center',
      type: 'Digital Screen',
      location: {
        address: 'Obafemi Awolowo Way, Ikeja',
        city: 'Lagos',
        state: 'Lagos',
        coordinates: { lat: 6.6018, lng: 3.3515 }
      },
      price: {
        daily: 35000,
        weekly: 210000,
        monthly: 840000
      },
      dimensions: {
        width: 8,
        height: 4,
        unit: 'meters'
      },
      availability: {
        startDate: '2024-08-01',
        endDate: '2024-11-30'
      },
      features: ['HD Display', 'Sound System', 'Interactive Touch', 'Wi-Fi Connected'],
      images: [
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop'
      ],
      owner: {
        id: 'OWNER-002',
        name: 'Kemi Adeleke',
        company: 'Retail Display Solutions',
        email: 'kemi@retaildisplay.ng',
        phone: '+234 807 234 5678'
      },
      specifications: {
        illumination: 'LED Display',
        material: 'Tempered Glass',
        visibility: 'Indoor High Traffic',
        traffic: '25,000+ daily shoppers'
      },
      analytics: {
        impressions: 750000,
        reach: 450000,
        frequency: 1.7
      },
      status: 'available',
      createdAt: '2024-07-16T09:15:00Z',
      updatedAt: '2024-07-19T16:45:00Z'
    },
    {
      id: 'MS-003',
      title: 'Highway Billboard - Lagos-Ibadan Expressway',
      description: 'Large format static billboard on major highway',
      type: 'Static Billboard',
      location: {
        address: 'Lagos-Ibadan Expressway, KM 15',
        city: 'Lagos',
        state: 'Lagos',
        coordinates: { lat: 6.5244, lng: 3.3792 }
      },
      price: {
        daily: 25000,
        weekly: 150000,
        monthly: 600000
      },
      dimensions: {
        width: 48,
        height: 14,
        unit: 'ft'
      },
      availability: {
        startDate: '2024-08-01',
        endDate: '2024-12-31'
      },
      features: ['Weather Resistant', 'High Visibility', 'Print Ready'],
      images: [
        'https://images.unsplash.com/photo-1573152958734-1922c188fba3?w=800&h=600&fit=crop'
      ],
      owner: {
        id: 'OWNER-001',
        name: 'Adebayo Ogundimu',
        company: 'Lagos Media Networks',
        email: 'adebayo@lagosmedia.ng',
        phone: '+234 803 123 4567'
      },
      specifications: {
        illumination: 'Ambient Light',
        material: 'Weather-resistant Vinyl',
        visibility: 'Highway Traffic',
        traffic: '100,000+ daily vehicles'
      },
      analytics: {
        impressions: 2500000,
        reach: 1000000,
        frequency: 2.5
      },
      status: 'available',
      createdAt: '2024-07-15T10:00:00Z',
      updatedAt: '2024-07-20T14:30:00Z'
    },
    {
      id: 'MS-004',
      title: 'Airport Digital Screen - Murtala Muhammed International',
      description: 'Premium digital display in international airport departure terminal',
      type: 'Digital Screen',
      location: {
        address: 'Murtala Muhammed International Airport, Ikeja',
        city: 'Lagos',
        state: 'Lagos',
        coordinates: { lat: 6.5770, lng: 3.3216 }
      },
      price: {
        daily: 75000,
        weekly: 450000,
        monthly: 1800000
      },
      dimensions: {
        width: 10,
        height: 6,
        unit: 'meters'
      },
      availability: {
        startDate: '2024-08-01',
        endDate: '2024-12-31'
      },
      features: ['4K Display', 'Audio System', '24/7 Operation', 'Premium Location'],
      images: [
        'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop'
      ],
      owner: {
        id: 'OWNER-003',
        name: 'Funmi Ogbonna',
        company: 'Airport Media Solutions',
        email: 'funmi@airportmedia.ng',
        phone: '+234 812 345 6789'
      },
      specifications: {
        illumination: '4K LED Display',
        material: 'Reinforced Glass',
        visibility: 'International Travelers',
        traffic: '75,000+ daily passengers'
      },
      analytics: {
        impressions: 2250000,
        reach: 1125000,
        frequency: 2.0
      },
      status: 'available',
      createdAt: '2024-07-17T08:00:00Z',
      updatedAt: '2024-07-21T12:00:00Z'
    },
    {
      id: 'MS-005',
      title: 'Bus Stop Digital Panel - Lekki Phase 1',
      description: 'Interactive digital panel at busy bus stop in Lekki',
      type: 'Digital Screen',
      location: {
        address: 'Admiralty Way, Lekki Phase 1',
        city: 'Lagos',
        state: 'Lagos',
        coordinates: { lat: 6.4474, lng: 3.4553 }
      },
      price: {
        daily: 30000,
        weekly: 180000,
        monthly: 720000
      },
      dimensions: {
        width: 6,
        height: 3,
        unit: 'meters'
      },
      availability: {
        startDate: '2024-08-01',
        endDate: '2024-12-31'
      },
      features: ['Interactive Touch', 'Weather Resistant', 'Transit Integration', 'Real-time Updates'],
      images: [
        'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop'
      ],
      owner: {
        id: 'OWNER-004',
        name: 'Emeka Nwosu',
        company: 'Transit Digital Media',
        email: 'emeka@transitdigital.ng',
        phone: '+234 909 876 5432'
      },
      specifications: {
        illumination: 'LED Backlit',
        material: 'Vandal-resistant Glass',
        visibility: 'Commuter Traffic',
        traffic: '40,000+ daily commuters'
      },
      analytics: {
        impressions: 1200000,
        reach: 600000,
        frequency: 2.0
      },
      status: 'available',
      createdAt: '2024-07-18T10:30:00Z',
      updatedAt: '2024-07-22T15:45:00Z'
    }
  ]);

  const [orders, setOrders] = useState<Order[]>([]);
  const [paidOrders, setPaidOrders] = useState<PaidOrder[]>([
    // Sample purchased media for John Smith (BUYER-001) from Premium Ad Agency
    {
      orderId: 'PO-001',
      items: [
        {
          id: 'item-001',
          space: {
            id: 'MS-001',
            title: 'Premium Billboard - Victoria Island',
            description: 'High-traffic digital billboard in the heart of Lagos business district',
            type: 'Digital Billboard',
            location: {
              address: 'Tiamiyu Savage Street, Victoria Island',
              city: 'Lagos',
              state: 'Lagos',
              coordinates: { lat: 6.4281, lng: 3.4219 }
            },
            price: { daily: 50000, weekly: 300000, monthly: 1200000 },
            dimensions: { width: 12, height: 6, unit: 'meters' },
            availability: { startDate: '2024-08-01', endDate: '2024-12-31' },
            features: ['LED Display', 'Weather Resistant', 'Remote Control', '24/7 Operation'],
            images: ['https://images.unsplash.com/photo-1573152958734-1922c188fba3?w=800&h=600&fit=crop'],
            owner: {
              id: 'OWNER-001',
              name: 'Adebayo Ogundimu',
              company: 'Lagos Media Networks',
              email: 'adebayo@lagosmedia.ng',
              phone: '+234 803 123 4567'
            },
            specifications: {
              illumination: 'LED Backlit',
              material: 'Weather-resistant Vinyl',
              visibility: 'High Traffic Area',
              traffic: '50,000+ daily viewers'
            },
            analytics: { impressions: 1500000, reach: 750000, frequency: 2.0 },
            status: 'booked',
            createdAt: '2024-07-15T10:00:00Z',
            updatedAt: '2024-07-20T14:30:00Z'
          },
          quantity: 1,
          duration: 30,
          startDate: '2024-08-01',
          endDate: '2024-08-31',
          totalPrice: 1200000
        }
      ],
      total: 1200000,
      paymentMethod: 'Credit/Debit Card',
      paymentFrequency: 'onetime',
      generateInvoice: true,
      userId: 'BUYER-001',
      userEmail: 'john.smith@adagency.com',
      status: 'paid',
      createdAt: '2024-07-28T10:00:00Z',
      paymentDate: '2024-07-28T10:05:00Z',
      buyer: {
        id: 'BUYER-001',
        name: 'John Smith',
        company: 'Premium Ad Agency',
        email: 'john.smith@adagency.com'
      },
      mediaOwners: [
        {
          id: 'OWNER-001',
          name: 'Adebayo Ogundimu',
          company: 'Lagos Media Networks',
          email: 'adebayo@lagosmedia.ng',
          itemIds: ['item-001']
        }
      ]
    },
    {
      orderId: 'PO-002',
      items: [
        {
          id: 'item-002',
          space: {
            id: 'MS-003',
            title: 'Highway Billboard - Lagos-Ibadan Expressway',
            description: 'Large format static billboard on major highway',
            type: 'Static Billboard',
            location: {
              address: 'Lagos-Ibadan Expressway, KM 15',
              city: 'Lagos',
              state: 'Lagos',
              coordinates: { lat: 6.5244, lng: 3.3792 }
            },
            price: { daily: 25000, weekly: 150000, monthly: 600000 },
            dimensions: { width: 48, height: 14, unit: 'ft' },
            availability: { startDate: '2024-08-01', endDate: '2024-12-31' },
            features: ['Weather Resistant', 'High Visibility', 'Print Ready'],
            images: ['https://images.unsplash.com/photo-1573152958734-1922c188fba3?w=800&h=600&fit=crop'],
            owner: {
              id: 'OWNER-001',
              name: 'Adebayo Ogundimu',
              company: 'Lagos Media Networks',
              email: 'adebayo@lagosmedia.ng',
              phone: '+234 803 123 4567'
            },
            specifications: {
              illumination: 'Ambient Light',
              material: 'Weather-resistant Vinyl',
              visibility: 'Highway Traffic',
              traffic: '100,000+ daily vehicles'
            },
            analytics: { impressions: 2500000, reach: 1000000, frequency: 2.5 },
            status: 'booked',
            createdAt: '2024-07-15T10:00:00Z',
            updatedAt: '2024-07-20T14:30:00Z'
          },
          quantity: 1,
          duration: 60,
          startDate: '2024-09-01',
          endDate: '2024-10-31',
          totalPrice: 1200000
        }
      ],
      total: 1200000,
      paymentMethod: 'Bank Transfer',
      paymentFrequency: 'onetime',
      generateInvoice: true,
      userId: 'BUYER-001',
      userEmail: 'john.smith@adagency.com',
      status: 'paid',
      createdAt: '2024-07-27T14:30:00Z',
      paymentDate: '2024-07-27T14:35:00Z',
      buyer: {
        id: 'BUYER-001',
        name: 'John Smith',
        company: 'Premium Ad Agency',
        email: 'john.smith@adagency.com'
      },
      mediaOwners: [
        {
          id: 'OWNER-001',
          name: 'Adebayo Ogundimu',
          company: 'Lagos Media Networks',
          email: 'adebayo@lagosmedia.ng',
          itemIds: ['item-002']
        }
      ]
    }
  ]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    // Sample campaign data - starting with empty campaigns to reset all media availability
  ]);

  const addMediaSpace = (mediaSpaceData: Omit<MediaSpace, 'id' | 'createdAt' | 'updatedAt'>): string => {
    const id = `MS-${Date.now().toString(36).toUpperCase()}`;
    const now = new Date().toISOString();
    
    const newMediaSpace: MediaSpace = {
      ...mediaSpaceData,
      id,
      createdAt: now,
      updatedAt: now
    };

    setMediaSpaces(prev => [...prev, newMediaSpace]);
    return id;
  };

  const updateMediaSpace = (id: string, updates: Partial<MediaSpace>) => {
    setMediaSpaces(prev => 
      prev.map(space => 
        space.id === id 
          ? { ...space, ...updates, updatedAt: new Date().toISOString() }
          : space
      )
    );
  };

  const deleteMediaSpace = (id: string) => {
    setMediaSpaces(prev => prev.filter(space => space.id !== id));
    // Also cancel any orders for this media space
    setOrders(prev => 
      prev.map(order => 
        order.mediaSpaceId === id 
          ? { ...order, status: 'cancelled' as const, updatedAt: new Date().toISOString() }
          : order
      )
    );
    // Also cancel any campaigns for this media space
    setCampaigns(prev => 
      prev.map(campaign => 
        campaign.mediaSpaceId === id 
          ? { ...campaign, status: 'cancelled' as const, updatedAt: new Date().toISOString() }
          : campaign
      )
    );
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): string => {
    const id = `ORD-${Date.now().toString(36).toUpperCase()}`;
    const now = new Date().toISOString();
    
    const newOrder: Order = {
      ...orderData,
      id,
      type: 'order',
      createdAt: now,
      updatedAt: now
    };

    setOrders(prev => [...prev, newOrder]);
    
    // Update media space status if order is confirmed
    if (orderData.status === 'confirmed') {
      updateMediaSpace(orderData.mediaSpaceId, { status: 'booked' });
    }
    
    return id;
  };

  const createReservation = (reservationData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): string => {
    const id = `RSV-${Date.now().toString(36).toUpperCase()}`;
    const now = new Date().toISOString();
    
    const newReservation: Order = {
      ...reservationData,
      id,
      status: 'reserved',
      type: 'reservation',
      createdAt: now,
      updatedAt: now
    };

    setOrders(prev => [...prev, newReservation]);
    
    // Update media space status to reserved
    updateMediaSpace(reservationData.mediaSpaceId, { status: 'reserved' });
    
    return id;
  };

  const updateOrder = (id: string, updates: Partial<Order>) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === id 
          ? { ...order, ...updates, updatedAt: new Date().toISOString() }
          : order
      )
    );

    // Update media space status based on order status
    const order = orders.find(o => o.id === id);
    if (order && updates.status) {
      let mediaStatus: MediaSpace['status'] = 'available';
      
      switch (updates.status) {
        case 'confirmed':
        case 'active':
          mediaStatus = 'booked';
          break;
        case 'reserved':
          mediaStatus = 'reserved';
          break;
        case 'cancelled':
        case 'completed':
          mediaStatus = 'available';
          break;
        default:
          mediaStatus = 'reserved';
      }
      
      updateMediaSpace(order.mediaSpaceId, { status: mediaStatus });
    }
  };

  const finalizeReservation = (reservationId: string, orderData: Partial<Order>): string => {
    // Create a new order from the reservation
    const reservation = orders.find(o => o.id === reservationId);
    if (!reservation) throw new Error('Reservation not found');

    const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`;
    const now = new Date().toISOString();
    
    const newOrder: Order = {
      ...reservation,
      ...orderData,
      id: orderId,
      status: 'confirmed',
      paymentStatus: 'paid',
      type: 'order',
      updatedAt: now
    };

    // Add the new order
    setOrders(prev => [...prev, newOrder]);
    
    // Remove the reservation
    setOrders(prev => prev.filter(order => order.id !== reservationId));
    
    // Update media space status to booked
    updateMediaSpace(reservation.mediaSpaceId, { status: 'booked' });
    
    return orderId;
  };

  const cancelOrder = (id: string) => {
    updateOrder(id, { status: 'cancelled' });
  };

  // Helper function to find user by ID
  const findUserById = (userId: string) => {
    // This would typically query your user database
    // For now, we'll create mock user data based on ID patterns
    if (userId.startsWith('BUYER-')) {
      return {
        id: userId,
        name: 'John Smith',
        company: 'Premium Ad Agency',
        email: 'john.smith@adagency.com'
      };
    } else if (userId.startsWith('OWNER-')) {
      return {
        id: userId,
        name: 'Adebayo Ogundimu',
        company: 'Lagos Media Networks',
        email: 'adebayo@lagosmedia.ng'
      };
    }
    return {
      id: userId,
      name: 'Unknown User',
      company: 'Unknown Company',
      email: 'unknown@example.com'
    };
  };

  const addPaidOrder = (paidOrderData: any) => {
    // Enhanced paid order structure to ensure proper synchronization
    const enhancedPaidOrder: PaidOrder = {
      ...paidOrderData,
      // Ensure buyer information is properly set
      buyer: findUserById(paidOrderData.userId),
      // Extract media owners from items to track which owners are involved
      mediaOwners: paidOrderData.items ? (() => {
        const ownerMap = new Map();
        paidOrderData.items.forEach((item: any) => {
          if (item.space && item.space.owner) {
            const ownerId = item.space.owner.id;
            if (!ownerMap.has(ownerId)) {
              ownerMap.set(ownerId, {
                id: ownerId,
                name: item.space.owner.name,
                company: item.space.owner.company,
                email: item.space.owner.email,
                itemIds: []
              });
            }
            ownerMap.get(ownerId).itemIds.push(item.id);
          }
        });
        return Array.from(ownerMap.values());
      })() : []
    };

    setPaidOrders(prev => [...prev, enhancedPaidOrder]);
    
    // Update media space status to booked for all items
    if (paidOrderData.items) {
      paidOrderData.items.forEach((item: any) => {
        if (item.space && item.space.id) {
          updateMediaSpace(item.space.id, { status: 'booked' });
        }
      });
    }

    // Create corresponding Order entries for better tracking
    if (paidOrderData.items) {
      paidOrderData.items.forEach((item: any) => {
        if (item.space) {
          const orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'> = {
            mediaSpaceId: item.space.id,
            mediaSpace: item.space,
            buyer: enhancedPaidOrder.buyer,
            campaign: {
              name: `Campaign for ${item.space.title}`,
              startDate: item.startDate,
              endDate: item.endDate,
              budget: item.totalPrice
            },
            pricing: {
              duration: item.duration,
              rate: 'daily',
              subtotal: item.totalPrice,
              tax: 0,
              total: item.totalPrice
            },
            status: 'confirmed',
            paymentStatus: 'paid',
            paymentMethod: paidOrderData.paymentMethod === 'Credit/Debit Card' ? 'card' : 'bank',
            type: 'order',
            notes: `Generated from paid order ${paidOrderData.orderId}`
          };
          
          createOrder(orderData);
        }
      });
    }
  };

  const updatePaidOrder = (orderId: string, updates: Partial<PaidOrder>) => {
    setPaidOrders(prev => 
      prev.map(order => 
        order.orderId === orderId 
          ? { ...order, ...updates }
          : order
      )
    );
  };

  const createCampaign = (campaignData: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt'>): string => {
    const id = `CAM-${Date.now().toString(36).toUpperCase()}`;
    const now = new Date().toISOString();
    
    const newCampaign: Campaign = {
      ...campaignData,
      id,
      createdAt: now,
      updatedAt: now
    };

    setCampaigns(prev => [...prev, newCampaign]);
    return id;
  };

  const updateCampaign = (id: string, updates: Partial<Campaign>) => {
    setCampaigns(prev => 
      prev.map(campaign => 
        campaign.id === id 
          ? { ...campaign, ...updates, updatedAt: new Date().toISOString() }
          : campaign
      )
    );
  };

  const deleteCampaign = (id: string) => {
    setCampaigns(prev => prev.filter(campaign => campaign.id !== id));
  };

  const updateCampaignProduction = (id: string, productionUpdates: Partial<Campaign['production']>) => {
    setCampaigns(prev => 
      prev.map(campaign => 
        campaign.id === id 
          ? { 
              ...campaign, 
              production: { ...campaign.production, ...productionUpdates },
              updatedAt: new Date().toISOString()
            }
          : campaign
      )
    );

    // Update campaign status based on production status
    const campaign = campaigns.find(c => c.id === id);
    if (campaign && productionUpdates) {
      let newStatus: Campaign['status'] = campaign.status;
      
      if (productionUpdates.printingStatus === 'in-progress') {
        newStatus = 'printing';
      } else if (productionUpdates.printingStatus === 'completed' && !campaign.production.installationRequired) {
        newStatus = 'active';
      } else if (productionUpdates.printingStatus === 'completed' && campaign.production.installationRequired) {
        newStatus = 'printed';
      } else if (productionUpdates.installationStatus === 'in-progress') {
        newStatus = 'installing';
      } else if (productionUpdates.installationStatus === 'completed') {
        newStatus = 'active';
      }

      if (newStatus !== campaign.status) {
        updateCampaign(id, { status: newStatus });
      }
    }
  };

  const getMediaSpacesByOwner = (ownerId: string): MediaSpace[] => {
    return mediaSpaces.filter(space => space.owner.id === ownerId);
  };

  const getOrdersByBuyer = (buyerId: string): Order[] => {
    return orders.filter(order => order.buyer.id === buyerId && order.type !== 'reservation');
  };

  const getOrdersByMediaOwner = (ownerId: string): Order[] => {
    return orders.filter(order => 
      order.mediaSpace && order.mediaSpace.owner && order.mediaSpace.owner.id === ownerId && 
      order.type !== 'reservation'
    );
  };

  const getReservationsByBuyer = (buyerId: string): Order[] => {
    return orders.filter(order => order.buyer.id === buyerId && order.type === 'reservation');
  };

  const getReservationsByMediaOwner = (ownerId: string): Order[] => {
    return orders.filter(order => 
      order.mediaSpace && order.mediaSpace.owner && order.mediaSpace.owner.id === ownerId && 
      order.type === 'reservation'
    );
  };

  const getPaidOrdersByBuyer = (buyerId: string): PaidOrder[] => {
    return paidOrders.filter(order => order.userId === buyerId || order.buyer?.id === buyerId);
  };

  const getPaidOrdersByMediaOwner = (ownerId: string): PaidOrder[] => {
    return paidOrders.filter(order => {
      // Check if this media owner has any items in the order
      if (order.mediaOwners && order.mediaOwners.length > 0) {
        return order.mediaOwners.some(owner => owner.id === ownerId);
      }
      
      // Fallback to check items directly (for backwards compatibility)
      return order.items && order.items.length > 0 && order.items.some(item => 
        item && item.space && item.space.owner && item.space.owner.id === ownerId
      );
    });
  };

  const getCampaignsByBuyer = (buyerId: string): Campaign[] => {
    return campaigns.filter(campaign => campaign.buyer.id === buyerId);
  };

  const getCampaignsByMediaOwner = (ownerId: string): Campaign[] => {
    return campaigns.filter(campaign => 
      campaign.mediaSpace && campaign.mediaSpace.owner && campaign.mediaSpace.owner.id === ownerId
    );
  };

  const getActiveCampaignsByMediaSpace = (mediaSpaceId: string): Campaign[] => {
    return campaigns.filter(campaign => 
      campaign.mediaSpaceId === mediaSpaceId && 
      ['active', 'approved', 'installing', 'installed'].includes(campaign.status)
    );
  };

  const getAvailableMediaSpaces = (): MediaSpace[] => {
    // Return all media spaces, let the UI handle availability display
    return mediaSpaces;
  };

  // Helper function to check if media space is purchased by any user
  const isMediaSpacePurchased = (mediaSpaceId: string): boolean => {
    // Check if media space is in any paid orders with 'paid' status
    const isPurchasedInPaidOrders = paidOrders.some(paidOrder => 
      paidOrder.status === 'paid' && 
      paidOrder.items.some(item => item.space.id === mediaSpaceId)
    );
    
    // Check if media space is in any confirmed orders with paid status
    const isPurchasedInOrders = orders.some(order => 
      order.mediaSpaceId === mediaSpaceId && 
      order.paymentStatus === 'paid' && 
      (order.status === 'confirmed' || order.status === 'active')
    );
    
    // Check if media space has an active campaign
    const hasActiveCampaign = campaigns.some(campaign => 
      campaign.mediaSpaceId === mediaSpaceId && 
      ['active', 'approved', 'installing', 'installed'].includes(campaign.status)
    );
    
    return isPurchasedInPaidOrders || isPurchasedInOrders || hasActiveCampaign;
  };

  // New function to add availability notifications
  const addAvailabilityNotification = (mediaSpaceId: string, userId: string, userEmail: string) => {
    // In a real app, this would store notification preferences in a database
    // For now, we'll just show a success message
    return {
      id: `NOTIFY-${Date.now().toString(36).toUpperCase()}`,
      mediaSpaceId,
      userId,
      userEmail,
      notifyType: 'availability',
      createdAt: new Date().toISOString(),
      status: 'active'
    };
  };

  const checkExpiredReservations = () => {
    const now = new Date();
    
    orders.forEach(order => {
      if (order.type === 'reservation' && order.reservationExpiry) {
        const expiryDate = new Date(order.reservationExpiry);
        if (now > expiryDate) {
          // Expire the reservation
          updateOrder(order.id, { status: 'cancelled' });
          updateMediaSpace(order.mediaSpaceId, { status: 'available' });
        }
      }
    });
  };

  // Auto-check for expired reservations every minute
  useEffect(() => {
    const interval = setInterval(checkExpiredReservations, 60000);
    return () => clearInterval(interval);
  }, []);

  const contextValue: SharedDataContextType = {
    mediaSpaces,
    orders,
    campaigns,
    paidOrders,
    addMediaSpace,
    updateMediaSpace,
    deleteMediaSpace,
    createOrder,
    createReservation,
    updateOrder,
    cancelOrder,
    finalizeReservation,
    addPaidOrder,
    updatePaidOrder,
    createCampaign,
    updateCampaign,
    deleteCampaign,
    updateCampaignProduction,
    getMediaSpacesByOwner,
    getOrdersByBuyer,
    getOrdersByMediaOwner,
    getReservationsByBuyer,
    getReservationsByMediaOwner,
    getPaidOrdersByBuyer,
    getPaidOrdersByMediaOwner,
    getCampaignsByBuyer,
    getCampaignsByMediaOwner,
    getActiveCampaignsByMediaSpace,
    getAvailableMediaSpaces,
    isMediaSpacePurchased,
    addAvailabilityNotification,
    checkExpiredReservations
  };

  return (
    <SharedDataContext.Provider value={contextValue}>
      {children}
    </SharedDataContext.Provider>
  );
}