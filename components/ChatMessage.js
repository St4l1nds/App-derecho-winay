import { Text, View } from 'react-native';

export default function ChatMessage({ message, sender }) {
  const isUser = sender === 'user';

  return (
    <View
      style={{
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        backgroundColor: isUser ? '#DCF8C6' : '#EEE',
        borderRadius: 10,
        marginVertical: 5,
        padding: 10,
        maxWidth: '80%',
      }}
    >
      <Text>{message}</Text>
    </View>
  );
}
