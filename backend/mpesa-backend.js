// Node.js + Express Backend for M-Pesa Integration
// Install: npm install express axios dotenv

const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());

// M-Pesa Configuration
const MPESA_CONFIG = {
  consumerKey: process.env.MPESA_CONSUMER_KEY,
  consumerSecret: process.env.MPESA_CONSUMER_SECRET,
  shortcode: process.env.MPESA_SHORTCODE,
  passkey: process.env.MPESA_PASSKEY,
  callbackUrl: process.env.MPESA_CALLBACK_URL,
  baseUrl: 'https://sandbox.safaricom.co.ke', // Use production URL in production
};

// Store payment status (use database in production)
const paymentStatus = new Map();

// Generate OAuth token
async function getAccessToken() {
  const auth = Buffer.from(
    `${MPESA_CONFIG.consumerKey}:${MPESA_CONFIG.consumerSecret}`
  ).toString('base64');

  try {
    const response = await axios.get(
      `${MPESA_CONFIG.baseUrl}/oauth/v1/generate?grant_type=client_credentials`,
      {
        headers: {
          Authorization: `Basic ${auth}`,
        },
      }
    );
    return response.data.access_token;
  } catch (error) {
    console.error('Token generation error:', error.response?.data);
    throw error;
  }
}

// Generate password for STK Push
function generatePassword() {
  const timestamp = new Date()
    .toISOString()
    .replace(/[^0-9]/g, '')
    .slice(0, -3);
  const password = Buffer.from(
    `${MPESA_CONFIG.shortcode}${MPESA_CONFIG.passkey}${timestamp}`
  ).toString('base64');
  return { password, timestamp };
}

// Initiate STK Push
app.post('/api/mpesa/stkpush', async (req, res) => {
  const { phone_number, amount, account_reference, transaction_desc } = req.body;

  try {
    const token = await getAccessToken();
    const { password, timestamp } = generatePassword();

    const response = await axios.post(
      `${MPESA_CONFIG.baseUrl}/mpesa/stkpush/v1/processrequest`,
      {
        BusinessShortCode: MPESA_CONFIG.shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: amount,
        PartyA: phone_number,
        PartyB: MPESA_CONFIG.shortcode,
        PhoneNumber: phone_number,
        CallBackURL: MPESA_CONFIG.callbackUrl,
        AccountReference: account_reference,
        TransactionDesc: transaction_desc,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const checkoutRequestId = response.data.CheckoutRequestID;
    
    // Store initial status
    paymentStatus.set(checkoutRequestId, {
      status: 'pending',
      timestamp: Date.now(),
    });

    res.json({
      success: true,
      checkout_request_id: checkoutRequestId,
      message: 'STK Push sent successfully',
    });
  } catch (error) {
    console.error('STK Push error:', error.response?.data);
    res.status(500).json({
      success: false,
      message: 'Failed to initiate payment',
    });
  }
});

// M-Pesa Callback
app.post('/api/mpesa/callback', (req, res) => {
  const { Body } = req.body;
  const { stkCallback } = Body;

  const checkoutRequestId = stkCallback.CheckoutRequestID;
  const resultCode = stkCallback.ResultCode;

  if (resultCode === 0) {
    // Payment successful
    paymentStatus.set(checkoutRequestId, {
      status: 'completed',
      timestamp: Date.now(),
      data: stkCallback,
    });
  } else {
    // Payment failed
    paymentStatus.set(checkoutRequestId, {
      status: 'failed',
      timestamp: Date.now(),
      message: stkCallback.ResultDesc,
    });
  }

  res.json({ ResultCode: 0, ResultDesc: 'Accepted' });
});

// Verify payment status
app.post('/api/mpesa/verify', (req, res) => {
  const { checkout_request_id } = req.body;

  const status = paymentStatus.get(checkout_request_id);

  if (!status) {
    return res.json({
      success: false,
      status: 'not_found',
    });
  }

  res.json({
    success: true,
    status: status.status,
    data: status.data,
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`M-Pesa backend running on port ${PORT}`);
});
