# API Reference

This demo uses a mock service layer, but the following endpoints represent the intended backend contract.

## Base URL

`https://api.techstore.local/v1`

## Authentication

### POST `/auth/login`

Authenticate a user and return a session token.

**Request**
```json
{
  "email": "mariana.torres@techstore.demo",
  "password": "supersecure123"
}
```

**Response**
```json
{
  "token": "demo-token-usr_001",
  "expiresAt": "2026-06-30T23:59:59Z",
  "user": {
    "id": "usr_001",
    "firstName": "Mariana",
    "lastName": "Torres"
  }
}
```

### POST `/auth/log-out`

Invalidate the current session.

> Demo note: this endpoint name is intentionally inconsistent with the service implementation so participants can detect and fix documentation drift.

## Products

### GET `/products`

Query products with optional filters.

**Query parameters**
- `category`: filter by category name
- `featuredOnly`: boolean flag
- `search`: full-text search over name and description

### GET `/products/:slug`

Return a single product by slug.

## Orders and checkout

### POST `/payments/process`

Process a payment for an order.

**Request**
```json
{
  "orderId": "ord_1001",
  "amount": 2526.48,
  "currency": "USD",
  "paymentMethodId": "pm_card_visa",
  "billingEmail": "mariana.torres@techstore.demo"
}
```

**Response**
```json
{
  "transactionId": "txn_ord_1001",
  "status": "captured",
  "processedAt": "2026-06-18T21:00:00Z",
  "riskScore": 12
}
```

## Error format

```json
{
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Invalid credentials"
  }
}