import AsyncStorage from '@react-native-async-storage/async-storage';

export const guardarChat = async (chatId, title, mensajes) => {
  await AsyncStorage.setItem(`chat-${chatId}`, JSON.stringify(mensajes));
  const lista = await AsyncStorage.getItem('chats');
  let chats = lista ? JSON.parse(lista) : [];
  if (!chats.find(c => c.id === chatId)) {
    chats.push({ id: chatId, title });
    await AsyncStorage.setItem('chats', JSON.stringify(chats));
  }
};

export const cargarChat = async (chatId) => {
  const data = await AsyncStorage.getItem(`chat-${chatId}`);
  return data ? JSON.parse(data) : [];
};

export const cargarListaChats = async () => {
  const lista = await AsyncStorage.getItem('chats');
  return lista ? JSON.parse(lista) : [];
};
