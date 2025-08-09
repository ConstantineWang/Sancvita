import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { HealthTip } from '../types/navigation';

export default function HealthTipsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All', icon: 'apps' },
    { id: 'nutrition', name: 'Nutrition', icon: 'nutrition' },
    { id: 'exercise', name: 'Exercise', icon: 'fitness' },
    { id: 'mental-health', name: 'Mental Health', icon: 'happy' },
    { id: 'prevention', name: 'Prevention', icon: 'shield-checkmark' },
  ];

  const healthTips: HealthTip[] = [
    {
      id: '1',
      title: 'Stay Hydrated Throughout the Day',
      content: 'Drinking enough water is crucial for maintaining good health. Aim for 8-10 glasses daily, and more if you\'re active. Water helps with digestion, circulation, and temperature regulation.',
      category: 'nutrition',
      readTime: 2,
      createdAt: new Date(),
    },
    {
      id: '2',
      title: 'Get Regular Exercise',
      content: 'Aim for at least 150 minutes of moderate aerobic activity or 75 minutes of vigorous activity each week. Include strength training exercises at least twice a week.',
      category: 'exercise',
      readTime: 3,
      createdAt: new Date(),
    },
    {
      id: '3',
      title: 'Practice Stress Management',
      content: 'Chronic stress can negatively impact your health. Try meditation, deep breathing exercises, yoga, or spending time in nature to reduce stress levels.',
      category: 'mental-health',
      readTime: 4,
      createdAt: new Date(),
    },
    {
      id: '4',
      title: 'Eat a Balanced Diet',
      content: 'Include plenty of fruits, vegetables, whole grains, lean proteins, and healthy fats in your diet. Limit processed foods, added sugars, and excessive salt.',
      category: 'nutrition',
      readTime: 3,
      createdAt: new Date(),
    },
    {
      id: '5',
      title: 'Get Adequate Sleep',
      content: 'Most adults need 7-9 hours of quality sleep per night. Establish a regular sleep schedule and create a relaxing bedtime routine.',
      category: 'prevention',
      readTime: 2,
      createdAt: new Date(),
    },
    {
      id: '6',
      title: 'Practice Good Hygiene',
      content: 'Wash your hands regularly, especially before eating and after using the bathroom. This simple habit can prevent many infections and illnesses.',
      category: 'prevention',
      readTime: 1,
      createdAt: new Date(),
    },
    {
      id: '7',
      title: 'Limit Screen Time',
      content: 'Excessive screen time can affect sleep quality and mental health. Take regular breaks and set limits on device usage, especially before bedtime.',
      category: 'mental-health',
      readTime: 2,
      createdAt: new Date(),
    },
    {
      id: '8',
      title: 'Stay Socially Connected',
      content: 'Maintaining social connections is important for mental and emotional well-being. Make time for friends and family, and consider joining community groups.',
      category: 'mental-health',
      readTime: 3,
      createdAt: new Date(),
    },
  ];

  const filteredTips = selectedCategory === 'all' 
    ? healthTips 
    : healthTips.filter(tip => tip.category === selectedCategory);

  const renderHealthTip = ({ item }: { item: HealthTip }) => (
    <View style={styles.tipCard}>
      <View style={styles.tipHeader}>
        <View style={styles.categoryBadge}>
          <Ionicons 
            name={getCategoryIcon(item.category)} 
            size={16} 
            color="#4CAF50" 
          />
          <Text style={styles.categoryText}>
            {getCategoryName(item.category)}
          </Text>
        </View>
        <Text style={styles.readTime}>{item.readTime} min read</Text>
      </View>
      <Text style={styles.tipTitle}>{item.title}</Text>
      <Text style={styles.tipContent}>{item.content}</Text>
    </View>
  );

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'nutrition': return 'nutrition';
      case 'exercise': return 'fitness';
      case 'mental-health': return 'happy';
      case 'prevention': return 'shield-checkmark';
      default: return 'medical';
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'nutrition': return 'Nutrition';
      case 'exercise': return 'Exercise';
      case 'mental-health': return 'Mental Health';
      case 'prevention': return 'Prevention';
      default: return 'General';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Health Tips</Text>
        <Text style={styles.headerSubtitle}>Daily wellness guidance</Text>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryButton,
                selectedCategory === item.id && styles.categoryButtonActive
              ]}
              onPress={() => setSelectedCategory(item.id)}
            >
              <Ionicons 
                name={item.icon as any} 
                size={20} 
                color={selectedCategory === item.id ? 'white' : '#4CAF50'} 
              />
              <Text style={[
                styles.categoryButtonText,
                selectedCategory === item.id && styles.categoryButtonTextActive
              ]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Health Tips */}
      <FlatList
        data={filteredTips}
        renderItem={renderHealthTip}
        keyExtractor={(item) => item.id}
        style={styles.tipsList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.tipsListContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  categoriesContainer: {
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 8,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  categoryButtonActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  categoryButtonText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
  },
  categoryButtonTextActive: {
    color: 'white',
  },
  tipsList: {
    flex: 1,
  },
  tipsListContent: {
    padding: 20,
  },
  tipCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  categoryText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '600',
    color: '#4CAF50',
  },
  readTime: {
    fontSize: 12,
    color: '#999',
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    lineHeight: 24,
  },
  tipContent: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
