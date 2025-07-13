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
  Animated,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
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

// Loader de dots animados estilo pro
function TypingBubble() {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateDot = (dot, delay) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, {
            toValue: -7,
            duration: 170,
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 170,
            useNativeDriver: true,
          }),
        ])
      );

    const anim1 = animateDot(dot1, 0);
    const anim2 = animateDot(dot2, 120);
    const anim3 = animateDot(dot3, 240);

    anim1.start();
    anim2.start();
    anim3.start();

    return () => {
      anim1.stop();
      anim2.stop();
      anim3.stop();
    };
  }, []);

  return (
    <View style={stylesPro.typingContainer}>
      <View style={stylesPro.bubble}>
        <View style={{ flexDirection: 'row', alignItems: 'center', minWidth: 60 }}>
          <Animated.View style={[stylesPro.dot, { transform: [{ translateY: dot1 }] }]} />
          <Animated.View style={[stylesPro.dot, { transform: [{ translateY: dot2 }] }]} />
          <Animated.View style={[stylesPro.dot, { transform: [{ translateY: dot3 }] }]} />
        </View>
        <Text style={stylesPro.typingText}>Asistente respondiendo</Text>
      </View>
    </View>
  );
}

const stylesPro = StyleSheet.create({
  typingContainer: {
    alignSelf: 'flex-start',
    marginVertical: 6,
    maxWidth: '80%',
  },
  bubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D3748',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 1.5,
    elevation: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#60A5FA',
    marginHorizontal: 3,
  },
  typingText: {
    color: '#94A3B8',
    fontSize: 14,
    fontStyle: 'italic',
    marginLeft: 12,
  }
});

export default function Chat({ route }) {
  const { chatId, language } = route.params;
  const [mensaje, setMensaje] = useState('');
  const [mensajes, setMensajes] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const flatRef = useRef();
  const insets = useSafeAreaInsets();
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const navigation = useNavigation();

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

  const handleEnviar = async () => {
    if (!mensaje.trim()) return;

    const nuevoMensaje = { role: 'user', content: mensaje };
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

      const finalMensajes = [...historial, { role: 'assistant', content: respuestaIA }];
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

  const keyboardOffset = Platform.OS === 'ios'
    ? insets.top + 56
    : insets.top + 56;

  // Mensajes + animación si está procesando
  const mensajesConTyping = isProcessing
    ? [...mensajes, { role: 'typing', content: '' }]
    : mensajes;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors.primaryDark }]}>
      {/* Header personalizado minimalista */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.lightBlue} />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Consulta Legal</Text>
          <View style={[
            styles.languageBanner,
            { backgroundColor: language === 'qu' ? '#175c10' : '#47441b' }
          ]}>
            <Text style={styles.languageText}>
              {language === 'qu' ? 'Kichwa' : 'Español'}
            </Text>
          </View>
        </View>
      </View>

      {/* Área de mensajes */}
      <View style={styles.messagesContainer}>
        <FlatList
          ref={flatRef}
          data={mensajesConTyping}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) =>
            item.role === 'typing'
              ? <TypingBubble />
              : <ChatMessage message={item.content} sender={item.role} />
          }
          contentContainerStyle={styles.chatContainer}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() => setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 60)}
          onLayout={() => setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 60)}
          removeClippedSubviews={false}
          extraData={mensajesConTyping}
        />
      </View>

      {/* Área de entrada */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={keyboardOffset}
        style={styles.inputContainer}
      >
        <View style={styles.inputRow}>
          <TextInput
            value={mensaje}
            onChangeText={setMensaje}
            placeholder="Escribe tu consulta legal..."
            placeholderTextColor={Colors.textSecondary}
            style={styles.input}
            multiline
            minHeight={45}
            maxHeight={120}
            editable={!isProcessing}
            blurOnSubmit={false}
            returnKeyType="send"
            onSubmitEditing={handleEnviar}
          />
          {isProcessing ? (
            <View style={{ width: 64, alignItems: 'center', justifyContent: 'center', marginLeft: 8 }}>
              {/* Espacio para que el botón no se mueva */}
            </View>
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
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryDark,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.borderColor,
    paddingBottom: 8,
  },
  backButton: {
    padding: 10,
    marginLeft: 8,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  languageBanner: {
    height: 24,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  languageText: {
    color: Colors.textPrimary,
    fontWeight: '500',
    fontSize: 12,
  },
  messagesContainer: {
    flex: 1,
    backgroundColor: Colors.primaryDark,
  },
  chatContainer: {
    flexGrow: 1,
    paddingTop: 8,
    paddingBottom: 15,
    paddingHorizontal: 10
  },
  inputContainer: {
    position: 'relative',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingTop: 8,
    paddingBottom: 8,
    paddingHorizontal: 12,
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
    textAlignVertical: 'center',
    minHeight: 45
  },
  sendButton: {
    backgroundColor: Colors.accentBlue,
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  sendButtonText: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: 'bold'
  },
});
