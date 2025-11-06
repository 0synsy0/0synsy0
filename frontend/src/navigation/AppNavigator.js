import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Giriş" component={LoginScreen} />
      <Stack.Screen name="Anasayfa" component={DashboardScreen} />
    </Stack.Navigator>
  );
}
