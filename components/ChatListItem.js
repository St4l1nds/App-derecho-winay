import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

// Colores definidos para reutilizar fácilmente (deben ser los mismos que en Home.js y Chat.js)
const Colors = {
  primaryDark: '#1A202C',
  accentBlue: '#4A90E2',
  lightBlue: '#63B3ED',
  listItemBg: '#2D3748', // Fondo item de lista
  textPrimary: '#FFFFFF', // Texto en fondos oscuros
  textSecondary: '#A0AEC0', // Texto secundario / placeholder
  borderColor: '#CBD5E0', // Bordes / Separadores
};

export default function ChatListItem({ title, onPress, date, modelType }) { // Agregamos 'date' si quieres mostrarlo
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
  <View style={styles.leftColumn}>
    <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
      {title || "Consulta sin título"}
    </Text>
    {date && (
      <Text style={styles.dateText}>
        {new Date(date).toLocaleDateString('es-EC', {
          year: 'numeric', month: 'short', day: 'numeric'
        })}
      </Text>
    )}
  </View>

  <View style={styles.rightColumn}>
    {modelType && (
      <Text style={[
        styles.modeLabel,
        modelType === 'online' ? styles.online : styles.offline
      ]}>
        {modelType === 'online' ? 'Online' : 'Dialogflow'}
      </Text>
    )}
  </View>
</TouchableOpacity>


  );
}

const styles = StyleSheet.create({
  item: {
  backgroundColor: Colors.listItemBg,
  paddingVertical: 15,
  paddingHorizontal: 20,
  borderRadius: 12,
  marginVertical: 6,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.20,
  shadowRadius: 2.62,
  elevation: 4,
},
leftColumn: {
  flex: 1,
  marginRight: 10,
},
rightColumn: {
  justifyContent: 'flex-end',
  alignItems: 'flex-end',
},
title: {
  fontSize: 18,
  fontWeight: '600',
  color: Colors.textPrimary,
  marginBottom: 4,
},
dateText: {
  fontSize: 13,
  color: Colors.textSecondary,
},
modeLabel: {
  fontSize: 12,
  fontWeight: 'bold',
  paddingHorizontal: 8,
  paddingVertical: 3,
  borderRadius: 6,
  color: '#fff',
  overflow: 'hidden',
  marginTop: 5,
},
online: {
  backgroundColor: '#4CAF50',
},
offline: {
  backgroundColor: '#FF9800',
},
  textContainer: {
    flex: 1, // Para que el texto ocupe el espacio y no se superponga con iconos
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600', // Un poco más de negrita
    color: Colors.textPrimary, // Texto blanco principal
    marginBottom: 4, // Espacio debajo del título
  },
  dateText: {
    fontSize: 13,
    color: Colors.textSecondary, // Texto gris suave para la fecha
  },
modeLabel: {
  fontSize: 12,
  fontWeight: 'bold',
  paddingHorizontal: 8,
  paddingVertical: 3,
  borderRadius: 6,
  color: '#fff',
  overflow: 'hidden',
},

tagContainer: {
  position: 'absolute',
  bottom: 10,
  right: 15,
},
});