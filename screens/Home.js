import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity // Para el botón de nuevo chat
} from 'react-native';
// Importamos useSafeAreaInsets para obtener los paddings del área segura
import { SafeAreaView, SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import ChatListItem from '../components/ChatListItem'; // Asegúrate de que esta ruta sea correcta
import { cargarListaChats } from '../utils/storage'; // Asegúrate de que esta ruta sea correcta
import { useNavigation } from '@react-navigation/native';
import { v4 as uuidv4 } from 'uuid'; // Asegúrate de que uuid esté instalado (npm install uuid)

export default function Home() {
  const [chats, setChats] = useState([]);
  const navigation = useNavigation();
  // Obtiene los insets (rellenos) de las áreas seguras del dispositivo
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const cargar = async () => {
      const data = await cargarListaChats();
      // Asegúrate de que 'data' sea un array. Si es null/undefined, inicialízalo como vacío.
      // Los más recientes primero
      setChats(data ? data.reverse() : []);
    };
    // El listener 'focus' recarga la lista cada vez que se regresa a esta pantalla
    const unsubscribe = navigation.addListener('focus', cargar);
    return unsubscribe;
  }, [navigation]);

  return (
    // SafeAreaProvider debe envolver todo el componente raíz de tu aplicación (ej. en App.js)
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        {/* Encabezado de la pantalla */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Tus Consultas Legales</Text>
        </View>

        {/* Lista de chats */}
        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ChatListItem
              title={item.title}
              // Si tu objeto de chat guarda una fecha de creación, pásala aquí:
              // date={item.createdAt}
              onPress={() => navigation.navigate('Chat', { chatId: item.id })}
            />
          )}
          // Estilo para el contenedor de la lista, ajustando el padding inferior
          contentContainerStyle={[
            styles.chatListContent,
            // Suma el padding inferior fijo y el inset inferior del área segura
            // styles.chatListContent.paddingBottom es 80, que es suficiente espacio para el FAB
            { paddingBottom: styles.chatListContent.paddingBottom + insets.bottom }
          ]}
          // Componente a mostrar cuando la lista está vacía
          ListEmptyComponent={() => (
            <View style={styles.emptyListContainer}>
              <Text style={styles.emptyListText}>Aún no tienes consultas.</Text>
              <Text style={styles.emptyListText}>¡Comienza una nueva para explorar!</Text>
            </View>
          )}
        />

        {/* Botón de "Nuevo Chat" flotante */}
        <TouchableOpacity
          style={[
            styles.newChatButton,
            // Ajusta la posición 'bottom' del botón flotante sumando el inset inferior del área segura
            { bottom: 20 + insets.bottom } // 20px de margen + el inset inferior
          ]}
          onPress={() => navigation.navigate('Chat', { chatId: uuidv4() })}
        >
          <Text style={styles.newChatButtonText}>+ Nuevo Chat</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// Colores definidos para reutilizar y mantener la consistencia
const Colors = {
  primaryDark: '#1A202C', // Fondo principal
  accentBlue: '#4A90E2', // Botones / Acentos
  lightBlue: '#63B3ED', // Acentos claros
  listItemBg: '#2D3748', // Fondo item de lista
  textPrimary: '#FFFFFF', // Texto en fondos oscuros
  textSecondary: '#A0AEC0', // Texto secundario / placeholder
  borderColor: '#CBD5E0', // Bordes / Separadores
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1, // Crucial para que ocupe toda el área segura
    backgroundColor: Colors.primaryDark, // Fondo de la Safe Area
  },
  header: {
    padding: 20,
    paddingBottom: 10,
    backgroundColor: Colors.primaryDark, // Fondo del encabezado
    borderBottomWidth: StyleSheet.hairlineWidth, // Línea fina en la parte inferior
    borderColor: Colors.borderColor, // Color de la línea
  },
  headerTitle: {
    fontSize: 26, // Tamaño de título prominente
    fontWeight: 'bold',
    color: Colors.textPrimary, // Color del texto del título
  },
  chatListContent: {
    paddingHorizontal: 15, // Padding lateral de la lista
    paddingBottom: 80, // Espacio fijo para el botón flotante (su altura)
    // REMOVED: flexGrow: 1, // ¡Eliminado para permitir el desplazamiento!
    // Queremos que el contenido se desplace cuando excede la pantalla
  },
  emptyListContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50, // Padding si la lista está vacía
  },
  emptyListText: {
    fontSize: 18,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 5,
  },
  newChatButton: {
    position: 'absolute', // Botón flotante
    // bottom se establece dinámicamente en el componente
    right: 20,
    backgroundColor: Colors.accentBlue, // Color de acento
    borderRadius: 30, // Mucho más redondeado (FAB)
    paddingVertical: 15,
    paddingHorizontal: 25,
    flexDirection: 'row',
    alignItems: 'center',
    // Sombras para darle elevación
    shadowColor: Colors.accentBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
  newChatButtonText: {
    color: Colors.textPrimary, // Texto blanco
    fontSize: 18,
    fontWeight: 'bold',
  },
});
