export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin' | 'support';
  loyaltyTier: 'Standard' | 'Plus' | 'Elite';
  marketingOptIn: boolean;
  defaultShippingAddress: Address;
  createdAt: string;
  lastLoginAt: string;
}

export const demoUsers: User[] = [
  {
    id: 'usr_001',
    firstName: 'Mariana',
    lastName: 'Torres',
    email: 'mariana.torres@techstore.demo',
    phone: '+52 33 1234 5678',
    role: 'customer',
    loyaltyTier: 'Plus',
    marketingOptIn: true,
    defaultShippingAddress: {
      street: 'Av. Vallarta 1450',
      city: 'Guadalajara',
      state: 'Jalisco',
      postalCode: '44100',
      country: 'Mexico'
    },
    createdAt: '2025-01-12T10:15:00Z',
    lastLoginAt: '2026-06-17T18:42:00Z'
  },
  {
    id: 'usr_002',
    firstName: 'Daniel',
    lastName: 'Reyes',
    email: 'daniel.reyes@techstore.demo',
    phone: '+52 55 9876 5432',
    role: 'customer',
    loyaltyTier: 'Elite',
    marketingOptIn: false,
    defaultShippingAddress: {
      street: 'Insurgentes Sur 820',
      city: 'Mexico City',
      state: 'CDMX',
      postalCode: '03100',
      country: 'Mexico'
    },
    createdAt: '2024-11-03T09:00:00Z',
    lastLoginAt: '2026-06-18T08:10:00Z'
  }
];

// Made with Bob
