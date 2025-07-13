import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  Alert
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import ChatListItem from '../components/ChatListItem';
import { eliminarChat, cargarListaChats } from '../utils/storage';
import { useNavigation } from '@react-navigation/native';
import { auth } from '../firebase';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function Home() {
  const [chats, setChats] = useState([]);
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [userReady, setUserReady] = useState(false);
  const [userId, setUserId] = useState(null);
  const [userEmail, setUserEmail] = useState('');

  // Espera a que el usuario esté logueado ANTES de cargar chats
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserReady(true);
        setUserId(user.uid);
        setUserEmail(user.email || '');
        console.log("Usuario autenticado: ", user.uid, user.email);
      } else {
        setUserReady(false);
        setChats([]);
        setUserId(null);
        setUserEmail('');
        console.log("No hay usuario autenticado");
      }
    });
    return unsubscribeAuth;
  }, []);

  useEffect(() => {
    // Solo carga los chats si el usuario está listo
    if (userReady && userId) {
      const cargar = async () => {
        try {
          const data = await cargarListaChats();
          if (!Array.isArray(data)) {
            console.log("cargarListaChats devolvió un valor inesperado:", data);
            setChats([]);
          } else if (data.length === 0) {
            console.log("No hay chats en Firebase para el usuario:", userId);
            setChats([]);
          } else {
            // Filtra solo los del usuario autenticado por si acaso
            const userChats = data.filter(chat => chat.userId === userId);
            if (userChats.length === 0) {
              console.log("No se encontraron chats asociados al usuario:", userId, data);
            }
            setChats(userChats);
          }
        } catch (err) {
          console.log("Error cargando los chats desde Firebase:", err);
          setChats([]);
        }
      };

      const unsubscribeNav = navigation.addListener('focus', cargar);
      cargar();
      return unsubscribeNav;
    }
  }, [navigation, userReady, userId]);

  const confirmarEliminacion = (chatId) => {
    Alert.alert(
      '¿Eliminar chat?',
      '¿Estás seguro de que deseas eliminar esta consulta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await eliminarChat(chatId);
              const data = await cargarListaChats();
              setChats(data ? data : []);
              console.log("Chat eliminado correctamente:", chatId);
            } catch (err) {
              console.log("Error eliminando el chat:", err);
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  const handleSignOut = async () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Seguro que deseas cerrar la sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Salir',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut(auth);
              navigation.replace('Login');
              console.log("Sesión cerrada correctamente");
            } catch (e) {
              Alert.alert('Error', 'No se pudo cerrar sesión.');
              console.log("Error al cerrar sesión:", e);
            }
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={'#1A202C'} />

      {/* Encabezado con logo destacado, email y botón cerrar sesión */}
      <View style={styles.header}>
        <View style={styles.iconWrapper}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.heroIcon}
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.headerTitle}>
            Bienvenido <Text style={styles.emoji}>⚖️</Text>
          </Text>
          {/* Mostrar el correo en un pequeño badge debajo del título */}
          {userEmail ? (
            <View style={styles.emailBadge}>
              <Ionicons name="mail-outline" size={18} color="#60A5FA" style={{ marginRight: 4 }} />
              <Text style={styles.emailText}>{userEmail}</Text>
            </View>
          ) : null}
          <Text style={styles.subTitle}>Tus consultas legales seguras y accesibles</Text>
        </View>

        {/* Botón cerrar sesión */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
          <Ionicons name="exit-outline" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Lista de chats */}
      <View style={styles.body}>
        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ChatListItem
              title={item.title}
              date={item.createdAt || item.updatedAt}
              modelType={item.modelType}
              language={item.language || 'es'}
              onPress={() =>
                navigation.navigate('Chat', {
                  chatId: item.id,
                  modelType: item.modelType || 'online',
                  language: item.language || 'es',
                })
              }
              onDelete={() => confirmarEliminacion(item.id)}
            />
          )}
          contentContainerStyle={
            chats.length === 0
              ? styles.emptyListContentCentered
              : styles.chatListContent
          }
          ListEmptyComponent={() => (
            <View style={styles.emptyListContainer}>
              <Image
                source={require('../assets/empty.png')}
                style={styles.emptyImage}
              />
              <Text style={styles.emptyListText}>📭 No tienes chats aún</Text>
              <Text style={styles.emptyHint}>¡Presiona el botón para iniciar una nueva conversación!</Text>
            </View>
          )}
        />
      </View>

      {/* Botón flotante */}
      <TouchableOpacity
        style={[styles.floatingButton, { bottom: 25 + insets.bottom }]}
        onPress={() => navigation.navigate('ModelSelection')}
      >
        <Text style={styles.floatingButtonText}>➕ Nueva Consulta</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const Colors = {
  background: '#0F172A',
  card: '#1E293B',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  accent: '#38BDF8',
  softAccent: '#60A5FA',
  border: '#334155',
  white: '#FFFFFF',
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A202C',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: Colors.border,
    overflow: 'visible',
    position: 'relative',
  },
  iconWrapper: {
    width: 88,
    height: 88,
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'visible',
    position: 'relative',
  },
  heroIcon: {
    width: 130,
    height: 130,
    position: 'absolute',
    top: -20,
    left: -20,
    resizeMode: 'contain',
  },
  textContainer: {
    flexShrink: 1,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  emoji: {
    fontSize: 26,
  },
  emailBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#192038',
    borderRadius: 14,
    paddingVertical: 3,
    paddingHorizontal: 10,
    marginTop: 5,
    marginBottom: 3,
    borderWidth: 1,
    borderColor: Colors.softAccent,
  },
  emailText: {
    color: Colors.softAccent,
    fontSize: 13,
    fontWeight: '500',
  },
  subTitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  logoutButton: {
    marginLeft: 'auto',
    backgroundColor: '#DC2626',
    padding: 8,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  chatListContent: {
    paddingBottom: 120,
  },
  emptyListContentCentered: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 120,
  },
  emptyListContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  emptyImage: {
    width: width * 0.7,
    height: height * 0.35,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  emptyListText: {
    fontSize: 18,
    color: Colors.textPrimary,
    fontWeight: '600',
    marginBottom: 6,
  },
  emptyHint: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  floatingButton: {
    position: 'absolute',
    right: 20,
    backgroundColor: Colors.accent,
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 25,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  floatingButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
