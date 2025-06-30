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
import { SafeAreaView, SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import ChatListItem from '../components/ChatListItem';
import { eliminarChat,cargarListaChats } from '../utils/storage';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function Home() {
  const [chats, setChats] = useState([]);
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const cargar = async () => {
      const data = await cargarListaChats();
      setChats(data ? data.reverse() : []);
    };

    const unsubscribe = navigation.addListener('focus', cargar);
    return unsubscribe;
  }, [navigation]);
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
          await eliminarChat(chatId);
          const data = await cargarListaChats();     // 👈 recarga después de eliminar
          setChats(data ? data.reverse() : []);
        },
      },
    ],
    { cancelable: true }
  );
};

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={'#1A202C'} />

        {/* Encabezado con logo destacado */}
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
            <Text style={styles.subTitle}>Tus consultas legales seguras y accesibles</Text>
          </View>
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
      onDelete={() => confirmarEliminacion(item.id)} // ✅ Esto es esencial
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
    </SafeAreaProvider>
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
  subTitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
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
