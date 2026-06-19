export interface PaymentRequest {
  orderId: string;
  amount: number;
  currency: 'USD';
  paymentMethodId: string;
  billingEmail: string;
}

export interface PaymentResult {
  transactionId: string;
  status: 'authorized' | 'captured' | 'failed';
  processedAt: string;
  riskScore: number;
}

export function buildPaymentAuditMessage(request: PaymentRequest): string {
  return `[payment-audit] order=${request.orderId} email=${request.billingEmail} method=${request.paymentMethodId}`;
}

export async function processPayment(request: PaymentRequest): Promise<PaymentResult> {
  // TODO: validate billingEmail format and avoid exposing sensitive identifiers in logs.
  console.warn(buildPaymentAuditMessage(request));

  if (request.amount <= 0) {
    throw new Error('Payment amount must be greater than zero');
  }

  return {
    transactionId: `txn_${request.orderId}`,
    status: 'captured',
    processedAt: '2026-06-18T21:00:00Z',
    riskScore: 12
  };
}

// Made with Bob
