import { db, auth } from '../firebase';
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  query,
  where,
  orderBy,
  addDoc,
  updateDoc
} from 'firebase/firestore';

// Guarda o actualiza el chat (metadatos y mensajes)
export const guardarChat = async (chatId, title, mensajes, language = 'es') => {
  const user = auth.currentUser;
  if (!user) return;

  // Guarda o actualiza la metadata del chat
  await setDoc(doc(db, 'chats', chatId), {
    id: chatId,
    userId: user.uid,
    title,
    language,
    updatedAt: Date.now(),
    createdAt: Date.now(),
  }, { merge: true });

  // Guarda todos los mensajes en subcolección 'mensajes'
  const mensajesRef = collection(db, 'chats', chatId, 'mensajes');
  // Borra todos los mensajes anteriores antes de guardar los nuevos (opcional)
  // Lo más eficiente es solo agregar los nuevos, pero aquí sobreescribimos todo para mantenerlo simple
  // Puedes optimizar esto luego si quieres
  const docs = await getDocs(mensajesRef);
  docs.forEach(async d => await deleteDoc(doc(db, 'chats', chatId, 'mensajes', d.id)));

  // Guarda cada mensaje
  for (let m of mensajes) {
    await addDoc(mensajesRef, {
      ...m,
      timestamp: Date.now()
    });
  }
};

// Carga los mensajes de un chat específico
export const cargarChat = async (chatId) => {
  const mensajesRef = collection(db, 'chats', chatId, 'mensajes');
  const q = query(mensajesRef, orderBy('timestamp', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
};

// Carga la lista de chats del usuario actual
export const cargarListaChats = async () => {
  const user = auth.currentUser;
  if (!user) return [];
  const chatsRef = collection(db, 'chats');
  const q = query(chatsRef, where('userId', '==', user.uid), orderBy('updatedAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
};

// Elimina el chat completo (chat + mensajes)
export const eliminarChat = async (chatId) => {
  // Borra los mensajes del chat
  const mensajesRef = collection(db, 'chats', chatId, 'mensajes');
  const mensajes = await getDocs(mensajesRef);
  mensajes.forEach(async (m) => await deleteDoc(doc(db, 'chats', chatId, 'mensajes', m.id)));

  // Borra el chat principal
  await deleteDoc(doc(db, 'chats', chatId));
};
