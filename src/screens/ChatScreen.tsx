import React, {useState} from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {ChatMessage, usePet} from '../context/PetContext';

const ChatScreen = () => {
  const {messages, addMessage, petProfile, themeColor} = usePet();
  const [draft, setDraft] = useState('');

  const handleSend = () => {
    if (!draft.trim()) {
      return;
    }
    addMessage(draft.trim(), 'user');
    setDraft('');
  };

  const renderItem = ({item}: {item: ChatMessage}) => {
    const isUser = item.from === 'user';
    return (
      <View
        style={[
          styles.message,
          isUser ? styles.userMessage : styles.petMessage,
        ]}>
        <Text style={styles.author}>{isUser ? '나' : petProfile.name}</Text>
        <Text style={styles.messageText}>{item.text}</Text>
        <Text style={styles.timestamp}>{new Date(item.createdAt).toLocaleTimeString()}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flexGrow}
        behavior={Platform.select({ios: 'padding', android: undefined})}>
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
        <View style={styles.composer}>
          <TextInput
            style={styles.input}
            placeholder={`${petProfile.name}에게 마음을 전해보세요`}
            placeholderTextColor="#94a3b8"
            value={draft}
            onChangeText={setDraft}
            multiline
          />
          <TouchableOpacity
            accessibilityRole="button"
            style={[
              styles.sendButton,
              {backgroundColor: themeColor},
              draft.trim().length === 0 && styles.sendButtonDisabled,
            ]}
            disabled={draft.trim().length === 0}
            onPress={handleSend}>
            <Ionicons name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6fb',
  },
  flexGrow: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
  message: {
    padding: 12,
    borderRadius: 16,
    maxWidth: '85%',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#dbeafe',
    borderBottomRightRadius: 4,
  },
  petMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 4,
  },
  author: {
    fontSize: 12,
    color: '#475569',
    marginBottom: 4,
  },
  messageText: {
    fontSize: 16,
    color: '#0f172a',
  },
  timestamp: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 6,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5f5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
    color: '#0f172a',
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.4,
  },
});

export default ChatScreen;

