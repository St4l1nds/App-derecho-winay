import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

const Colors = {
  primaryDark: '#1A202C',
  listItemBg: '#2D3748',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0AEC0',
};

export default function ChatListItem({ title, onPress, date, language }) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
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
        {language && (
          <Text style={styles.languageTag}>
            {language === 'qu' ? 'Kichwa' : 'Español'}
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
  languageTag: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: '#60A5FA', // Azul suave
    color: '#fff',
    marginTop: 5,
  },
});
