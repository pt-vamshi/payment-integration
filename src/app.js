import express from 'express'
import cors from 'cors'
import * as dotenv from 'dotenv'
import paymentConfig from './data/paymentConfig.json' assert { type: 'json' }

dotenv.config({ path: `.env.${process.env.NODE_ENV}` })

const app = express()

app.use(express.json())
app.use(cors())

const port = process.env.PORT || 3000

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'Flipkart Payment Gateway',
    timestamp: new Date().toISOString() 
  })
})

// Flipkart Payment QR Code generation endpoint
app.post('/api/v1/payment/qr-code', async (req, res) => {
  try {
    // Validate request body for Flipkart payment
    const { 
      orderId, 
      amount, 
      currency, 
      customerId, 
      productDetails,
      paymentMethod = 'UPI'
    } = req.body
    
    if (!orderId || !amount || !currency || !customerId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: orderId, amount, currency, customerId',
        errorCode: 'MISSING_FIELDS'
      })
    }

    // Validate amount
    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid amount. Amount must be greater than 0',
        errorCode: 'INVALID_AMOUNT'
      })
    }

    // Generate Flipkart payment QR code
    const paymentData = {
      success: true,
      orderId: orderId,
      customerId: customerId,
      amount: amount,
      currency: currency,
      paymentMethod: paymentMethod,
      qrCode: paymentConfig.flipkartQRUrl,
      paymentUrl: `${paymentConfig.flipkartPaymentUrl}?orderId=${orderId}`,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(), // 15 minutes
      status: 'PENDING',
      merchantId: paymentConfig.merchantId,
      productDetails: productDetails || []
    }

    res.json(paymentData)
  } catch (error) {
    console.error('Error creating Flipkart payment QR code:', error)
    res.status(500).json({ 
      success: false,
      error: 'Internal server error',
      errorCode: 'INTERNAL_ERROR'
    })
  }
})

// Payment status check endpoint
app.get('/api/v1/payment/status/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params
    
    if (!orderId) {
      return res.status(400).json({
        success: false,
        error: 'Order ID is required',
        errorCode: 'MISSING_ORDER_ID'
      })
    }

    // Mock payment status (replace with actual status check)
    const paymentStatus = {
      success: true,
      orderId: orderId,
      status: 'COMPLETED', // PENDING, COMPLETED, FAILED
      transactionId: `TXN_${Date.now()}`,
      amount: 100.00,
      currency: 'INR',
      paymentMethod: 'UPI',
      paidAt: new Date().toISOString()
    }

    res.json(paymentStatus)
  } catch (error) {
    console.error('Error checking payment status:', error)
    res.status(500).json({ 
      success: false,
      error: 'Internal server error',
      errorCode: 'INTERNAL_ERROR'
    })
  }
})

// Start server
app.listen(port, () => {
  console.log(`Flipkart Payment Gateway running on port ${port}`)
})

export default app
