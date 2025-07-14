import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity, Alert, Image, Platform } from 'react-native';
import { createUserWithEmailAndPassword, updateProfile, sendEmailVerification, signOut } from "firebase/auth";
import { auth } from '../firebase';

const Colors = {
  background: '#0F172A',
  card: '#1E293B',
  accent: '#38BDF8',
  white: '#FFFFFF',
  border: '#334155',
  placeholder: '#94A3B8',
  input: '#1E293B',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
};

export default function RegisterScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [verifying, setVerifying] = useState(false);

  const handleRegister = async () => {
    if (!nombre || !email || !password || !confirmar) {
      Alert.alert("Faltan datos", "Por favor completa todos los campos.");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Contraseña débil", "La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (password !== confirmar) {
      Alert.alert("No coinciden", "Las contraseñas no coinciden.");
      return;
    }
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCred.user, { displayName: nombre });
      await sendEmailVerification(userCred.user);

      setVerifying(true);

      Alert.alert(
        "Verifica tu correo",
        "Se envió un correo de verificación. Haz clic en el enlace de tu correo electrónico para activar la cuenta."
      );

      // Polling para esperar la verificación (90s, cada 5s)
      let verified = false;
      for (let i = 0; i < 18; i++) {
        await new Promise(r => setTimeout(r, 5000));
        await userCred.user.reload();
        if (userCred.user.emailVerified) {
          verified = true;
          break;
        }
      }

      if (verified) {
        Alert.alert("¡Correo verificado!", "Ahora puedes iniciar sesión.");
        setVerifying(false);
        await signOut(auth); // Forzar login
        navigation.replace('Login');
      } else {
        Alert.alert("No verificado", "No detectamos la verificación de correo. Por favor, vuelve a intentarlo.");
        await userCred.user.delete(); // Elimina cuenta incompleta
        setVerifying(false);
      }
    } catch (e) {
      Alert.alert("Error", e.message);
      setVerifying(false);
    }
  };

  return (
    <View style={styles.outerContainer}>
      <View style={styles.header}>
        <Image source={require('../assets/icon_bottomless.png')} style={styles.logo} />
        <Text style={styles.headerTitle}>Derecho Wiñay</Text>
      </View>
      <View style={styles.formCard}>
        <Text style={styles.title}>Registro</Text>
        <TextInput
          style={styles.input}
          placeholder="Nombre completo"
          placeholderTextColor={Colors.placeholder}
          value={nombre}
          onChangeText={setNombre}
        />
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
        <TextInput
          style={styles.input}
          placeholder="Confirmar contraseña"
          placeholderTextColor={Colors.placeholder}
          value={confirmar}
          onChangeText={setConfirmar}
          secureTextEntry
        />
        <TouchableOpacity
          style={[styles.registerButton, verifying && { opacity: 0.7 }]}
          onPress={handleRegister}
          disabled={verifying}
        >
          <Text style={styles.registerButtonText}>{verifying ? 'Verificando...' : 'Registrar'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>¿Ya tienes cuenta? <Text style={{ color: Colors.accent }}>Inicia sesión</Text></Text>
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
    paddingVertical: 36,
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
  registerButton: {
    width: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 13,
    marginTop: 6,
    elevation: 2,
  },
  registerButtonText: {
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
