import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons'; // Asegúrate de tenerlo instalado

const Colors = {
  primaryDark: '#1A202C',
  listItemBg: '#2D3748',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0AEC0',
  tagKichwa: '#175c10',
  tagSpanish: '#47441b',
  danger: '#DC2626',
};

export default function ChatListItem({ title, onPress, date, language, onDelete }) {
  const isKichwa = language === 'qu';

  return (
    <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.leftColumn}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
          {title || 'Consulta sin título'}
        </Text>
        {date && (
          <Text style={styles.dateText}>
            {new Date(date).toLocaleDateString('es-EC', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </Text>
        )}
      </View>

      <View style={styles.rightColumn}>
        <View style={styles.row}>
          <View
            style={[
              styles.languageTag,
              { backgroundColor: isKichwa ? Colors.tagKichwa : Colors.tagSpanish },
            ]}
          >
            <Text style={styles.languageText}>{isKichwa ? 'KI' : 'ES'}</Text>
          </View>

          <TouchableOpacity onPress={onDelete} style={styles.trashButton}>
            <MaterialIcons name="delete" size={22} color={Colors.danger} />
          </TouchableOpacity>
        </View>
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2.62,
    elevation: 4,
  },
  leftColumn: {
    flex: 1,
    marginRight: 10,
  },
  rightColumn: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10, // O usa marginLeft si tu versión de React Native no soporta "gap"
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
  languageTag: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minWidth: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  languageText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
  },
  trashButton: {
    marginLeft: -2,
    padding: 4,
  },
});
