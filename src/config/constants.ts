export const REVENUCAT_API_KEY = {
  ios: 'test_PPPQcbNePEfMVgKvbzSzPBfZQqT',
  android: 'test_PPPQcbNePEfMVgKvbzSzPBfZQqT',
};

// src/config/constants.ts
export const MPESA_BACKEND_URL = 'http://192.168.0.10:3000/api'; // replace with your machine IP

/**
 * AI provider configuration
 *
 * Supported values:
 * - 'openai'  → use OpenAI Chat Completions API
 * - 'github'  → use GitHub Models inference API at https://models.github.ai/inference
 */
export const AI_PROVIDER: 'openai' | 'github' = 'github';

// NOTE: For local demos you can hardcode keys here, but in real apps prefer .env
export const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
export const GITHUB_MODELS_API_KEY = process.env.EXPO_PUBLIC_GITHUB_MODELS_API_KEY;
export const SUBSCRIPTION_TIERS = {
  free: {
    name: 'Free',
    messageLimit: 10,
    coaches: ['productivity'],
  },
  pro: {
    name: 'Pro',
    messageLimit: -1, // unlimited
    coaches: ['productivity', 'focus', 'creative'],
    price: 500, // KES
  },
  plus: {
    name: 'Plus',
    messageLimit: -1,
    coaches: ['productivity', 'focus', 'creative'],
    hasMemory: true,
    price: 1000, // KES
  },
};

export const ENTITLEMENTS = {
  PRO: 'pro',
  PLUS: 'plus',
};
