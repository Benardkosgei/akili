import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { COACHES } from '../config/coaches';
import { StorageService } from '../services/storage';
import { SubscriptionTier } from '../types';

export default function CoachListScreen({ navigation }: any) {
  const [subscriptionTier, setSubscriptionTier] = useState<SubscriptionTier>('free');

  useEffect(() => {
    loadSubscription();
  }, []);

  const loadSubscription = async () => {
    const tier = await StorageService.getSubscriptionTier();
    setSubscriptionTier(tier);
  };

  const handleCoachSelect = (coachId: string, isPremium: boolean) => {
    if (isPremium && subscriptionTier === 'free') {
      navigation.navigate('Paywall');
    } else {
      StorageService.setCurrentCoach(coachId);
      navigation.navigate('Chat', { coachId });
    }
  };

  const renderCoach = ({ item }: any) => (
    <TouchableOpacity
      style={styles.coachCard}
      onPress={() => handleCoachSelect(item.id, item.isPremium)}
    >
      <View style={styles.coachHeader}>
        <Text style={styles.coachName}>{item.name}</Text>
        {item.isPremium && <Text style={styles.premiumBadge}>PRO</Text>}
      </View>
      <Text style={styles.coachDescription}>{item.description}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
        <View style={{ flex: 1,paddingBottom: 40 }}>
      <View style={styles.header}>
        <Text style={styles.title}>Akili 🧠</Text>
        <Text style={styles.subtitle}>Choose your coach</Text>
      </View>

      <FlatList
        data={COACHES}
        renderItem={renderCoach}
        keyExtractor={(item) => item.id}
        style={styles.listContainer}
        contentContainerStyle={styles.list}
      />

      {subscriptionTier === 'free' && (
        <TouchableOpacity
          style={styles.upgradeButton}
          onPress={() => navigation.navigate('Paywall')}
        >
          <Text style={styles.upgradeText}>Upgrade to Pro</Text>
        </TouchableOpacity>
      )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  listContainer: {
    flex: 1,
  },
  list: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 24,
  },
  coachCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  coachHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  coachName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  premiumBadge: {
    backgroundColor: '#6366f1',
    color: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 'bold',
  },
  coachDescription: {
    fontSize: 14,
    color: '#666',
  },
  upgradeButton: {
    backgroundColor: '#6366f1',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  upgradeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
