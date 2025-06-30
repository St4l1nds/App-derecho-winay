// components/ChatMessage.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Colors = {
  primaryDark: '#1A202C',
  userMessageBg: '#E2E8F0',
  botMessageBg: '#2D3748',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0AEC0',
};

export default function ChatMessage({ message, sender }) {
  const isUser = sender === 'user';

  return (
    <View style={[
      styles.messageContainer,
      isUser ? styles.userMessageContainer : styles.botMessageContainer
    ]}>
      <View style={[
        styles.messageBubble,
        isUser ? styles.userMessageBubble : styles.botMessageBubble
      ]}>
        <Text style={[
          styles.messageText,
          isUser ? styles.userMessageText : styles.botMessageText
        ]}>
          {message}
        </Text>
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.00,
    elevation: 1,
  },
  userMessageBubble: {
    backgroundColor: Colors.userMessageBg,
    borderBottomRightRadius: 4,
  },
  botMessageBubble: {
    backgroundColor: Colors.botMessageBg,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
  },
  userMessageText: {
    color: Colors.primaryDark,
  },
  botMessageText: {
    color: Colors.textPrimary,
  },
});
