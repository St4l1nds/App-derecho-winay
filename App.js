import 'react-native-get-random-values'; // <-- ¡Esta línea primero!
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import StackNavigator from './navigation/StackNavigator';

export default function App() {
  return (
     <SafeAreaProvider>
    <NavigationContainer>
      <StackNavigator />
    </NavigationContainer>
    </SafeAreaProvider>
  );
}
