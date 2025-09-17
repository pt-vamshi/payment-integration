// Cloudflare Worker for Payment Billing API
import testPaymentRequest from './data/testPaymentRequest.json' assert { type: 'json' }
import testPaymentResponse from './data/testPaymentResponse.json' assert { type: 'json' }

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

// Handle CORS preflight requests
function handleCORS(request) {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders
    })
  }
}

// Billing endpoint - generates payment QR code
async function handleBilling(request) {
  try {
    // Parse request body if present
    let requestBody = {}
    if (request.method === 'POST') {
      try {
        requestBody = await request.json()
      } catch (e) {
        // If no body or invalid JSON, use empty object
        requestBody = {}
      }
    }

    // Generate response with QR code
    const response = {
      qrcode: testPaymentResponse.redirect
    }

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders
      }
    })
  } catch (error) {
    console.error('Error in billing endpoint:', error)
    return new Response(JSON.stringify({ 
      error: 'Internal server error' 
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders
      }
    })
  }
}

// Health check endpoint
function handleHealth() {
  return new Response(JSON.stringify({
    status: 'OK',
    service: 'Payment Billing API',
    timestamp: new Date().toISOString(),
    environment: 'Cloudflare Workers'
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders
    }
  })
}

// Main worker handler
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    const path = url.pathname
    const method = request.method

    // Handle CORS
    const corsResponse = handleCORS(request)
    if (corsResponse) return corsResponse

    // Route handling
    if (path === '/health' && method === 'GET') {
      return handleHealth()
    }
    
    if (path === '/Billing' && (method === 'POST' || method === 'GET')) {
      return handleBilling(request)
    }

    // 404 for unknown routes
    return new Response(JSON.stringify({
      error: 'Not Found',
      message: 'Endpoint not found'
    }), {
      status: 404,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders
      }
    })
  }
}
