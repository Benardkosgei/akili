# Akili 🧠 - AI Coaching App

Minimalist AI coaching app with RevenueCat subscription gating and M-Pesa payment integration for Kenya.

## Features

✅ Multiple AI coaches (Productivity, Focus, Creative Clarity)
✅ Chat interface with AI responses
✅ RevenueCat subscription management
✅ M-Pesa STK Push payment
✅ Three-tier subscription model (Free, Pro, Plus)
✅ Persistent chat history
✅ Message limits for free tier
✅ Memory across sessions (Plus tier)

## Tech Stack

- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Navigation**: React Navigation
- **Payments**: RevenueCat + M-Pesa
- **Storage**: AsyncStorage
- **AI**: OpenAI API

## Setup

### 1. Install Dependencies

```bash
cd akili
npm install
```

### 2. Configure API Keys

Edit `src/config/constants.ts`:

```typescript
export const REVENUCAT_API_KEY = {
  ios: 'YOUR_IOS_KEY',
  android: 'YOUR_ANDROID_KEY',
};

export const MPESA_BACKEND_URL = 'https://your-backend.com/api';
export const OPENAI_API_KEY = 'YOUR_OPENAI_KEY';
```

### 3. Setup M-Pesa Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your M-Pesa credentials
npm start
```

Get M-Pesa credentials from [Safaricom Daraja Portal](https://developer.safaricom.co.ke/)

### 4. Setup RevenueCat

1. Create account at [RevenueCat](https://www.revenuecat.com/)
2. Create products:
   - `pro` - KES 500/month
   - `plus` - KES 1000/month
3. Create entitlements:
   - `pro` - Attach to pro product
   - `plus` - Attach to plus product
4. Copy API keys to `constants.ts`

### 5. Run the App

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Project Structure

```
akili/
├── src/
│   ├── config/
│   │   ├── coaches.ts          # Coach definitions
│   │   └── constants.ts        # API keys & config
│   ├── screens/
│   │   ├── CoachListScreen.tsx # Coach selection
│   │   ├── ChatScreen.tsx      # AI chat interface
│   │   ├── PaywallScreen.tsx   # Subscription plans
│   │   └── PaymentScreen.tsx   # Payment methods
│   ├── services/
│   │   ├── ai.ts               # OpenAI integration
│   │   ├── mpesa.ts            # M-Pesa API
│   │   ├── revenueCat.ts       # RevenueCat SDK
│   │   └── storage.ts          # AsyncStorage
│   └── types/
│       └── index.ts            # TypeScript types
├── backend/
│   ├── mpesa-backend.js        # M-Pesa backend
│   ├── package.json
│   └── .env.example
└── App.tsx                     # Main app entry
```

## Subscription Tiers

### Free
- 1 coach (Productivity)
- 10 messages limit
- Basic features

### Pro (KES 500/month)
- All 3 coaches
- Unlimited messages
- Priority support

### Plus (KES 1000/month)
- Everything in Pro
- Memory across sessions
- Export chat history
- Advanced insights

## Payment Flow

### M-Pesa
1. User selects M-Pesa payment
2. Enters phone number
3. App sends request to backend
4. Backend initiates STK Push
5. User enters PIN on phone
6. Backend receives callback
7. App verifies payment
8. Subscription activated

### RevenueCat
1. User selects Card/App Store
2. App shows native payment sheet
3. User completes purchase
4. RevenueCat handles subscription
5. App checks entitlements
6. Subscription activated

## Demo Script

1. **Open app** → Shows coach list
2. **Select free coach** → Opens chat
3. **Send message** → AI responds
4. **Try premium coach** → Shows paywall
5. **Select Pro plan** → Payment screen
6. **Choose M-Pesa** → Enter phone
7. **Complete payment** → STK Push prompt
8. **Enter PIN** → Payment verified
9. **Access unlocked** → All coaches available

## Backend Deployment

Deploy the M-Pesa backend to:
- Heroku
- Railway
- DigitalOcean
- AWS Lambda

Ensure callback URL is publicly accessible.

## Environment Variables

### App
- `REVENUCAT_API_KEY` - RevenueCat keys
- `MPESA_BACKEND_URL` - Backend URL
- `OPENAI_API_KEY` - OpenAI key

### Backend
- `MPESA_CONSUMER_KEY` - Daraja consumer key
- `MPESA_CONSUMER_SECRET` - Daraja consumer secret
- `MPESA_SHORTCODE` - Business shortcode
- `MPESA_PASSKEY` - Lipa Na M-Pesa passkey
- `MPESA_CALLBACK_URL` - Callback URL

## Testing

### Test M-Pesa (Sandbox)
Use Safaricom test credentials:
- Shortcode: 174379
- Phone: 254708374149
- PIN: Any 4 digits

### Test RevenueCat
Use sandbox mode in RevenueCat dashboard

## Production Checklist

- [ ] Replace sandbox M-Pesa credentials with production
- [ ] Update RevenueCat to production mode
- [ ] Add proper error handling
- [ ] Implement analytics (Firebase)
- [ ] Add crash reporting (Sentry)
- [ ] Test on real devices
- [ ] Submit to App Store / Play Store
- [ ] Deploy backend with SSL
- [ ] Setup monitoring

## License

MIT
