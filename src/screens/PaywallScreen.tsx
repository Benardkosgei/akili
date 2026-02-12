import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { SUBSCRIPTION_TIERS } from '../config/constants';

export default function PaywallScreen({ navigation }: any) {
  const handleSelectPayment = (tier: 'pro' | 'plus') => {
    navigation.navigate('Payment', { tier });
  };

  return (
    <SafeAreaView style={styles.container}>
       <View style={{ flex: 1,paddingBottom: 40 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Unlock Your Full Potential</Text>
        <Text style={styles.subtitle}>
          Choose a plan to access all coaches and unlimited messages
        </Text>

        {/* Pro Plan */}
        <View style={styles.planCard}>
          <View style={styles.planHeader}>
            <Text style={styles.planName}>{SUBSCRIPTION_TIERS.pro.name}</Text>
            <Text style={styles.planPrice}>KES {SUBSCRIPTION_TIERS.pro.price}/mo</Text>
          </View>
          <View style={styles.featureList}>
            <Text style={styles.feature}>✓ All coaches</Text>
            <Text style={styles.feature}>✓ Unlimited messages</Text>
            <Text style={styles.feature}>✓ Priority support</Text>
          </View>
          <TouchableOpacity
            style={styles.selectButton}
            onPress={() => handleSelectPayment('pro')}
          >
            <Text style={styles.selectButtonText}>Select Pro</Text>
          </TouchableOpacity>
        </View>

        {/* Plus Plan */}
        <View style={[styles.planCard, styles.plusCard]}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>BEST VALUE</Text>
          </View>
          <View style={styles.planHeader}>
            <Text style={styles.planName}>{SUBSCRIPTION_TIERS.plus.name}</Text>
            <Text style={styles.planPrice}>KES {SUBSCRIPTION_TIERS.plus.price}/mo</Text>
          </View>
          <View style={styles.featureList}>
            <Text style={styles.feature}>✓ Everything in Pro</Text>
            <Text style={styles.feature}>✓ Memory across sessions</Text>
            <Text style={styles.feature}>✓ Export chat history</Text>
            <Text style={styles.feature}>✓ Advanced insights</Text>
          </View>
          <TouchableOpacity
            style={[styles.selectButton, styles.plusButton]}
            onPress={() => handleSelectPayment('plus')}
          >
            <Text style={styles.selectButtonText}>Select Plus</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>Continue with Free</Text>
        </TouchableOpacity>
      </ScrollView>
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
    padding: 20,
    paddingBottom: 32,
    flexGrow: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  planCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  plusCard: {
    borderWidth: 2,
    borderColor: '#6366f1',
  },
  badge: {
    position: 'absolute',
    top: -12,
    right: 20,
    backgroundColor: '#6366f1',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  planHeader: {
    marginBottom: 16,
  },
  planName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  planPrice: {
    fontSize: 20,
    color: '#6366f1',
    fontWeight: '600',
  },
  featureList: {
    marginBottom: 20,
  },
  feature: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  selectButton: {
    backgroundColor: '#6366f1',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  plusButton: {
    backgroundColor: '#4f46e5',
  },
  selectButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  backLink: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 16,
  },
});
