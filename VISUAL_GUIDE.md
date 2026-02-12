# Akili Visual Guide 🎨

## App Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER JOURNEY                             │
└─────────────────────────────────────────────────────────────────┘

    📱 App Launch
         │
         ▼
    ┌─────────────┐
    │ Coach List  │ ◄─── Shows 3 coaches
    │   Screen    │      (1 free, 2 premium)
    └──────┬──────┘
           │
           ├─── Select Free Coach ──────┐
           │                            │
           └─── Select Premium Coach    │
                      │                 │
                      ▼                 ▼
                 ┌──────────┐      ┌──────────┐
                 │ Paywall  │      │   Chat   │
                 │  Screen  │      │  Screen  │
                 └────┬─────┘      └────┬─────┘
                      │                 │
                      ▼                 │
                 ┌──────────┐           │
                 │ Payment  │           │
                 │  Screen  │           │
                 └────┬─────┘           │
                      │                 │
                      ├─ M-Pesa ────────┤
                      │                 │
                      ├─ RevenueCat ────┤
                      │                 │
                      ▼                 ▼
                 Subscription      AI Response
                   Unlocked         Displayed
```

## Screen Layouts

### 1. Coach List Screen
```
┌─────────────────────────────┐
│  Akili 🧠                   │
│  Choose your coach          │
├─────────────────────────────┤
│                             │
│  ┌───────────────────────┐ │
│  │ Productivity Coach    │ │
│  │ Get things done...    │ │
│  └───────────────────────┘ │
│                             │
│  ┌───────────────────────┐ │
│  │ Focus Coach      [PRO]│ │
│  │ Deep work...          │ │
│  └───────────────────────┘ │
│                             │
│  ┌───────────────────────┐ │
│  │ Creative Coach   [PRO]│ │
│  │ Unlock creativity...  │ │
│  └───────────────────────┘ │
│                             │
│  [ Upgrade to Pro ]         │
└─────────────────────────────┘
```

### 2. Chat Screen
```
┌─────────────────────────────┐
│  ← Productivity Coach       │
├─────────────────────────────┤
│                             │
│  ┌─────────────────────┐   │
│  │ How do I stay      │   │
│  │ focused?           │   │
│  └─────────────────────┘   │
│                             │
│   ┌─────────────────────┐  │
│   │ Try the Pomodoro   │  │
│   │ technique...       │  │
│   └─────────────────────┘  │
│                             │
├─────────────────────────────┤
│ [Type message...] [Send]    │
└─────────────────────────────┘
```

### 3. Paywall Screen
```
┌─────────────────────────────┐
│  Unlock Your Full Potential │
│  Choose a plan              │
├─────────────────────────────┤
│                             │
│  ┌───────────────────────┐ │
│  │ Pro                   │ │
│  │ KES 500/mo            │ │
│  │                       │ │
│  │ ✓ All coaches         │ │
│  │ ✓ Unlimited messages  │ │
│  │ ✓ Priority support    │ │
│  │                       │ │
│  │   [ Select Pro ]      │ │
│  └───────────────────────┘ │
│                             │
│  ┌───────────────────────┐ │
│  │ Plus    [BEST VALUE]  │ │
│  │ KES 1000/mo           │ │
│  │                       │ │
│  │ ✓ Everything in Pro   │ │
│  │ ✓ Memory              │ │
│  │ ✓ Export history      │ │
│  │                       │ │
│  │   [ Select Plus ]     │ │
│  └───────────────────────┘ │
│                             │
│  Continue with Free         │
└─────────────────────────────┘
```

### 4. Payment Screen
```
┌─────────────────────────────┐
│  Complete Payment           │
│  KES 500/month              │
├─────────────────────────────┤
│                             │
│  [ M-Pesa ] [ Card/Store ]  │
│                             │
│  Phone Number               │
│  ┌─────────────────────┐   │
│  │ 0712345678         │   │
│  └─────────────────────┘   │
│                             │
│  Enter M-Pesa registered    │
│  number                     │
│                             │
│  [ Pay with M-Pesa ]        │
│                             │
└─────────────────────────────┘
```

## Data Flow

### Chat Flow
```
User Input
    │
    ▼
┌─────────────┐
│ ChatScreen  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Check Limit │ ◄─── Free: 10 messages
└──────┬──────┘      Pro/Plus: Unlimited
       │
       ▼
┌─────────────┐
│ AI Service  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ OpenAI API  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Response   │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Storage   │ ◄─── Save to AsyncStorage
└──────┬──────┘
       │
       ▼
   Display
```

### M-Pesa Payment Flow
```
User Enters Phone
       │
       ▼
┌──────────────┐
│ PaymentScreen│
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ MPesaService │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Backend    │ ◄─── POST /api/mpesa/stkpush
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Daraja API   │ ◄─── Safaricom M-Pesa
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ User's Phone │ ◄─── STK Push prompt
└──────┬───────┘
       │
       ▼
   User Enters PIN
       │
       ▼
┌──────────────┐
│   Callback   │ ◄─── POST /api/mpesa/callback
└──────┬───────┘
       │
       ▼
┌──────────────┐
│    Verify    │ ◄─── Poll /api/mpesa/verify
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Unlock     │ ◄─── Update subscription tier
└──────────────┘
```

## Architecture Layers

```
┌─────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐│
│  │ Coach    │  │   Chat   │  │ Paywall  │  │ Payment ││
│  │ List     │  │  Screen  │  │  Screen  │  │ Screen  ││
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘│
└─────────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────────┐
│                     SERVICE LAYER                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐│
│  │    AI    │  │  M-Pesa  │  │ Revenue  │  │ Storage ││
│  │ Service  │  │ Service  │  │   Cat    │  │ Service ││
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘│
└─────────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────────┐
│                       API LAYER                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐│
│  │ OpenAI   │  │  M-Pesa  │  │ Revenue  │  │  Async  ││
│  │   API    │  │ Backend  │  │Cat API   │  │ Storage ││
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘│
└─────────────────────────────────────────────────────────┘
```

## Subscription Tiers

```
┌─────────────┬─────────────┬─────────────┐
│    FREE     │     PRO     │    PLUS     │
├─────────────┼─────────────┼─────────────┤
│ 1 Coach     │ 3 Coaches   │ 3 Coaches   │
│ 10 Messages │ Unlimited   │ Unlimited   │
│ Basic       │ Priority    │ Priority    │
│             │ Support     │ Support     │
│             │             │ Memory      │
│             │             │ Export      │
├─────────────┼─────────────┼─────────────┤
│   FREE      │ KES 500/mo  │ KES 1000/mo │
└─────────────┴─────────────┴─────────────┘
```

## Technology Stack

```
┌─────────────────────────────────────────┐
│           FRONTEND                      │
│  ┌─────────────────────────────────┐   │
│  │ React Native (Expo)             │   │
│  │ TypeScript                      │   │
│  │ React Navigation                │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│           SERVICES                      │
│  ┌─────────────────────────────────┐   │
│  │ RevenueCat SDK                  │   │
│  │ AsyncStorage                    │   │
│  │ Axios                           │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│           BACKEND                       │
│  ┌─────────────────────────────────┐   │
│  │ Node.js + Express               │   │
│  │ M-Pesa Daraja API               │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│           EXTERNAL APIs                 │
│  ┌─────────────────────────────────┐   │
│  │ OpenAI API                      │   │
│  │ RevenueCat API                  │   │
│  │ Safaricom Daraja                │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## File Organization

```
akili/
│
├── 📱 Frontend
│   ├── screens/     ← UI Components
│   ├── services/    ← Business Logic
│   ├── config/      ← Configuration
│   └── types/       ← TypeScript Types
│
├── 🖥️ Backend
│   └── mpesa-backend.js
│
└── 📚 Docs
    ├── README.md
    ├── QUICKSTART.md
    ├── SETUP.md
    ├── DEMO.md
    ├── ARCHITECTURE.md
    ├── HACKATHON_CHECKLIST.md
    ├── PROJECT_SUMMARY.md
    ├── FILE_STRUCTURE.md
    └── VISUAL_GUIDE.md
```

## Development Workflow

```
1. Setup
   ├── npm install
   └── Configure API keys

2. Development
   ├── npm start
   ├── Edit code
   └── Hot reload

3. Testing
   ├── Test free tier
   ├── Test paywall
   └── Test payments

4. Demo
   ├── Record video
   ├── Prepare pitch
   └── Submit

5. Deploy
   ├── Build app
   ├── Deploy backend
   └── Submit to stores
```

## Quick Reference

### Commands
```bash
npm start          # Start Expo
npm run ios        # Run on iOS
npm run android    # Run on Android
cd backend && npm start  # Start backend
```

### URLs
```
App:      http://localhost:8081
Backend:  http://localhost:3000
Docs:     ./README.md
```

### API Keys Needed
```
✓ OpenAI API Key      (Required)
✓ RevenueCat Keys     (Optional)
✓ M-Pesa Credentials  (Optional)
```

## Success Metrics

```
┌─────────────────────────────────────┐
│  MVP Complete ✅                    │
├─────────────────────────────────────┤
│  ✓ 4 Screens                        │
│  ✓ 4 Services                       │
│  ✓ AI Integration                   │
│  ✓ Payment Integration              │
│  ✓ Subscription Gating              │
│  ✓ Local Persistence                │
│  ✓ Complete Documentation           │
└─────────────────────────────────────┘
```

---

**Ready to demo!** 🚀
