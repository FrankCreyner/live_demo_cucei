export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  currency: 'USD';
  stock: number;
  rating: number;
  imageUrl: string;
  tags: string[];
  featured: boolean;
}

export const featuredProducts: Product[] = [
  {
    id: 'prd_001',
    sku: 'LTP-9001',
    name: 'Nebula X15 Pro Laptop',
    slug: 'nebula-x15-pro-laptop',
    category: 'Laptops',
    description: '15-inch aluminum laptop with OLED display, RTX graphics, and all-day battery.',
    price: 1899,
    currency: 'USD',
    stock: 14,
    rating: 4.9,
    imageUrl: '/assets/images/nebula-x15-pro.jpg',
    tags: ['laptop', 'gaming', 'creator'],
    featured: true
  },
  {
    id: 'prd_002',
    sku: 'MON-2204',
    name: 'VisionCurve 34 Monitor',
    slug: 'visioncurve-34-monitor',
    category: 'Displays',
    description: 'Ultra-wide 34-inch 4K HDR monitor designed for multitasking and editing.',
    price: 749,
    currency: 'USD',
    stock: 8,
    rating: 4.7,
    imageUrl: '/assets/images/visioncurve-34.jpg',
    tags: ['monitor', '4k', 'office'],
    featured: true
  },
  {
    id: 'prd_003',
    sku: 'AUD-1108',
    name: 'Pulse ANC Headphones',
    slug: 'pulse-anc-headphones',
    category: 'Audio',
    description: 'Wireless over-ear headphones with adaptive noise cancellation and 40-hour battery.',
    price: 279,
    currency: 'USD',
    stock: 31,
    rating: 4.6,
    imageUrl: '/assets/images/pulse-anc.jpg',
    tags: ['audio', 'wireless', 'travel'],
    featured: true
  }
];

// Made with Bob
