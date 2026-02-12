import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MPesaService } from '../services/mpesa';
import { RevenueCatService } from '../services/revenueCat';
import { StorageService } from '../services/storage';
import { SUBSCRIPTION_TIERS } from '../config/constants';

export default function PaymentScreen({ route, navigation }: any) {
  const { tier } = route.params;
  const [paymentMethod, setPaymentMethod] = useState<'revenueCat' | 'mpesa'>('mpesa');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const amount = tier === 'pro' ? SUBSCRIPTION_TIERS.pro.price : SUBSCRIPTION_TIERS.plus.price;

  const handleMPesaPayment = async () => {
    if (!phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }

    setLoading(true);
    try {
      const formattedPhone = MPesaService.formatPhoneNumber(phoneNumber);
      const response = await MPesaService.initiateSTKPush({
        phoneNumber: formattedPhone,
        amount,
        accountReference: `Akili-${tier}`,
        transactionDesc: `Akili ${tier} subscription`,
      });

      if (response.success && response.checkoutRequestId) {
        Alert.alert(
          'Payment Initiated',
          'Please check your phone and enter your M-Pesa PIN',
          [
            {
              text: 'OK',
              onPress: () => pollPaymentStatus(response.checkoutRequestId!),
            },
          ]
        );
      } else {
        Alert.alert('Error', response.message || 'Payment failed');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to initiate payment');
    } finally {
      setLoading(false);
    }
  };

  const pollPaymentStatus = async (checkoutRequestId: string) => {
    setLoading(true);
    let attempts = 0;
    const maxAttempts = 20;

    const interval = setInterval(async () => {
      attempts++;
      const verified = await MPesaService.verifyPayment(checkoutRequestId);

      if (verified) {
        clearInterval(interval);
        await handlePaymentSuccess();
      } else if (attempts >= maxAttempts) {
        clearInterval(interval);
        setLoading(false);
        Alert.alert('Timeout', 'Payment verification timed out. Please try again.');
      }
    }, 3000);
  };

  const handleRevenueCatPayment = async () => {
    setLoading(true);
    try {
      const offerings = await RevenueCatService.getOfferings();
      if (!offerings) {
        Alert.alert('Error', 'No subscription packages available');
        return;
      }

      // Find the appropriate package
      const packageToPurchase = offerings.availablePackages.find(
        (pkg) => pkg.identifier === tier
      );

      if (!packageToPurchase) {
        Alert.alert('Error', 'Subscription package not found');
        return;
      }

      const success = await RevenueCatService.purchasePackage(packageToPurchase);
      if (success) {
        await handlePaymentSuccess();
      }
    } catch (error) {
      Alert.alert('Error', 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = async () => {
    await StorageService.setSubscriptionTier(tier);
    await StorageService.resetMessageCount();

    Alert.alert('Success!', `You are now subscribed to ${tier}`, [
      {
        text: 'OK',
        onPress: () => navigation.navigate('CoachList'),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
       <View style={{ flex: 1,paddingBottom: 40 }}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Complete Payment</Text>
          <Text style={styles.amount}>KES {amount}/month</Text>

          {/* Payment Method Selection */}
          <View style={styles.methodContainer}>
            <TouchableOpacity
              style={[
                styles.methodButton,
                paymentMethod === 'mpesa' && styles.methodButtonActive,
              ]}
              onPress={() => setPaymentMethod('mpesa')}
            >
              <Text
                style={[
                  styles.methodText,
                  paymentMethod === 'mpesa' && styles.methodTextActive,
                ]}
              >
                M-Pesa
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.methodButton,
                paymentMethod === 'revenueCat' && styles.methodButtonActive,
              ]}
              onPress={() => setPaymentMethod('revenueCat')}
            >
              <Text
                style={[
                  styles.methodText,
                  paymentMethod === 'revenueCat' && styles.methodTextActive,
                ]}
              >
                Card / App Store
              </Text>
            </TouchableOpacity>
          </View>

          {/* M-Pesa Form */}
          {paymentMethod === 'mpesa' && (
            <View style={styles.form}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                placeholder="0712345678"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                editable={!loading}
              />
              <Text style={styles.hint}>Enter your M-Pesa registered number</Text>

              <TouchableOpacity
                style={[styles.payButton, loading && styles.payButtonDisabled]}
                onPress={handleMPesaPayment}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.payButtonText}>Pay with M-Pesa</Text>
                )}
              </TouchableOpacity>
            </View>
          )}

          {/* RevenueCat Payment */}
          {paymentMethod === 'revenueCat' && (
            <View style={styles.form}>
              <TouchableOpacity
                style={[styles.payButton, loading && styles.payButtonDisabled]}
                onPress={handleRevenueCatPayment}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.payButtonText}>Continue to Payment</Text>
                )}
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    flexGrow: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  amount: {
    fontSize: 24,
    color: '#6366f1',
    fontWeight: '600',
    marginBottom: 32,
  },
  methodContainer: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  methodButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e5e5',
    alignItems: 'center',
  },
  methodButtonActive: {
    borderColor: '#6366f1',
    backgroundColor: '#f0f0ff',
  },
  methodText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  methodTextActive: {
    color: '#6366f1',
  },
  form: {
    marginTop: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  hint: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    marginBottom: 24,
  },
  payButton: {
    backgroundColor: '#6366f1',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  payButtonDisabled: {
    opacity: 0.6,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
