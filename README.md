# Payment Billing API

A simple API for generating payment QR codes with Cloudflare Workers deployment support.

## Features

- RESTful API endpoints
- QR code generation
- CORS enabled
- Environment-based configuration
- Cloudflare Workers deployment ready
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

### Cloudflare Workers

The project includes a `src/worker.js` file for Cloudflare Workers deployment:

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy to production
npm run deploy:production
```

For detailed deployment instructions, see `CLOUDFLARE_DEPLOYMENT.md`.

### AWS Lambda (Legacy)

The project also includes a `lambda.js` file for AWS Lambda deployment:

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

Update `src/data/testPaymentResponse.json` to configure:
- QR code URLs
- Payment redirect URLs
- Response data

## Dependencies

- express: Web framework
- cors: Cross-origin resource sharing
- dotenv: Environment variable management
- serverless-http: AWS Lambda integration
