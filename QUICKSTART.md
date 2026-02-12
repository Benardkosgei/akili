# 🚀 Akili Quick Start (5 Minutes)

## Fastest Way to Run the App

### Step 1: Install & Run (2 minutes)

```bash
cd akili
npm install
npm start
```

Then press:
- **i** for iOS simulator
- **a** for Android emulator  
- **w** for web browser

### Step 2: Configure OpenAI (1 minute)

**Option A: Use .env file (Recommended)**
1. Get API key: https://platform.openai.com/api-keys
2. Edit `.env` file:
```bash
OPENAI_API_KEY=sk-your-key-here
```

**Option B: Edit constants file**
Edit `src/config/constants.ts`:
```typescript
export const OPENAI_API_KEY = 'sk-your-key-here';
```

👉 See [ENV_SETUP.md](ENV_SETUP.md) for detailed instructions

### Step 3: Test the App (2 minutes)

1. ✅ Select "Productivity Coach"
2. ✅ Type: "How do I stay focused?"
3. ✅ Get AI response
4. ✅ Try "Focus Coach" → See paywall
5. ✅ Done!

## That's It! 🎉

The app is now running with:
- ✅ AI chat working
- ✅ Subscription gating active
- ✅ All screens functional

## Optional: M-Pesa Backend (10 minutes)

Only needed if you want to test M-Pesa payments:

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with M-Pesa credentials
npm start
```

Get M-Pesa sandbox credentials from:
https://developer.safaricom.co.ke/

## Demo Without Setup

Want to demo without any API keys? Mock the AI service:

Edit `src/services/ai.ts`:
```typescript
export const AIService = {
  async sendMessage(): Promise<string> {
    return "This is a demo response!";
  },
};
```

## Troubleshooting

**"Network request failed"**
→ Check your OpenAI API key

**"Module not found"**
→ Run `npm install` again

**"Port already in use"**
→ Kill the process: `npx kill-port 8081`

## Next Steps

- 📖 Read [README.md](README.md) for full documentation
- 🎯 Check [DEMO.md](DEMO.md) for demo script
- ✅ Use [HACKATHON_CHECKLIST.md](HACKATHON_CHECKLIST.md) for submission

## Need Help?

Check the docs:
- `README.md` - Complete guide
- `SETUP.md` - Detailed setup
- `ARCHITECTURE.md` - Technical details
- `PROJECT_SUMMARY.md` - Overview

---

**Total time: 5 minutes** ⏱️
**Difficulty: Easy** 😊
**Result: Working AI coaching app** 🧠
