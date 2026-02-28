import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

import LoadingScreen from '../screens/LoadingScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import MenuScreen from '../screens/MenuScreen';

import MindDuelScreen from '../screens/MindDuelScreen';
import BanditHuntScreen from '../screens/BanditHuntScreen';
import StoriesScreen from '../screens/StoriesScreen';
import MindResultsScreen from '../screens/MindResultsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Loading" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Loading" component={LoadingScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Menu" component={MenuScreen} />

      <Stack.Screen name="MindDuel" component={MindDuelScreen} />
      <Stack.Screen name="BanditHunt" component={BanditHuntScreen} />
      <Stack.Screen name="Stories" component={StoriesScreen} />
      <Stack.Screen name="MindResults" component={MindResultsScreen} />
    </Stack.Navigator>
  );
}