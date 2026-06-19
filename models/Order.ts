export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  userId: string;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: 'card' | 'paypal' | 'bank_transfer';
  subtotal: number;
  taxes: number;
  shippingCost: number;
  total: number;
  createdAt: string;
  items: OrderItem[];
}

export const recentOrders: Order[] = [
  {
    id: 'ord_1001',
    userId: 'usr_001',
    status: 'delivered',
    paymentMethod: 'card',
    subtotal: 2178,
    taxes: 348.48,
    shippingCost: 0,
    total: 2526.48,
    createdAt: '2026-05-28T14:20:00Z',
    items: [
      { productId: 'prd_001', quantity: 1, unitPrice: 1899 },
      { productId: 'prd_003', quantity: 1, unitPrice: 279 }
    ]
  },
  {
    id: 'ord_1002',
    userId: 'usr_002',
    status: 'shipped',
    paymentMethod: 'paypal',
    subtotal: 749,
    taxes: 119.84,
    shippingCost: 0,
    total: 868.84,
    createdAt: '2026-06-10T09:45:00Z',
    items: [{ productId: 'prd_002', quantity: 1, unitPrice: 749 }]
  }
];

// Made with Bob
