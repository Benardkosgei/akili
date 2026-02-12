# Akili Architecture 🏗️

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     React Native App                         │
│                      (TypeScript)                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Coach List   │  │ Chat Screen  │  │   Paywall    │     │
│  │   Screen     │→ │              │→ │    Screen    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│         │                  │                  │             │
│         └──────────────────┴──────────────────┘             │
│                          │                                  │
│         ┌────────────────┴────────────────┐                │
│         │                                  │                │
│    ┌────▼─────┐                     ┌─────▼────┐          │
│    │ Services │                     │ Storage  │          │
│    └────┬─────┘                     └──────────┘          │
│         │                                                   │
└─────────┼───────────────────────────────────────────────────┘
          │
    ┌─────┴──────┐
    │            │
┌───▼───┐   ┌───▼────┐   ┌──────────┐
│OpenAI │   │M-Pesa  │   │RevenueCat│
│  API  │   │Backend │   │   API    │
└───────┘   └───┬────┘   └──────────┘
                │
         ┌──────▼──────┐
         │   Daraja    │
         │  M-Pesa API │
         └─────────────┘
```

## Component Architecture

### Frontend (React Native)

```
src/
├── screens/              # UI Screens
│   ├── CoachListScreen   # Coach selection
│   ├── ChatScreen        # AI chat interface
│   ├── PaywallScreen     # Subscription plans
│   └── PaymentScreen     # Payment methods
│
├── services/             # Business Logic
│   ├── ai.ts            # OpenAI integration
│   ├── mpesa.ts         # M-Pesa API client
│   ├── revenueCat.ts    # RevenueCat SDK
│   └── storage.ts       # Local persistence
│
├── config/              # Configuration
│   ├── coaches.ts       # Coach definitions
│   └── constants.ts     # API keys & settings
│
└── types/               # TypeScript types
    └── index.ts
```

### Backend (Node.js + Express)

```
backend/
├── mpesa-backend.js     # M-Pesa integration
├── package.json
└── .env                 # Environment variables
```

## Data Flow

### 1. Chat Flow

```
User Input
    ↓
ChatScreen
    ↓
Check Message Limit (Free tier)
    ↓
AIService.sendMessage()
    ↓
OpenAI API
    ↓
Response
    ↓
Save to AsyncStorage
    ↓
Display to User
```

### 2. Payment Flow (M-Pesa)

```
User Selects Plan
    ↓
PaymentScreen
    ↓
Enter Phone Number
    ↓
MPesaService.initiateSTKPush()
    ↓
Backend: POST /api/mpesa/stkpush
    ↓
Daraja API: STK Push
    ↓
User's Phone: M-Pesa Prompt
    ↓
User Enters PIN
    ↓
Daraja API: Callback
    ↓
Backend: POST /api/mpesa/callback
    ↓
App: Poll /api/mpesa/verify
    ↓
Payment Verified
    ↓
Update Subscription Tier
    ↓
Unlock Premium Features
```

### 3. Payment Flow (RevenueCat)

```
User Selects Plan
    ↓
PaymentScreen
    ↓
RevenueCatService.getOfferings()
    ↓
Show Native Payment Sheet
    ↓
User Completes Purchase
    ↓
RevenueCat Processes Payment
    ↓
Check Entitlements
    ↓
Update Subscription Tier
    ↓
Unlock Premium Features
```

## State Management

### Local State (AsyncStorage)

```typescript
{
  // Chat history per coach
  "chat_history_productivity": {
    coachId: "productivity",
    messages: [...]
  },
  
  // Current coach
  "current_coach": "productivity",
  
  // Subscription tier
  "subscription_tier": "free" | "pro" | "plus",
  
  // Message count (free tier)
  "message_count": 5,
  
  // User context (plus tier)
  "user_context": "User preferences and history..."
}
```

## API Integration

### OpenAI API

```typescript
POST https://api.openai.com/v1/chat/completions
Headers:
  Authorization: Bearer sk-...
  Content-Type: application/json
Body:
  {
    model: "gpt-3.5-turbo",
    messages: [...],
    max_tokens: 150,
    temperature: 0.7
  }
```

### M-Pesa Backend

```typescript
// Initiate Payment
POST /api/mpesa/stkpush
Body: {
  phone_number: "254712345678",
  amount: 500,
  account_reference: "Akili-pro",
  transaction_desc: "Akili pro subscription"
}

// Verify Payment
POST /api/mpesa/verify
Body: {
  checkout_request_id: "ws_CO_..."
}

// Callback (from Daraja)
POST /api/mpesa/callback
Body: {
  Body: {
    stkCallback: {...}
  }
}
```

### RevenueCat SDK

```typescript
// Initialize
Purchases.configure({ apiKey, appUserID })

// Get offerings
const offerings = await Purchases.getOfferings()

// Purchase
const { customerInfo } = await Purchases.purchasePackage(pkg)

// Check entitlements
const tier = await RevenueCatService.getSubscriptionTier()
```

## Security Considerations

### API Keys
- Store in environment variables
- Never commit to git
- Use different keys for dev/prod

### M-Pesa
- Backend validates all requests
- Callback URL uses HTTPS
- Verify payment status server-side

### RevenueCat
- Entitlements checked server-side
- Receipt validation automatic
- Fraud detection built-in

## Scalability

### Current Architecture
- Supports 1K-10K users
- Stateless backend
- Horizontal scaling ready

### Future Improvements
1. **Database**: Add PostgreSQL for user data
2. **Caching**: Redis for payment status
3. **Queue**: Bull for async processing
4. **CDN**: CloudFront for assets
5. **Monitoring**: Sentry + DataDog

## Performance

### Optimization Strategies
1. **Lazy Loading**: Screens loaded on demand
2. **Caching**: Chat history cached locally
3. **Debouncing**: Input debounced 300ms
4. **Pagination**: Messages paginated (50/page)
5. **Image Optimization**: WebP format

### Metrics
- App launch: < 2s
- Screen transition: < 300ms
- AI response: 2-5s
- Payment verification: 5-30s

## Error Handling

### Network Errors
```typescript
try {
  const response = await api.call()
} catch (error) {
  if (error.code === 'NETWORK_ERROR') {
    Alert.alert('No internet connection')
  }
}
```

### Payment Errors
```typescript
// M-Pesa timeout
if (attempts >= maxAttempts) {
  Alert.alert('Payment verification timed out')
}

// RevenueCat cancellation
if (error.userCancelled) {
  // User cancelled, no action needed
}
```

## Testing Strategy

### Unit Tests
- Services (AI, M-Pesa, RevenueCat)
- Utilities (formatPhoneNumber, etc.)

### Integration Tests
- Payment flow end-to-end
- Chat flow with mock AI

### E2E Tests
- User journey: Free → Paywall → Payment → Premium
- Detox or Maestro

## Deployment

### App Deployment
1. Build: `eas build`
2. Submit: `eas submit`
3. Review: App Store / Play Store

### Backend Deployment
1. Deploy to Railway/Heroku
2. Set environment variables
3. Configure callback URL
4. Test with sandbox

## Monitoring

### Metrics to Track
- Active users
- Subscription conversions
- Payment success rate
- AI response time
- Error rates

### Tools
- RevenueCat Dashboard (subscriptions)
- Expo Analytics (app usage)
- Backend logs (payments)
- Sentry (errors)
