// App.js
import 'react-native-get-random-values';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ModelSelection from './screens/ModelSelection';
import Home from './screens/Home';
import Chat from './screens/Chat';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="ModelSelection" component={ModelSelection} options={{ title: 'Modo de Operación' }} />
         <Stack.Screen
  name="Home"
  component={Home}
  options={{
    headerShown: false, // Esta línea oculta completamente la barra de navegación para la pantalla Home
  }}
/>
         <Stack.Screen 
  name="Chat" 
  component={Chat} 
  options={{
    title: 'Chat',
    headerStyle: {
      backgroundColor: '#ffffff',
      height: 50, // más bajo de lo normal
    },
    headerTitleStyle: {
      color: '#000000',
      fontSize: 18,
    },
    headerShadowVisible: false, // sin sombra inferior
  }} 
/>




        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

















































































































































































