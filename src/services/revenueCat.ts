import Purchases, { PurchasesOffering } from 'react-native-purchases';
import { Platform } from 'react-native';
import { REVENUCAT_API_KEY, ENTITLEMENTS } from '../config/constants';
import { SubscriptionTier } from '../types';

export const RevenueCatService = {
  async initialize(userId: string): Promise<void> {
    try {
      const apiKey = Platform.OS === 'ios' ? REVENUCAT_API_KEY.ios : REVENUCAT_API_KEY.android;
      
      // Skip if no valid API key
      if (!apiKey || apiKey.includes('YOUR_')) {
        console.log('RevenueCat: No API key configured, skipping initialization');
        return;
      }
      
      await Purchases.configure({ apiKey, appUserID: userId });
      console.log('RevenueCat initialized successfully');
    } catch (error) {
      console.log('RevenueCat initialization failed:', error);
      // Don't throw - app should work without RevenueCat
    }
  },

  async getOfferings(): Promise<PurchasesOffering | null> {
    try {
      const offerings = await Purchases.getOfferings();
      return offerings.current;
    } catch (error) {
      console.error('Error fetching offerings:', error);
      return null;
    }
  },

  async purchasePackage(packageToPurchase: any): Promise<boolean> {
    try {
      const { customerInfo } = await Purchases.purchasePackage(packageToPurchase);
      return this.hasActiveSubscription(customerInfo);
    } catch (error: any) {
      if (error.userCancelled) {
        console.log('User cancelled purchase');
      } else {
        console.error('Purchase error:', error);
      }
      return false;
    }
  },

  async restorePurchases(): Promise<boolean> {
    try {
      const customerInfo = await Purchases.restorePurchases();
      return this.hasActiveSubscription(customerInfo);
    } catch (error) {
      console.error('Restore error:', error);
      return false;
    }
  },

  async getSubscriptionTier(): Promise<SubscriptionTier> {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      
      if (customerInfo.entitlements.active[ENTITLEMENTS.PLUS]) {
        return 'plus';
      }
      if (customerInfo.entitlements.active[ENTITLEMENTS.PRO]) {
        return 'pro';
      }
      return 'free';
    } catch (error) {
      console.error('Error getting subscription tier:', error);
      return 'free';
    }
  },

  hasActiveSubscription(customerInfo: any): boolean {
    return (
      customerInfo.entitlements.active[ENTITLEMENTS.PRO] !== undefined ||
      customerInfo.entitlements.active[ENTITLEMENTS.PLUS] !== undefined
    );
  },
};
