import AsyncStorage from '@react-native-async-storage/async-storage';

export const guardarChat = async (chatId, title, mensajes, language = 'es') => {
  await AsyncStorage.setItem(`chat-${chatId}`, JSON.stringify(mensajes));
  const lista = await AsyncStorage.getItem('chats');
  let chats = lista ? JSON.parse(lista) : [];

  const chatExistente = chats.find(c => c.id === chatId);
  if (!chatExistente) {
    chats.push({ id: chatId, title, language });
  } else {
    // Actualiza el idioma si cambió
    chatExistente.language = language;
  }

  await AsyncStorage.setItem('chats', JSON.stringify(chats));
};


export const cargarChat = async (chatId) => {
  const data = await AsyncStorage.getItem(`chat-${chatId}`);
  return data ? JSON.parse(data) : [];
};

export const cargarListaChats = async () => {
  const lista = await AsyncStorage.getItem('chats');
  return lista ? JSON.parse(lista) : [];
};

// Borra el chat individual (mensajes + metadatos)
export const eliminarChat = async (chatId) => {
  await AsyncStorage.removeItem(`chat-${chatId}`);
  const lista = await AsyncStorage.getItem('chats');
  let chats = lista ? JSON.parse(lista) : [];
  chats = chats.filter(c => c.id !== chatId);
  await AsyncStorage.setItem('chats', JSON.stringify(chats));
};
