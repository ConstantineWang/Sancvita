import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import { ChatMessage } from '../types/navigation';

type AIChatScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

export default function AIChatScreen() {
  const navigation = useNavigation<AIChatScreenNavigationProp>();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: "Hello! I'm your AI health assistant. I can help you with general health questions, wellness tips, and basic medical information. Please note that I'm not a substitute for professional medical advice. What would you like to know?",
      isUser: false,
      timestamp: new Date(),
      type: 'text',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const quickQuestions = [
    'How can I improve my sleep?',
    'What are healthy breakfast options?',
    'How much water should I drink daily?',
    'Tips for stress management',
    'Exercise recommendations',
  ];

  const simulateAIResponse = async (userMessage: string) => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let aiResponse = '';
    
    // Simple keyword-based responses for demo purposes
    if (userMessage.toLowerCase().includes('sleep')) {
      aiResponse = "Getting quality sleep is crucial for health. Try these tips:\n\n• Maintain a consistent sleep schedule\n• Create a relaxing bedtime routine\n• Keep your bedroom cool and dark\n• Avoid screens 1 hour before bed\n• Exercise regularly, but not close to bedtime\n\nAim for 7-9 hours of sleep per night for optimal health.";
    } else if (userMessage.toLowerCase().includes('water') || userMessage.toLowerCase().includes('drink')) {
      aiResponse = "Hydration is essential! General guidelines:\n\n• Drink 8-10 glasses (2-2.5 liters) daily\n• More if you're active or in hot weather\n• Listen to your body's thirst signals\n• Monitor urine color (should be light yellow)\n• Include water-rich foods like fruits and vegetables\n\nRemember, individual needs vary based on activity level, climate, and health conditions.";
    } else if (userMessage.toLowerCase().includes('stress') || userMessage.toLowerCase().includes('anxiety')) {
      aiResponse = "Managing stress is important for overall health:\n\n• Practice deep breathing exercises\n• Try meditation or mindfulness\n• Regular physical activity\n• Maintain social connections\n• Get adequate sleep\n• Consider yoga or tai chi\n• Limit caffeine and alcohol\n\nIf stress becomes overwhelming, consider speaking with a mental health professional.";
    } else if (userMessage.toLowerCase().includes('exercise') || userMessage.toLowerCase().includes('workout')) {
      aiResponse = "Regular exercise offers numerous health benefits:\n\n• Aim for 150 minutes of moderate activity weekly\n• Include strength training 2-3 times per week\n• Find activities you enjoy\n• Start slowly and gradually increase intensity\n• Mix cardio, strength, and flexibility training\n• Listen to your body and rest when needed\n\nAlways consult your doctor before starting a new exercise program.";
    } else if (userMessage.toLowerCase().includes('breakfast') || userMessage.toLowerCase().includes('meal')) {
      aiResponse = "A healthy breakfast should include:\n\n• Protein: eggs, Greek yogurt, nuts\n• Complex carbs: whole grains, oats\n• Healthy fats: avocado, nut butter\n• Fiber: fruits, vegetables\n• Examples: oatmeal with berries and nuts, Greek yogurt parfait, whole grain toast with avocado\n\nAvoid sugary cereals and pastries. A balanced breakfast helps maintain energy and focus throughout the day.";
    } else {
      aiResponse = "Thank you for your question about health and wellness. While I can provide general information and tips, please remember:\n\n• I'm not a substitute for professional medical advice\n• Always consult healthcare providers for specific medical concerns\n• Individual health needs vary\n• Seek immediate medical attention for emergencies\n\nIs there a specific health topic you'd like to learn more about?";
    }

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text: aiResponse,
      isUser: false,
      timestamp: new Date(),
      type: 'text',
    };

    setMessages(prev => [...prev, newMessage]);
    setIsLoading(false);
  };

  const handleSendMessage = () => {
    if (inputText.trim() === '') return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date(),
      type: 'text',
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    
    // Simulate AI response
    simulateAIResponse(inputText.trim());
  };

  const handleQuickQuestion = (question: string) => {
    setInputText(question);
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => (
    <View style={[
      styles.messageContainer,
      item.isUser ? styles.userMessage : styles.aiMessage
    ]}>
      <View style={[
        styles.messageBubble,
        item.isUser ? styles.userBubble : styles.aiBubble
      ]}>
        <Text style={[
          styles.messageText,
          item.isUser ? styles.userText : styles.aiText
        ]}>
          {item.text}
        </Text>
        <Text style={styles.timestamp}>
          {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    </View>
  );

  useEffect(() => {
    if (flatListRef.current && messages.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Health Assistant</Text>
        <TouchableOpacity
          style={styles.historyButton}
          onPress={() => navigation.navigate('ChatHistory' as any)}
        >
          <Ionicons name="time" size={24} color="#4CAF50" />
        </TouchableOpacity>
      </View>

      {/* Quick Questions */}
      <View style={styles.quickQuestionsContainer}>
        <Text style={styles.quickQuestionsTitle}>Quick Questions:</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={quickQuestions}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.quickQuestionButton}
              onPress={() => handleQuickQuestion(item)}
            >
              <Text style={styles.quickQuestionText}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Chat Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        style={styles.messagesList}
        showsVerticalScrollIndicator={false}
      />

      {/* Loading Indicator */}
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="#4CAF50" />
          <Text style={styles.loadingText}>AI is thinking...</Text>
        </View>
      )}

      {/* Input Section */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}
      >
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask about your health..."
            placeholderTextColor="#999"
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              inputText.trim() === '' && styles.sendButtonDisabled
            ]}
            onPress={handleSendMessage}
            disabled={inputText.trim() === ''}
          >
            <Ionicons
              name="send"
              size={20}
              color={inputText.trim() === '' ? '#ccc' : 'white'}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  historyButton: {
    padding: 8,
  },
  quickQuestionsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  quickQuestionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  quickQuestionButton: {
    backgroundColor: '#e8f5e8',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  quickQuestionText: {
    color: '#4CAF50',
    fontSize: 12,
    fontWeight: '500',
  },
  messagesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  messageContainer: {
    marginVertical: 8,
    flexDirection: 'row',
  },
  userMessage: {
    justifyContent: 'flex-end',
  },
  aiMessage: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 15,
    borderRadius: 20,
  },
  userBubble: {
    backgroundColor: '#4CAF50',
    borderBottomRightRadius: 5,
  },
  aiBubble: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: 'white',
  },
  aiText: {
    color: '#333',
  },
  timestamp: {
    fontSize: 11,
    color: '#999',
    marginTop: 5,
    alignSelf: 'flex-end',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  loadingText: {
    marginLeft: 10,
    color: '#666',
    fontSize: 14,
  },
  inputContainer: {
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingTop: 12,
    maxHeight: 100,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#f9f9f9',
  },
  sendButton: {
    backgroundColor: '#4CAF50',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  sendButtonDisabled: {
    backgroundColor: '#e0e0e0',
  },
});
