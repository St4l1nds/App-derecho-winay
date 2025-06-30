import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Markdown from 'react-native-markdown-display';
import * as Clipboard from 'expo-clipboard';
import { MaterialIcons } from '@expo/vector-icons';

const Colors = {
  primaryDark: '#1A202C',
  userMessageBg: '#E2E8F0',
  botMessageBg: '#2D3748',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0AEC0',
  copyIcon: '#94A3B8',
};

export default function ChatMessage({ message, sender }) {
  const isUser = sender === 'user';

  const copiarAlPortapapeles = async () => {
    await Clipboard.setStringAsync(message);
  };

  return (
    <View style={[
      styles.messageContainer,
      isUser ? styles.userMessageContainer : styles.botMessageContainer
    ]}>
      <View style={[
        styles.messageBubble,
        isUser ? styles.userMessageBubble : styles.botMessageBubble
      ]}>
        <Markdown style={isUser ? markdownUserStyles : markdownBotStyles}>
          {message}
        </Markdown>

        <TouchableOpacity onPress={copiarAlPortapapeles} style={styles.copyButton}>
          <MaterialIcons name="content-copy" size={16} color={Colors.copyIcon} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  messageContainer: {
    flexDirection: 'row',
    marginVertical: 4,
    maxWidth: '80%',
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
  },
  botMessageContainer: {
    justifyContent: 'flex-start',
    alignSelf: 'flex-start',
  },
  messageBubble: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 18,
    position: 'relative',
  },
  userMessageBubble: {
    backgroundColor: Colors.userMessageBg,
    borderBottomRightRadius: 4,
  },
  botMessageBubble: {
    backgroundColor: Colors.botMessageBg,
    borderBottomLeftRadius: 4,
  },
  copyButton: {
    position: 'absolute',
    bottom: 6,
    right: 8,
    padding: 4,
  },
});

const markdownUserStyles = {
  body: {
    color: Colors.primaryDark,
    fontSize: 15,
    lineHeight: 22,
  },
};

const markdownBotStyles = {
  body: {
    color: Colors.textPrimary,
    fontSize: 15,
    lineHeight: 22,
  },
};
