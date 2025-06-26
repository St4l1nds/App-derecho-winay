import NetInfo from '@react-native-community/netinfo';

// Verificar conexión a internet
export const checkInternetConnection = async () => {
  const state = await NetInfo.fetch();
  return state.isConnected;
};

// Listener para cambios de conexión
export const onConnectionChange = (callback) => {
  return NetInfo.addEventListener(callback);
};