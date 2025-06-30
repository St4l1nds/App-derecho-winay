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
          <Stack.Screen name="ModelSelection" component={ModelSelection} options={{ title: 'Modo de Operación' ,
          headerStyle: {
      backgroundColor: '#1A202C', // Combina con fondo de Chat.js
      height: 70,
      elevation: 0, // Android
      shadowOpacity: 0, // iOS
      borderBottomWidth: 0,
    },
    headerTitleAlign: 'center',
    headerTitleStyle: {
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: '600',
    },
    headerTintColor: '#60A5FA', // Color del botón "atrás"
    headerBackTitleVisible: false,
          }} />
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
    headerShown: false,
    title: 'Consulta Legal',
    headerStyle: {
      backgroundColor: '#1A202C', // Combina con fondo de Chat.js
      height: 70,
      elevation: 0, // Android
      shadowOpacity: 0, // iOS
      borderBottomWidth: 0,
    },
    headerTitleAlign: 'center',
    headerTitleStyle: {
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: '600',
    },
    headerTintColor: '#60A5FA', // Color del botón "atrás"
    headerBackTitleVisible: false,
  }}
/>




        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

















































































































































































