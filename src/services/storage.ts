import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChatSession, SubscriptionTier } from '../types';

const KEYS = {
  CHAT_HISTORY: 'chat_history',
  CURRENT_COACH: 'current_coach',
  SUBSCRIPTION: 'subscription_tier',
  MESSAGE_COUNT: 'message_count',
  USER_CONTEXT: 'user_context',
};

export const StorageService = {
  // Chat history
  async saveChatSession(coachId: string, session: ChatSession): Promise<void> {
    const key = `${KEYS.CHAT_HISTORY}_${coachId}`;
    await AsyncStorage.setItem(key, JSON.stringify(session));
  },

  async getChatSession(coachId: string): Promise<ChatSession | null> {
    const key = `${KEYS.CHAT_HISTORY}_${coachId}`;
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  },

  // Current coach
  async setCurrentCoach(coachId: string): Promise<void> {
    await AsyncStorage.setItem(KEYS.CURRENT_COACH, coachId);
  },

  async getCurrentCoach(): Promise<string | null> {
    return await AsyncStorage.getItem(KEYS.CURRENT_COACH);
  },

  // Subscription
  async setSubscriptionTier(tier: SubscriptionTier): Promise<void> {
    await AsyncStorage.setItem(KEYS.SUBSCRIPTION, tier);
  },

  async getSubscriptionTier(): Promise<SubscriptionTier> {
    const tier = await AsyncStorage.getItem(KEYS.SUBSCRIPTION);
    return (tier as SubscriptionTier) || 'free';
  },

  // Message count
  async incrementMessageCount(): Promise<number> {
    const count = await this.getMessageCount();
    const newCount = count + 1;
    await AsyncStorage.setItem(KEYS.MESSAGE_COUNT, String(newCount));
    return newCount;
  },

  async getMessageCount(): Promise<number> {
    try {
      const count = await AsyncStorage.getItem(KEYS.MESSAGE_COUNT);
      return count ? parseInt(String(count), 10) : 0;
    } catch (error) {
      console.error('Error getting message count:', error);
      return 0;
    }
  },

  async resetMessageCount(): Promise<void> {
    await AsyncStorage.setItem(KEYS.MESSAGE_COUNT, '0');
  },

  // User context (for Plus tier memory)
  async saveUserContext(context: string): Promise<void> {
    await AsyncStorage.setItem(KEYS.USER_CONTEXT, context);
  },

  async getUserContext(): Promise<string | null> {
    return await AsyncStorage.getItem(KEYS.USER_CONTEXT);
  },
};
