# Flipkart Payment Gateway API

A comprehensive Express.js API for Flipkart's payment gateway system with QR code generation and payment status tracking.

## Features

- Flipkart payment integration
- UPI QR code generation
- Payment status tracking
- Multiple payment methods support
- CORS enabled
- Environment-based configuration
- AWS Lambda deployment ready
- Health check endpoint

## API Endpoints

### Health Check
- **GET** `/health` - Returns Flipkart Payment Gateway status

### QR Code Generation
- **POST** `/api/v1/payment/qr-code` - Generates Flipkart payment QR code

#### Request Body:
```json
{
  "orderId": "FLIPKART_ORDER_12345",
  "amount": 999.00,
  "currency": "INR",
  "customerId": "CUST_67890",
  "productDetails": [
    {
      "productId": "PROD_001",
      "productName": "Samsung Galaxy S23",
      "quantity": 1,
      "price": 999.00
    }
  ],
  "paymentMethod": "UPI"
}
```

#### Response:
```json
{
  "success": true,
  "orderId": "FLIPKART_ORDER_12345",
  "customerId": "CUST_67890",
  "amount": 999.00,
  "currency": "INR",
  "paymentMethod": "UPI",
  "qrCode": "https://payments.flipkart.com/qr/placeholder",
  "paymentUrl": "https://payments.flipkart.com/pay?orderId=FLIPKART_ORDER_12345",
  "expiresAt": "2024-01-01T12:15:00.000Z",
  "status": "PENDING",
  "merchantId": "FLIPKART_MERCHANT_ID",
  "productDetails": [...]
}
```

### Payment Status Check
- **GET** `/api/v1/payment/status/:orderId` - Check payment status

#### Response:
```json
{
  "success": true,
  "orderId": "FLIPKART_ORDER_12345",
  "status": "COMPLETED",
  "transactionId": "TXN_123456789",
  "amount": 999.00,
  "currency": "INR",
  "paymentMethod": "UPI",
  "paidAt": "2024-01-01T12:10:00.000Z"
}
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp env.local .env.local
```

3. Update environment variables in `.env.local`:
```
PORT=3000
NODE_ENV=local
```

4. Start the server:
```bash
npm start
```

## Development

The server will run on `http://localhost:3000` by default.

## Deployment

### AWS Lambda

The project includes a `lambda.js` file for serverless deployment:

```javascript
import app from './src/app.js'
import serverless from 'serverless-http'

const appHandler = serverless(app, { provider: 'aws' })

export const handler = async (event, context) => {
  const tmp = await appHandler(event, context)
  console.log('tmp', tmp)
  return tmp
}
```

## Configuration

Update `src/data/paymentConfig.json` to configure:
- Flipkart merchant ID
- Payment URLs
- Supported currencies (INR, USD)
- Supported payment methods (UPI, Net Banking, Cards, Wallet)
- QR code expiry settings
- Amount limits

## Supported Payment Methods

- UPI (Unified Payments Interface)
- Net Banking
- Credit Card
- Debit Card
- Digital Wallets

## Supported Currencies

- INR (Indian Rupee) - Primary
- USD (US Dollar)

## Dependencies

- express: Web framework
- cors: Cross-origin resource sharing
- dotenv: Environment variable management
- serverless-http: AWS Lambda integration
