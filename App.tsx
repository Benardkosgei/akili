import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Platform } from 'react-native';
import CoachListScreen from './src/screens/CoachListScreen';
import ChatScreen from './src/screens/ChatScreen';
import PaywallScreen from './src/screens/PaywallScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import { RevenueCatService } from './src/services/revenueCat';

const Stack = createStackNavigator();

export default function App() {
  // Initialize RevenueCat once on native platforms
  useEffect(() => {
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      // In a real app, use a stable, unique user ID (e.g. from auth or stored UUID)
      RevenueCatService.initialize('anonymous_user').catch((error) => {
        console.log('RevenueCat init error:', error);
      });
    }
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="CoachList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerTintColor: '#333',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="CoachList"
          component={CoachListScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={{ title: 'Chat' }}
        />
        <Stack.Screen
          name="Paywall"
          component={PaywallScreen}
          options={{ title: 'Upgrade' }}
        />
        <Stack.Screen
          name="Payment"
          component={PaymentScreen}
          options={{ title: 'Payment' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
