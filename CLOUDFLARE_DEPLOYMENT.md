# Cloudflare Workers Deployment Guide

This guide will help you deploy the Payment Billing API to Cloudflare Workers.

## Prerequisites

1. **Cloudflare Account**: Sign up at [cloudflare.com](https://cloudflare.com)
2. **Wrangler CLI**: Install the Cloudflare Workers CLI
3. **Node.js**: Version 18 or higher

## Installation

1. **Install Wrangler globally:**
```bash
npm install -g wrangler
```

2. **Install project dependencies:**
```bash
npm install
```

3. **Login to Cloudflare:**
```bash
wrangler login
```

## Configuration

### 1. Update wrangler.toml

The `wrangler.toml` file is configured with:
- Worker name: `payment-billing-api`
- Main entry point: `src/worker.js`
- Environment variables
- Multiple environments (staging, production)

### 2. Environment Variables

You can set environment variables in the Cloudflare dashboard or via Wrangler:

```bash
# Set environment variables
wrangler secret put NODE_ENV
```

## Deployment Commands

### Development
```bash
# Start local development server
npm run dev
# or
wrangler dev
```

### Staging Deployment
```bash
# Deploy to staging environment
npm run deploy:staging
# or
wrangler deploy --env staging
```

### Production Deployment
```bash
# Deploy to production environment
npm run deploy:production
# or
wrangler deploy --env production
```

### Quick Deploy
```bash
# Deploy to default environment
npm run deploy
# or
wrangler deploy
```

## API Endpoints

Once deployed, your API will be available at:
- **Staging**: `https://payment-billing-api-staging.your-subdomain.workers.dev`
- **Production**: `https://payment-billing-api.your-subdomain.workers.dev`

### Available Endpoints:

1. **Health Check**
   - `GET /health`
   - Returns service status

2. **Billing**
   - `POST /Billing` or `GET /Billing`
   - Generates payment QR code

## Testing the Deployment

### 1. Health Check
```bash
curl https://payment-billing-api.your-subdomain.workers.dev/health
```

### 2. Generate QR Code
```bash
# POST request
curl -X POST https://payment-billing-api.your-subdomain.workers.dev/Billing \
  -H "Content-Type: application/json" \
  -d '{}'

# GET request
curl https://payment-billing-api.your-subdomain.workers.dev/Billing
```

### Expected Response:
```json
{
  "qrcode": "https://example.com/payment/qr/12345"
}
```

## Custom Domain (Optional)

To use a custom domain:

1. **Add domain in Cloudflare dashboard**
2. **Update wrangler.toml:**
```toml
[env.production]
name = "payment-billing-api"
route = "api.yourdomain.com/*"
```

3. **Deploy:**
```bash
wrangler deploy --env production
```

## Monitoring and Logs

### View Logs
```bash
# View real-time logs
wrangler tail

# View logs for specific environment
wrangler tail --env production
```

### Analytics
- Visit Cloudflare dashboard
- Go to Workers & Pages
- Select your worker
- View analytics and metrics

## Environment Management

### Staging Environment
- Use for testing and development
- Separate from production data
- Safe for experimentation

### Production Environment
- Live API for real payments
- Monitor closely
- Use proper error handling

## Troubleshooting

### Common Issues:

1. **Deployment fails**
   - Check wrangler.toml syntax
   - Verify file paths
   - Check Cloudflare account limits

2. **API not responding**
   - Check worker logs: `wrangler tail`
   - Verify environment variables
   - Check CORS settings

3. **Import errors**
   - Ensure all files are in correct locations
   - Check import paths in worker.js
   - Verify JSON file syntax

### Debug Mode
```bash
# Run with debug logging
wrangler dev --local
```

## Security Considerations

1. **Environment Variables**: Store sensitive data in Cloudflare secrets
2. **CORS**: Configure appropriate CORS policies
3. **Rate Limiting**: Consider implementing rate limiting
4. **Authentication**: Add API key authentication if needed

## Performance Optimization

1. **Edge Caching**: Leverage Cloudflare's global network
2. **Minimal Dependencies**: Keep worker bundle size small
3. **Efficient Routing**: Optimize request handling
4. **Error Handling**: Implement proper error responses

## Support

- **Cloudflare Workers Docs**: [developers.cloudflare.com/workers](https://developers.cloudflare.com/workers)
- **Wrangler CLI Docs**: [developers.cloudflare.com/workers/wrangler](https://developers.cloudflare.com/workers/wrangler)
- **Community**: [community.cloudflare.com](https://community.cloudflare.com)
