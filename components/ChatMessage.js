import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Colores definidos para reutilizar fácilmente (estos deben ser los mismos que en Chat.js)
const Colors = {
  primaryDark: '#1A202C',
  accentBlue: '#4A90E2',
  lightBlue: '#63B3ED',
  userMessageBg: '#E2E8F0', // Fondo mensaje usuario (gris claro)
  botMessageBg: '#2D3748', // Fondo mensaje IA (gris oscuro sutil)
  textPrimary: '#FFFFFF', // Texto en fondos oscuros
  textSecondary: '#A0AEC0',
  borderColor: '#CBD5E0',
};

export default function ChatMessage({ message, sender }) {
  const isUser = sender === 'user';
  return (
    <View style={[
      styles.messageContainer,
      isUser ? styles.userMessageContainer : styles.botMessageContainer
    ]}>
      <View style={[
        styles.messageBubble,
        isUser ? styles.userMessageBubble : styles.botMessageBubble
      ]}>
        <Text style={[
          styles.messageText,
          isUser ? styles.userMessageText : styles.botMessageText
        ]}>
          {message}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  messageContainer: {
    flexDirection: 'row', // Para que el globo se alinee a la izquierda o derecha
    marginVertical: 4, // Espacio vertical entre mensajes
    maxWidth: '80%', // Limita el ancho del globo para evitar que ocupe toda la pantalla
  },
  userMessageContainer: {
    justifyContent: 'flex-end', // Mueve el contenido del mensaje a la derecha
    alignSelf: 'flex-end', // Alinea todo el contenedor del mensaje a la derecha en la FlatList
  },
  botMessageContainer: {
    justifyContent: 'flex-start', // Mueve el contenido del mensaje a la izquierda
    alignSelf: 'flex-start', // Alinea todo el contenedor del mensaje a la izquierda en la FlatList
  },
  messageBubble: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 18, // Bordes más redondeados para una apariencia moderna
    // Sombras sutiles para darle un poco de elevación a los globos
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.00,
    elevation: 1, // Sombra para Android
  },
  userMessageBubble: {
    backgroundColor: Colors.userMessageBg, // Color gris claro para los mensajes del usuario
    borderBottomRightRadius: 4, // Pequeño truco para que la esquina inferior-derecha (usuario) sea menos redondeada
  },
  botMessageBubble: {
    backgroundColor: Colors.botMessageBg, // Color gris oscuro sutil para los mensajes del bot
    borderBottomLeftRadius: 4, // Pequeño truco para que la esquina inferior-izquierda (bot) sea menos redondeada
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22, // Mejora la legibilidad de textos largos
  },
  userMessageText: {
    color: Colors.primaryDark, // Texto oscuro sobre el fondo claro del usuario
  },
  botMessageText: {
    color: Colors.textPrimary, // Texto blanco sobre el fondo oscuro del bot
  },
});