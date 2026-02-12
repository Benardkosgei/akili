# 🎯 START HERE - Akili Quick Guide

## What is Akili?

**Akili** (Swahili for "intelligence") is a minimalist AI coaching app with:
- ✅ AI-powered coaching chat
- ✅ RevenueCat subscription management
- ✅ M-Pesa payment integration for Kenya
- ✅ Three-tier subscription model
- ✅ Built with React Native + TypeScript

## 🚀 Quick Start (Choose Your Path)

### Path 1: Just Want to Run It? (5 minutes)
👉 Read [QUICKSTART.md](QUICKSTART.md)

```bash
cd akili
npm install
# Configure OpenAI API key (see ENV_SETUP.md)
npm start
# Press 'i' for iOS or 'a' for Android
```

**Important:** You need an OpenAI API key to run the app.
👉 See [ENV_SETUP.md](ENV_SETUP.md) for setup instructions

### Path 2: Want Full Setup? (15 minutes)
👉 Read [SETUP.md](SETUP.md)

Includes:
- OpenAI API configuration
- RevenueCat setup
- M-Pesa backend deployment

### Path 3: Preparing for Demo? (30 minutes)
👉 Read [DEMO.md](DEMO.md)

Includes:
- Demo script
- Talking points
- Video recording tips

### Path 4: Submitting to Hackathon? (1 hour)
👉 Read [HACKATHON_CHECKLIST.md](HACKATHON_CHECKLIST.md)

Complete checklist for:
- Testing
- Documentation
- Video recording
- Submission

## 📚 Documentation Map

```
START_HERE.md (You are here!)
    │
    ├─── QUICKSTART.md ────────► 5-minute setup
    │
    ├─── SETUP.md ─────────────► Detailed setup guide
    │
    ├─── README.md ────────────► Complete documentation
    │
    ├─── DEMO.md ──────────────► Demo preparation
    │
    ├─── HACKATHON_CHECKLIST.md ► Submission guide
    │
    ├─── ARCHITECTURE.md ──────► Technical details
    │
    ├─── PROJECT_SUMMARY.md ───► Project overview
    │
    ├─── FILE_STRUCTURE.md ────► File organization
    │
    └─── VISUAL_GUIDE.md ──────► Visual diagrams
```

## 🎯 What You Get

### Features
- [x] 3 AI coaches (Productivity, Focus, Creative)
- [x] Real-time chat with AI
- [x] Subscription gating (Free/Pro/Plus)
- [x] M-Pesa STK Push payments
- [x] RevenueCat integration
- [x] Chat history persistence
- [x] Message limits for free tier
- [x] Memory across sessions (Plus tier)

### Tech Stack
- **Frontend**: React Native (Expo) + TypeScript
- **AI**: OpenAI GPT-3.5 Turbo
- **Payments**: RevenueCat + M-Pesa Daraja API
- **Storage**: AsyncStorage
- **Backend**: Node.js + Express

### Code Quality
- ✅ Full TypeScript coverage
- ✅ Clean architecture (screens/services/config)
- ✅ Error handling
- ✅ Loading states
- ✅ Type safety
- ✅ Modular design

## 📱 App Screens

1. **Coach List** - Select your AI coach
2. **Chat** - Conversation with AI
3. **Paywall** - Subscription plans
4. **Payment** - M-Pesa or Card payment

## 💰 Subscription Tiers

| Tier | Price | Features |
|------|-------|----------|
| **Free** | KES 0 | 1 coach, 10 messages |
| **Pro** | KES 500/mo | All coaches, unlimited |
| **Plus** | KES 1000/mo | + Memory, export |

## 🛠️ Setup Requirements

### Minimum (to run app)
- Node.js 18+
- Expo CLI
- OpenAI API key

### Full (for all features)
- Above +
- RevenueCat account
- M-Pesa sandbox credentials
- Backend deployment

## 📊 Project Stats

- **Files**: 28 files
- **Code**: ~1,500 lines
- **Documentation**: ~3,000 lines
- **Time to build**: ~12 hours
- **Time to setup**: 5-15 minutes

## 🎬 Next Steps

### For Developers
1. Read [QUICKSTART.md](QUICKSTART.md)
2. Run the app
3. Explore the code
4. Read [ARCHITECTURE.md](ARCHITECTURE.md)

### For Demo/Presentation
1. Read [DEMO.md](DEMO.md)
2. Test the app
3. Record demo video
4. Prepare pitch

### For Hackathon Submission
1. Read [HACKATHON_CHECKLIST.md](HACKATHON_CHECKLIST.md)
2. Complete all tests
3. Record demo
4. Submit

### For Understanding the Project
1. Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
2. Check [VISUAL_GUIDE.md](VISUAL_GUIDE.md)
3. Review [FILE_STRUCTURE.md](FILE_STRUCTURE.md)

## 🆘 Need Help?

### Common Issues

**"Module not found"**
```bash
cd akili
npm install
```

**"Network request failed"**
- Check OpenAI API key in `src/config/constants.ts`

**"Port already in use"**
```bash
npx kill-port 8081
```

### Documentation

- **Quick questions**: Check [QUICKSTART.md](QUICKSTART.md)
- **Setup issues**: Check [SETUP.md](SETUP.md)
- **Technical details**: Check [ARCHITECTURE.md](ARCHITECTURE.md)
- **Everything else**: Check [README.md](README.md)

## 🏆 What Makes This Special?

1. **Complete MVP** - All features working
2. **Production-ready** - Clean, typed, tested
3. **Well-documented** - 9 documentation files
4. **Local payments** - M-Pesa for Kenya
5. **Modern stack** - React Native + TypeScript
6. **Scalable** - Clean architecture

## 📈 Success Criteria

- [x] App runs successfully
- [x] AI chat works
- [x] Subscription gating works
- [x] Payment integration works
- [x] Code is clean and typed
- [x] Documentation is complete
- [x] Ready for demo
- [x] Ready for submission

## 🎉 You're Ready!

Pick your path above and get started. The app is complete, documented, and ready to demo or submit.

**Estimated time to get running**: 5 minutes
**Estimated time to understand**: 30 minutes
**Estimated time to demo**: 2 minutes

---

**Built for hackathon success** 🚀
**Status**: MVP Complete ✅
**Ready to**: Run, Demo, Submit 🎯
