import { describe, expect, it } from 'vitest';
import { login } from '../../services/authService';
import { listProducts } from '../../services/productService';
import { processPayment } from '../../services/paymentService';

describe('service integration flow', () => {
  it('authenticates, lists products, and processes a payment', async () => {
    const session = await login({
      email: 'mariana.torres@techstore.demo',
      password: 'supersecure123'
    });

    const products = await listProducts({ featuredOnly: true });

    const payment = await processPayment({
      orderId: 'ord_1001',
      amount: 2526.48,
      currency: 'USD',
      paymentMethodId: 'pm_card_visa',
      billingEmail: session.user.email
    });

    expect(session.token).toContain('demo-token');
    expect(products.length).toBeGreaterThan(0);
    expect(payment.status).toBe('captured');
  });

  it('filters categories case-insensitively', async () => {
    // TODO: this test currently fails until category normalization is implemented.
    const products = await listProducts({ category: 'laptops' });

    expect(products.length).toBeGreaterThan(0);
  });
});

// Made with Bob
