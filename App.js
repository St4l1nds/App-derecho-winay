import React, { useState } from 'react';
import { SafeAreaView, View, TextInput, Button, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import ChatMessage from './components/ChatMessage';
import { enviarMensaje } from './services/openRouterService';

export default function App() {
  const [mensaje, setMensaje] = useState('');
  const [mensajes, setMensajes] = useState([]);

  const handleEnviar = async () => {
    if (!mensaje.trim()) return;

    const nuevoMensaje = { role: 'user', content: mensaje };
    const nuevoHistorial = [...mensajes, nuevoMensaje];
    setMensajes(nuevoHistorial);
    setMensaje('');

    const respuestaIA = await enviarMensaje([
      { role: 'system', content: 'Eres un abogado ecuatoriano experto. Responde de forma clara y confiable.' },
      ...nuevoHistorial
    ]);

    setMensajes([...nuevoHistorial, { role: 'assistant', content: respuestaIA }]);
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 20, backgroundColor: '#fff' }}>
      <FlatList
        data={mensajes}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <ChatMessage message={item.content} sender={item.role === 'user' ? 'user' : 'bot'} />
        )}
      />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TextInput
            value={mensaje}
            onChangeText={setMensaje}
            placeholder="Pregunta legal..."
            style={{ flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 10 }}
          />
          <Button title="Enviar" onPress={handleEnviar} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
