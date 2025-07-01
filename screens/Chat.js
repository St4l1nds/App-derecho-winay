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
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView, SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import ChatMessage from '../components/ChatMessage';
import { enviarMensaje } from '../services/openRouterService';
import { guardarChat, cargarChat } from '../utils/storage';

const Colors = {
  primaryDark: '#1A202C',
  accentBlue: '#3B82F6',
  lightBlue: '#60A5FA',
  userMessageBg: '#E2E8F0',
  botMessageBg: '#2D3748',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0AEC0',
  borderColor: '#334155'
};

export default function Chat({ route }) {
  const { chatId, language } = route.params;
  const [mensaje, setMensaje] = useState('');
  const [mensajes, setMensajes] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const flatRef = useRef();
  const insets = useSafeAreaInsets();

  // Detecta si el teclado está abierto o cerrado
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboardOpen(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  useEffect(() => {
    const initChat = async () => {
      const loadedMessages = await cargarChat(chatId);
      if (loadedMessages && loadedMessages.length > 0) {
        setMensajes(loadedMessages);
      } else {
        const bienvenida = language === 'qu'
          ? 'Kawsankichu. Ñukaka Ecuador llaqtap hukumanta yachachik kani. Kikillami riksishka yachayta rimari.'
          : 'Soy tu abogado ecuatoriano experto. ¿En qué asunto legal puedo asistirte hoy?';

        setMensajes([{ role: 'assistant', content: bienvenida }]);
      }
    };
    initChat();
  }, [chatId]);

  useEffect(() => {
    if (flatRef.current && mensajes.length > 0) {
      setTimeout(() => {
        flatRef.current.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [mensajes]);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => {
      setTimeout(() => {
        flatRef.current?.scrollToEnd({ animated: true });
      }, 120);
    });
    return () => {
      show.remove();
    };
  }, []);

  const handleEnviar = async () => {
    if (!mensaje.trim()) return;

    const nuevoMensaje = {
      role: 'user',
      content: mensaje
    };

    const historial = [...mensajes, nuevoMensaje];
    setMensajes(historial);
    setMensaje('');
    setIsProcessing(true);

    try {
      const systemMessage = language === 'qu'
        ? 'Ñukaka abogado kani runakuna llaqtap Ecuador hukumanta. Kikillami yachachik kani. Kay rimaykuna llapan kichwapi kanan. Imatak rimanki kastillapi, ñukaka kichwapi tantarikuni, ñukaka kichwapi killkakuni. ¡Ama kastillapi rimaychu! Siempre responde únicamente en kichwa ecuatoriano, no traduzcas ni escribas nada en español.'
        : 'Eres un abogado ecuatoriano experto en leyes ecuatorianas. Responde de forma clara, concisa y confiable, siempre desde la perspectiva legal ecuatoriana.';

      const respuestaIA = await enviarMensaje([
        { role: 'system', content: systemMessage },
        ...historial
      ]);

      const finalMensajes = [
        ...historial,
        { role: 'assistant', content: respuestaIA }
      ];

      setMensajes(finalMensajes);

      const titulo = nuevoMensaje.content.slice(0, 30) + (nuevoMensaje.content.length > 30 ? '...' : '');
      guardarChat(chatId, titulo, finalMensajes, language);

    } catch (error) {
      console.error('Error al enviar mensaje:', error);
      setMensajes([
        ...historial,
        {
          role: 'assistant',
          content: '❌ Ocurrió un error al procesar tu consulta. Intenta de nuevo más tarde.'
        }
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  // Offset dinámico para Android según estado del teclado
  const keyboardOffset = Platform.OS === 'ios'
    ? insets.top
    : keyboardOpen
      ? insets.bottom + 50 // Cuando el teclado está abierto, sube el input más
      : insets.bottom;     // Cuando el teclado está cerrado, deja el input justo sobre los botones

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
        <View style={[styles.languageBanner, { backgroundColor: language === 'qu' ? '#175c10' : '#47441b' }]}>
          <Text style={styles.languageText}>
            {language === 'qu' ? ' Idioma: Kichwa' : ' Idioma: Español'}
          </Text>
        </View>

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={keyboardOffset}
        >
          <View style={styles.container}>
            <View style={styles.messagesContainer}>
              <FlatList
                ref={flatRef}
                data={mensajes}
                keyExtractor={(_, i) => i.toString()}
                renderItem={({ item }) => (
                  <ChatMessage
                    message={item.content}
                    sender={item.role}
                  />
                )}
                contentContainerStyle={styles.chatContainer}
                keyboardShouldPersistTaps="handled"
                onContentSizeChange={() =>
                  setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 60)
                }
                onLayout={() =>
                  setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 60)
                }
                removeClippedSubviews={false}
                extraData={mensajes}
              />
            </View>

            <View style={styles.inputRow}>
              <TextInput
                value={mensaje}
                onChangeText={setMensaje}
                placeholder="Escribe tu consulta legal..."
                placeholderTextColor={Colors.textSecondary}
                style={[styles.input, { textAlignVertical: 'center' }]}
                multiline
                minHeight={45}
                maxHeight={120}
                editable={!isProcessing}
                blurOnSubmit={false}
                returnKeyType="send"
                onSubmitEditing={handleEnviar}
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
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primaryDark
  },
  container: {
    flex: 1,
    backgroundColor: Colors.primaryDark
  },
  languageBanner: {
    padding: 10,
    backgroundColor: '#684f29',
    alignItems: 'center'
  },
  languageText: {
    color: Colors.textPrimary,
    fontWeight: '600',
    fontSize: 14
  },
  messagesContainer: {
    flex: 1
  },
  chatContainer: {
    flexGrow: 1,
    paddingVertical: 15,
    paddingHorizontal: 10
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
  loadingIndicator: {
    marginLeft: 10,
    padding: 10
  }
});
