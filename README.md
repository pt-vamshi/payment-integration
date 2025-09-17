# Payment QR Code API

A simple Express.js API for generating payment QR codes with serverless deployment support.

## Features

- RESTful API endpoints
- QR code generation
- CORS enabled
- Environment-based configuration
- AWS Lambda deployment ready
- Health check endpoint

## API Endpoints

### Health Check
- **GET** `/health` - Returns server status

### Billing
- **POST** `/Billing` - Generates a payment QR code

#### Request Body:
```json
{
  "amount": "100.00",
  "currency": "USD",
  "orderId": "ORDER123"
}
```

#### Response:
```json
{
  "qrcode": "https://example.com/payment/qr/placeholder",
  "orderId": "ORDER123",
  "amount": "100.00",
  "currency": "USD",
  "status": "pending"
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
- QR code URLs
- Supported currencies
- API version
- Timeout settings

## Dependencies

- express: Web framework
- cors: Cross-origin resource sharing
- dotenv: Environment variable management
- serverless-http: AWS Lambda integration
