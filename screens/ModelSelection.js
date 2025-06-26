// screens/ModelSelection.js
// screens/ModelSelection.js
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { v4 as uuidv4 } from 'uuid';

const ModelSelection = () => {
  const navigation = useNavigation();

  const createNewChat = (modelType) => {
    const newChatId = uuidv4();
    navigation.navigate('Chat', { 
      chatId: newChatId,
      modelType
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecciona un modo de operación</Text>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => createNewChat('online')}
      >
        <Text style={styles.buttonText}>Modelo Online (IA con Internet)</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => createNewChat('offline')}
      >
        <Text style={styles.buttonText}>Dialogflow (Offline)</Text>
      </TouchableOpacity>
    </View>
  );
};

// ... estilos existentes ...

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A202C',
    padding: 20,
  },
  title: {
    fontSize: 20,
    color: 'white',
    marginBottom: 30,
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
  },
});

export default ModelSelection;