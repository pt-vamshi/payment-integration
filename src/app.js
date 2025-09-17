import express from 'express'
import cors from 'cors'
import * as dotenv from 'dotenv'
import testPaymentRequest from './data/testPaymentRequest.json' assert { type: 'json' }
import testPaymentResponse from './data/testPaymentResponse.json' assert { type: 'json' }

dotenv.config({ path: `.env.${process.env.NODE_ENV}` })

const app = express()

app.use(express.json())
app.use(cors())

const port = process.env.PORT

app.post('/Billing', async (req, res) => {
  res.send(
    JSON.stringify({
      qrcode: testPaymentResponse.redirect
    })
  )
})

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`)
})

export default app
