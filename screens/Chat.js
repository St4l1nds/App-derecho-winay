import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  Keyboard, // Importado para listeners del teclado
  TouchableWithoutFeedback, // Importado para cerrar el teclado al tocar fuera
} from 'react-native';
// Importamos useSafeAreaInsets para obtener los paddings del área segura
import { SafeAreaView, SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import ChatMessage from '../components/ChatMessage'; // Asegúrate de que esta ruta sea correcta
import { enviarMensaje } from '../services/openRouterService'; // Asegúrate de que esta ruta sea correcta
import { guardarChat, cargarChat } from '../utils/storage'; // Asegúrate de que esta ruta sea correcta

export default function Chat({ route }) {
  const { chatId } = route.params;
  const [mensaje, setMensaje] = useState('');
  const [mensajes, setMensajes] = useState([]);
  const flatRef = useRef();
  // Obtiene los insets (rellenos) de las áreas seguras del dispositivo
  const insets = useSafeAreaInsets();

  useEffect(() => {
    // Carga los mensajes del chat al iniciar
    cargarChat(chatId).then(loadedMessages => {
      if (loadedMessages && loadedMessages.length > 0) {
        setMensajes(loadedMessages);
      } else {
        // Si no hay mensajes cargados, inicializa con un mensaje de bienvenida de la IA
        setMensajes([
          { role: 'assistant', content: 'Soy tu abogado ecuatoriano experto. ¿En qué asunto legal puedo asistirte hoy?' }
        ]);
      }
    });

    // Añade listeners para el teclado para forzar el scroll al final
    // cuando el teclado aparece o desaparece.
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      if (flatRef.current) {
        flatRef.current.scrollToEnd({ animated: true });
      }
    });
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      if (flatRef.current) {
        flatRef.current.scrollToEnd({ animated: true });
      }
    });

    // Limpia los listeners cuando el componente se desmonta
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, [chatId]); // Dependencia chatId para recargar si el chat cambia

  // Desplaza la FlatList al final cada vez que los mensajes cambian
  useEffect(() => {
    if (flatRef.current) {
      flatRef.current.scrollToEnd({ animated: true });
    }
  }, [mensajes]);


  const handleEnviar = async () => {
    if (!mensaje.trim()) return;

    const nuevoMensaje = { role: 'user', content: mensaje };
    const nuevoHistorial = [...mensajes, nuevoMensaje];
    setMensajes(nuevoHistorial); // Actualiza la UI inmediatamente con el mensaje del usuario
    setMensaje(''); // Limpia el campo de entrada

    try {
      const respuestaIA = await enviarMensaje([
        { role: 'system', content: 'Eres un abogado ecuatoriano experto en leyes ecuatorianas. Responde de forma clara, concisa y confiable, siempre desde la perspectiva legal ecuatoriana.' },
        ...nuevoHistorial
      ]);

      const finalMensajes = [...nuevoHistorial, { role: 'assistant', content: respuestaIA }];
      setMensajes(finalMensajes); // Actualiza la UI con la respuesta de la IA

      // Genera un título para el chat (primeras 30 caracteres)
      const titulo = nuevoMensaje.content.slice(0, 30) + (nuevoMensaje.content.length > 30 ? '...' : '');
      // Guarda el chat actualizado
      guardarChat(chatId, titulo, finalMensajes);

    } catch (error) {
      console.error('Error al enviar mensaje:', error);
      const errorMessage = "Lo siento, ha ocurrido un error al procesar tu solicitud. Por favor, inténtalo de nuevo más tarde.";
      setMensajes([...nuevoHistorial, { role: 'assistant', content: errorMessage }]);
    }
  };

  // Reemplaza el return completo de Chat.js con este código:
return (
  <SafeAreaProvider>
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top : 0}
      >
        {/* Contenedor principal para mensajes */}
        <View style={styles.messagesContainer}>
          <FlatList
            ref={flatRef}
            data={mensajes}
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ item }) => (
              <ChatMessage message={item.content} sender={item.role === 'user' ? 'user' : 'bot'} />
            )}
            contentContainerStyle={styles.chatContainer}
            inverted={false}
            onContentSizeChange={() => flatRef.current?.scrollToEnd({ animated: true })}
            onLayout={() => flatRef.current?.scrollToEnd({ animated: true })}
          />
        </View>

        {/* Fila de entrada de texto (DEBE estar FUERA del contenedor de mensajes) */}
        <View style={[
          styles.inputRow,
          { paddingBottom: 10 + insets.bottom }
        ]}>
          <TextInput
            value={mensaje}
            onChangeText={setMensaje}
            placeholder="Escribe tu consulta legal..."
            placeholderTextColor={Colors.textSecondary}
            style={styles.input}
            multiline={true}
            minHeight={45}
            maxHeight={120}
          />
          <TouchableOpacity
            style={styles.sendButton}
            onPress={handleEnviar}
            disabled={!mensaje.trim()}
          >
            <Text style={styles.sendButtonText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  </SafeAreaProvider>
);
}

// Colores definidos para reutilizar y mantener la consistencia
const Colors = {
  primaryDark: '#1A202C', // Gris oscuro casi negro para fondos
  accentBlue: '#4A90E2', // Azul primario para botones/acentos
  lightBlue: '#63B3ED', // Azul claro para acentos sutiles
  userMessageBg: '#E2E8F0', // Fondo gris claro para mensajes del usuario
  botMessageBg: '#2D3748', // Fondo gris oscuro sutil para mensajes de la IA
  textPrimary: '#FFFFFF', // Texto blanco para fondos oscuros
  textSecondary: '#A0AEC0', // Gris medio para texto secundario/placeholders
  borderColor: '#CBD5E0', // Gris claro para bordes/separadores
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1, // Crucial para que ocupe toda el área segura
    backgroundColor: Colors.primaryDark, // Fondo de la Safe Area
  },
  container: {
    flex: 1, // Asegura que KeyboardAvoidingView ocupe el espacio
    backgroundColor: Colors.primaryDark, // Fondo consistente
  },
  touchableWrapper: {
    flex: 1, // Permite que TouchableWithoutFeedback ocupe todo el espacio para detectar toques
  },
  inner: {
    flex: 1, // Crucial: este View debe ocupar todo el espacio restante para que el flexbox funcione
    paddingHorizontal: 15, // Padding lateral para todo el contenido
    justifyContent: 'space-between', // Empuja el inputRow a la parte inferior y FlatList arriba
  },
  messagesContainer: {
    flex: 1, // Permite que el contenedor de mensajes ocupe el espacio restante
  },
  chatContainer: {
    flexGrow: 1,  // ¡IMPORTANTE! Habilita el scroll
    paddingVertical: 15,
  },
  inputRow: {
    flexDirection: 'row', // Elementos en fila
    alignItems: 'flex-end', // Alinea los elementos al final (útil para TextInput multilínea)
    paddingTop: 10, // Padding superior dentro de la barra de entrada
    paddingHorizontal: 10, // Padding horizontal dentro de la barra de entrada
    backgroundColor: Colors.primaryDark, // Fondo de la barra de entrada
    borderTopWidth: StyleSheet.hairlineWidth, // Línea superior muy fina
    borderColor: Colors.borderColor, // Color de la línea superior
    // paddingBottom se establece dinámicamente con insets.bottom en el componente
  },
  input: {
    flex: 1, // Ocupa el espacio disponible en la fila
    borderWidth: 1,
    borderColor: Colors.borderColor,
    borderRadius: 25, // Bordes redondeados
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff', // Fondo blanco del input
    fontSize: 16,
    color: Colors.primaryDark, // Color del texto de entrada
    // Sombras para profundidad
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
  },
  sendButton: {
    backgroundColor: Colors.accentBlue, // Color de acento
    borderRadius: 25, // Bordes redondeados
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginLeft: 10, // Margen a la izquierda del input
    justifyContent: 'center',
    alignItems: 'center',
    // Sombras para el botón
    shadowColor: Colors.accentBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sendButtonText: {
    color: Colors.textPrimary, // Texto blanco
    fontSize: 16,
    fontWeight: 'bold',
  },
});
