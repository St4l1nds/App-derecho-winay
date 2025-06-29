// ✅ NUEVO Chat.js con idioma 'es' o 'qu' y sin Dialogflow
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
  Keyboard,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView, SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import ChatMessage from '../components/ChatMessage';
import { enviarMensaje } from '../services/openRouterService';
import { guardarChat, cargarChat } from '../utils/storage';
import NetInfo from '@react-native-community/netinfo';

export default function Chat({ route }) {
  const { chatId, modelType, language } = route.params;
  const [mensaje, setMensaje] = useState('');
  const [mensajes, setMensajes] = useState([]);
  const [isOnline, setIsOnline] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const flatRef = useRef();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const initChat = async () => {
      const loadedMessages = await cargarChat(chatId);

      if (loadedMessages && loadedMessages.length > 0) {
        setMensajes(loadedMessages);
      } else {
        const bienvenida = language === 'qu'
          ? 'Kawsankichu. Ñukaka Ecuador llaqtap hukumanta yachachik kani. Kikillami riksishka yachayta rimari.'
          : 'Soy tu abogado ecuatoriano experto. ¿En qué asunto legal puedo asistirte hoy?';

        setMensajes([
          {
            role: 'assistant',
            content: bienvenida,
            modelType
          }
        ]);
      }
    };

    initChat();

    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      flatRef.current?.scrollToEnd({ animated: true });
    });

    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      flatRef.current?.scrollToEnd({ animated: true });
    });

    const unsubscribeNetInfo = NetInfo.addEventListener(state => {
      setIsOnline(state.isConnected);
    });

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
      unsubscribeNetInfo();
    };
  }, [chatId, modelType]);

  useEffect(() => {
    flatRef.current?.scrollToEnd({ animated: true });
  }, [mensajes]);

  const handleEnviar = async () => {
    if (!mensaje.trim()) return;

    const nuevoMensaje = {
      role: 'user',
      content: mensaje,
      modelType
    };

    const nuevoHistorial = [...mensajes, nuevoMensaje];
    setMensajes(nuevoHistorial);
    setMensaje('');
    setIsProcessing(true);

    try {
      const systemMessage = language === 'qu'
  ? 'Ñukaka abogado kani runakuna llaqtap Ecuador hukumanta. Kikillami yachachik kani. Kay rimaykuna llapan kichwapi kanan. Imatak rimanki kastillapi, ñukaka kichwapi tantarikuni, ñukaka kichwapi killkakuni. ¡Ama kastillapi rimaychu! Siempre responde únicamente en kichwa ecuatoriano, no traduzcas ni escribas nada en español.'
  : 'Eres un abogado ecuatoriano experto en leyes ecuatorianas. Responde de forma clara, concisa y confiable, siempre desde la perspectiva legal ecuatoriana.';

      const respuestaIA = await enviarMensaje([
        { role: 'system', content: systemMessage },
        ...nuevoHistorial
      ]);

      const finalMensajes = [
        ...nuevoHistorial,
        {
          role: 'assistant',
          content: respuestaIA,
          modelType
        }
      ];

      setMensajes(finalMensajes);
      const titulo = nuevoMensaje.content.slice(0, 30) + (nuevoMensaje.content.length > 30 ? '...' : '');
      guardarChat(chatId, titulo, finalMensajes, modelType);
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
      const errorMessage = "Lo siento, ha ocurrido un error al procesar tu solicitud. Por favor, inténtalo de nuevo más tarde.";
      setMensajes([
        ...nuevoHistorial,
        {
          role: 'assistant',
          content: errorMessage,
          modelType
        }
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.modeIndicator, styles.onlineIndicator]}>
          <Text style={styles.modeText}>
            {language === 'qu' ? 'KICHWA' : 'ESPAÑOL'}
          </Text>
          {!isOnline && (
            <Text style={styles.warningText}>⚠️ Sin conexión a internet</Text>
          )}
        </View>

        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top : 35}
        >
          <View style={styles.messagesContainer}>
            <FlatList
              ref={flatRef}
              data={mensajes}
              keyExtractor={(_, i) => i.toString()}
              renderItem={({ item }) => (
                <ChatMessage
                  message={item.content}
                  sender={item.role}
                  mode={item.modelType || modelType}
                />
              )}
              contentContainerStyle={styles.chatContainer}
              inverted={false}
              onContentSizeChange={() => flatRef.current?.scrollToEnd({ animated: true })}
              onLayout={() => flatRef.current?.scrollToEnd({ animated: true })}
            />
          </View>

          <View style={[styles.inputRow, { paddingBottom: 10 + insets.bottom }]}>
            <TextInput
              value={mensaje}
              onChangeText={setMensaje}
              placeholder="Escribe tu consulta legal..."
              placeholderTextColor={Colors.textSecondary}
              style={styles.input}
              multiline={true}
              minHeight={45}
              maxHeight={120}
              editable={!isProcessing}
            />

            {isProcessing ? (
              <ActivityIndicator size="small" color={Colors.accentBlue} style={styles.loadingIndicator} />
            ) : (
              <TouchableOpacity
                style={styles.sendButton}
                onPress={handleEnviar}
                disabled={!mensaje.trim()}
              >
                <Text style={styles.sendButtonText}>Enviar</Text>
              </TouchableOpacity>
            )}
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const Colors = {
  primaryDark: '#1A202C',
  accentBlue: '#4A90E2',
  lightBlue: '#63B3ED',
  userMessageBg: '#E2E8F0',
  botMessageBg: '#2D3748',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0AEC0',
  borderColor: '#CBD5E0'
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primaryDark
  },
  container: {
    flex: 1,
    backgroundColor: Colors.primaryDark
  },
  messagesContainer: {
    flex: 1
  },
  chatContainer: {
    flexGrow: 1,
    paddingVertical: 15
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingTop: 10,
    paddingHorizontal: 10,
    backgroundColor: Colors.primaryDark,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.borderColor
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.borderColor,
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
    fontSize: 16,
    color: Colors.primaryDark,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2
  },
  sendButton: {
    backgroundColor: Colors.accentBlue,
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.accentBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  sendButtonText: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: 'bold'
  },
  modeIndicator: {
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  onlineIndicator: {
    backgroundColor: '#4CAF50'
  },
  modeText: {
    color: 'white',
    fontWeight: 'bold'
  },
  loadingIndicator: {
    marginLeft: 10,
    padding: 10
  },
  warningText: {
    color: 'yellow',
    fontSize: 12,
    marginTop: 4
  }
});
