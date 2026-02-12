export interface Coach {
  id: string;
  name: string;
  description: string;
  systemPrompt: string;
  isPremium: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ChatSession {
  coachId: string;
  messages: Message[];
}

export type SubscriptionTier = 'free' | 'pro' | 'plus';

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'revenueCat' | 'mpesa';
}
