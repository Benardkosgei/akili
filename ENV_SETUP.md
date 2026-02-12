# Environment Variables Setup Guide 🔐

## Quick Setup (Minimum Required)

### 1. Configure OpenAI API Key (Required)

Edit `akili/.env`:
```bash
OPENAI_API_KEY=sk-your-actual-key-here
```

**Get your key:**
1. Go to https://platform.openai.com/api-keys
2. Sign in or create account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)
5. Paste into `.env` file

**Or update directly in code:**
Edit `src/config/constants.ts`:
```typescript
export const OPENAI_API_KEY = 'sk-your-actual-key-here';
```

## Optional Setup

### 2. RevenueCat (Optional - for subscriptions)

Edit `akili/.env`:
```bash
REVENUCAT_IOS_KEY=appl_your_key_here
REVENUCAT_ANDROID_KEY=goog_your_key_here
```

**Get your keys:**
1. Sign up at https://www.revenuecat.com/
2. Create a new app
3. Go to API Keys section
4. Copy iOS and Android keys
5. Paste into `.env` file

**Or update directly in code:**
Edit `src/config/constants.ts`:
```typescript
export const REVENUCAT_API_KEY = {
  ios: 'appl_your_key_here',
  android: 'goog_your_key_here',
};
```

### 3. M-Pesa Backend (Optional - for payments)

Edit `akili/backend/.env`:
```bash
MPESA_CONSUMER_KEY=your_consumer_key
MPESA_CONSUMER_SECRET=your_consumer_secret
MPESA_SHORTCODE=174379
MPESA_PASSKEY=bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919
MPESA_CALLBACK_URL=https://your-domain.com/api/mpesa/callback
```

**Get M-Pesa credentials:**
1. Go to https://developer.safaricom.co.ke/
2. Sign up and create an app
3. Get Consumer Key and Consumer Secret
4. Use sandbox credentials for testing:
   - Shortcode: `174379`
   - Passkey: `bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919`

## Testing Without API Keys

### Option 1: Mock AI Responses

Edit `src/services/ai.ts`:
```typescript
export const AIService = {
  async sendMessage(): Promise<string> {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return "This is a demo response. Configure OpenAI API key for real responses.";
  },
};
```

### Option 2: Skip Payment Features

Just test the free tier:
- Use only the Productivity Coach (free)
- Don't try premium coaches
- Don't test payment flows

## Environment File Locations

```
akili/
├── .env                    # Main app environment variables
└── backend/
    └── .env                # Backend environment variables
```

## Security Notes

⚠️ **Important:**
- Never commit `.env` files to git
- Keep API keys secret
- Use different keys for development and production
- Rotate keys regularly

✅ **Already configured:**
- `.env` files are in `.gitignore`
- Safe to add your keys locally

## Verification

### Check if OpenAI key works:
```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

### Check if backend is running:
```bash
curl http://localhost:3000/api/health
```

## Quick Reference

| Variable | Required | Where to Get |
|----------|----------|--------------|
| `OPENAI_API_KEY` | ✅ Yes | https://platform.openai.com/api-keys |
| `REVENUCAT_*_KEY` | ❌ No | https://www.revenuecat.com/ |
| `MPESA_*` | ❌ No | https://developer.safaricom.co.ke/ |

## Next Steps

1. ✅ Add OpenAI API key to `.env`
2. ✅ Run `npm start` in `akili/` folder
3. ✅ Test the app
4. (Optional) Configure RevenueCat
5. (Optional) Setup M-Pesa backend

## Troubleshooting

**"Network request failed"**
→ Check your OpenAI API key is correct

**"Invalid API key"**
→ Make sure key starts with `sk-` and has no spaces

**"Rate limit exceeded"**
→ You've hit OpenAI's free tier limit, upgrade or wait

**Backend not connecting**
→ Make sure backend is running: `cd backend && npm start`

## Alternative: Use Constants File

If you prefer not to use `.env` files, you can directly edit:

`src/config/constants.ts`:
```typescript
export const REVENUCAT_API_KEY = {
  ios: 'YOUR_IOS_KEY',
  android: 'YOUR_ANDROID_KEY',
};

export const MPESA_BACKEND_URL = 'http://localhost:3000/api';

export const OPENAI_API_KEY = 'sk-YOUR_KEY_HERE';
```

This is simpler but less secure for production.
