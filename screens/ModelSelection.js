// screens/ModelSelection.js
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { v4 as uuidv4 } from 'uuid';

const ModelSelection = () => {
  const navigation = useNavigation();

  const createNewChat = (language) => {
    const newChatId = uuidv4();
    navigation.navigate('Chat', {
      chatId: newChatId,
      modelType: 'online', // Usamos solo OpenRouter, así que es siempre online
      language // 'es' para español, 'qu' para kichwa
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecciona el idioma para tu consulta legal</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => createNewChat('es')}
      >
        <Text style={styles.buttonText}>Español</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => createNewChat('qu')}
      >
        <Text style={styles.buttonText}>Kichwa</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    padding: 20,
  },
  title: {
    fontSize: 20,
    color: 'white',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 8,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ModelSelection;
