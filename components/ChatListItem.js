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

export default function ChatListItem({ title, onPress, date }) { // Agregamos 'date' si quieres mostrarlo
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
          {title || "Consulta sin título"} {/* Muestra un título por defecto si no hay */}
        </Text>
        {date && ( // Muestra la fecha solo si está presente
          <Text style={styles.dateText}>{new Date(date).toLocaleDateString('es-EC', {
            year: 'numeric', month: 'short', day: 'numeric'
          })}</Text>
        )}
      </View>
      {/* Puedes añadir un icono de flecha si deseas un diseño más interactivo */}
      {/* <MaterialIcons name="chevron-right" size={24} color={Colors.textSecondary} /> */}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: Colors.listItemBg, // Fondo oscuro para el item
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12, // Bordes más redondeados
    marginVertical: 6, // Espacio entre ítems
    flexDirection: 'row', // Para alinear título/fecha y posible icono
    justifyContent: 'space-between', // Para empujar la fecha a la derecha
    alignItems: 'center',
    // Sombras para los ítems de la lista
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.20,
    shadowRadius: 2.62,
    elevation: 4,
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
});