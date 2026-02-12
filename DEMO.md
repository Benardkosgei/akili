# Akili Demo Script 🎯

## 1-Minute Pitch

"Akili is an AI coaching app that helps you stay productive and focused. We've integrated RevenueCat for seamless subscriptions and M-Pesa for local payments in Kenya."

## Demo Flow (2 minutes)

### Opening (10 seconds)
- Open app → Clean, minimalist interface
- "This is Akili - your personal AI coach"

### Free Tier Demo (30 seconds)
1. Show coach list
2. Select "Productivity Coach" (free)
3. Ask: "How do I stay focused while working from home?"
4. Show AI response
5. "Free users get 10 messages with the productivity coach"

### Premium Feature Gating (20 seconds)
1. Try to select "Focus Coach" (premium)
2. Paywall appears
3. "Premium coaches require a subscription"
4. Show two tiers: Pro (KES 500) and Plus (KES 1000)

### M-Pesa Integration (40 seconds)
1. Select Pro plan
2. Payment screen shows two options:
   - M-Pesa (local payment)
   - Card / App Store (international)
3. Choose M-Pesa
4. Enter phone number: 0712345678
5. "User receives STK Push on their phone"
6. "They enter their M-Pesa PIN"
7. Show payment verification
8. "Subscription activated!"

### Premium Features (20 seconds)
1. Now access all coaches
2. Show unlimited messaging
3. Plus tier includes memory across sessions
4. "All managed through RevenueCat"

## Key Technical Points

### RevenueCat Integration
- Handles subscription lifecycle
- Cross-platform entitlements
- Automatic renewal management
- Analytics dashboard

### M-Pesa Integration
- STK Push for seamless payments
- Real-time payment verification
- Webhook callbacks
- Fallback to card payments

### AI Coaching
- OpenAI GPT-3.5 Turbo
- Custom system prompts per coach
- Context-aware responses
- Memory for Plus tier

## Architecture Highlights

```
Frontend (React Native)
    ↓
RevenueCat SDK ← → RevenueCat API
    ↓
Backend (Node.js)
    ↓
M-Pesa Daraja API
```

## Value Proposition

1. **For Users**
   - Affordable AI coaching
   - Local payment options
   - Simple, focused experience

2. **For Business**
   - RevenueCat handles complexity
   - M-Pesa reaches 30M+ Kenyans
   - Scalable architecture

3. **For Developers**
   - Clean TypeScript codebase
   - Modular architecture
   - Easy to extend

## Questions to Anticipate

**Q: Why M-Pesa?**
A: 30M+ users in Kenya, preferred payment method, instant confirmation

**Q: Why RevenueCat?**
A: Handles subscription complexity, cross-platform, built-in analytics

**Q: How do you prevent abuse?**
A: Message limits, server-side verification, RevenueCat entitlements

**Q: What's the business model?**
A: Freemium - free tier drives adoption, premium unlocks value

## Next Steps

If building further:
1. Add more coaches (Health, Finance, Career)
2. Implement chat export (Plus feature)
3. Add analytics dashboard
4. Build web version
5. Expand to other African markets (Airtel Money, etc.)

## Submission Materials

- ✅ GitHub repo with clean README
- ✅ 2-minute demo video
- ✅ Architecture diagram
- ✅ Clear setup instructions
- ✅ Working M-Pesa integration
- ✅ RevenueCat configuration guide
