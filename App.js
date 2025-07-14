import 'react-native-get-random-values';
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SystemUI from 'expo-system-ui';
import { AvoidSoftInput } from 'react-native-avoid-softinput';
import { StatusBar } from 'expo-status-bar';
// 👇 IMPORTANTE
import * as NavigationBar from 'expo-navigation-bar';

import AuthLoading from './screens/AuthLoading';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ModelSelection from './screens/ModelSelection';
import Home from './screens/Home';
import Chat from './screens/Chat';

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    SystemUI.setBackgroundColorAsync('#1A202C');
    AvoidSoftInput.setEnabled(true);
    // 👇 Cambia el color de la barra inferior (Android Navigation Bar)
    NavigationBar.setBackgroundColorAsync('#1A202C');
    // 👇 Fuerza iconos claros sobre fondo oscuro
    NavigationBar.setButtonStyleAsync('light'); // O 'dark' si usas fondo claro
    return () => AvoidSoftInput.setEnabled(false);
  }, []);

  return (
    <SafeAreaProvider>
      {/* Barra de estado (status bar) */}
      <StatusBar style="light" backgroundColor="#1A202C" translucent={false} />
      <NavigationContainer>
        <Stack.Navigator initialRouteName="AuthLoading">
          <Stack.Screen name="AuthLoading" component={AuthLoading} options={{ headerShown: false }} />
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
          <Stack.Screen
            name="ModelSelection"
            component={ModelSelection}
            options={{
              title: 'Modo de Operación',
              headerStyle: {
                backgroundColor: '#1A202C',
                height: 70,
                elevation: 0,
                shadowOpacity: 0,
                borderBottomWidth: 0,
              },
              headerTitleAlign: 'center',
              headerTitleStyle: {
                color: '#FFFFFF',
                fontSize: 18,
                fontWeight: '600',
              },
              headerTintColor: '#60A5FA',
              headerBackTitleVisible: false,
            }}
          />
          <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
          <Stack.Screen name="Chat" component={Chat} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
