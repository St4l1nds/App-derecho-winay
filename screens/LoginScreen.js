import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity, Alert, Image, Platform } from 'react-native';
import { signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from "firebase/auth";
import { auth } from '../firebase';

// Colores consistentes con el Home
const Colors = {
  background: '#0F172A',
  card: '#1E293B',
  accent: '#38BDF8',
  softAccent: '#60A5FA',
  white: '#FFFFFF',
  red: '#DC2626',
  border: '#334155',
  placeholder: '#94A3B8',
  input: '#1E293B',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
};

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Faltan datos", "Por favor completa todos los campos.");
      return;
    }
    setLoading(true);
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      await userCred.user.reload();
      if (!userCred.user.emailVerified) {
        await signOut(auth); // Cierra sesión si no verifica
        setLoading(false);
        Alert.alert(
          "Verifica tu correo",
          "Tu correo aún no ha sido verificado. Haz clic en el enlace enviado a tu email antes de iniciar sesión."
        );
        return;
      }
      setLoading(false);
      navigation.replace('Home');
    } catch (e) {
      setLoading(false);
      Alert.alert("Error", e.message);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert("Campo vacío", "Por favor ingresa tu correo electrónico para recuperar tu contraseña.");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        "Correo enviado",
        "Te hemos enviado un correo para restablecer tu contraseña. Revisa tu bandeja de entrada o spam."
      );
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <View style={styles.outerContainer}>
      {/* Header visual */}
      <View style={styles.header}>
        <Image source={require('../assets/icon_bottomless.png')} style={styles.logo} />
        <Text style={styles.headerTitle}>Derecho Wiñay</Text>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.title}>Iniciar sesión</Text>
        <TextInput
          style={styles.input}
          placeholder="Correo electrónico"
          placeholderTextColor={Colors.placeholder}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          placeholderTextColor={Colors.placeholder}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity onPress={handleForgotPassword} style={styles.forgotWrapper}>
          <Text style={styles.forgot}>¿Olvidaste tu contraseña?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
          <Text style={styles.loginButtonText}>{loading ? "Ingresando..." : "Iniciar sesión"}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>¿No tienes cuenta? <Text style={{ color: Colors.accent }}>Regístrate</Text></Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 18,
    marginTop: Platform.OS === 'android' ? 32 : 44,
  },
  logo: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    marginBottom: 4,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },
  formCard: {
    width: '92%',
    backgroundColor: Colors.card,
    borderRadius: 18,
    paddingVertical: 34,
    paddingHorizontal: 26,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 8,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    color: Colors.textPrimary,
    fontWeight: 'bold',
    marginBottom: 22,
    letterSpacing: 0.5,
  },
  input: {
    width: '100%',
    backgroundColor: Colors.input,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    marginBottom: 13,
    color: Colors.textPrimary,
    fontSize: 16,
  },
  forgotWrapper: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  forgot: {
    color: Colors.red,
    fontWeight: 'bold',
    fontSize: 14,
  },
  loginButton: {
    width: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 13,
    marginTop: 6,
    elevation: 2,
  },
  loginButtonText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 17,
    letterSpacing: 0.3,
  },
  link: {
    color: Colors.textSecondary,
    fontSize: 15,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
});
