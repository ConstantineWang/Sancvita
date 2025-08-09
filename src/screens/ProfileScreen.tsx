import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { UserProfile } from '../types/navigation';

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  // Mock user profile data
  const userProfile: UserProfile = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    age: 28,
    gender: 'male',
    height: 175,
    weight: 70,
    medicalConditions: ['None'],
    allergies: ['None'],
    medications: ['None'],
    emergencyContact: {
      name: 'Jane Doe',
      phone: '+1 (555) 123-4567',
      relationship: 'Spouse',
    },
  };

  const profileSections = [
    {
      title: 'Personal Information',
      items: [
        { label: 'Name', value: userProfile.name, icon: 'person' },
        { label: 'Email', value: userProfile.email, icon: 'mail' },
        { label: 'Age', value: `${userProfile.age} years`, icon: 'calendar' },
        { label: 'Gender', value: userProfile.gender, icon: 'male-female' },
      ],
    },
    {
      title: 'Health Metrics',
      items: [
        { label: 'Height', value: `${userProfile.height} cm`, icon: 'resize' },
        { label: 'Weight', value: `${userProfile.weight} kg`, icon: 'scale' },
        { label: 'BMI', value: '22.9', icon: 'calculator' },
      ],
    },
    {
      title: 'Medical Information',
      items: [
        { label: 'Medical Conditions', value: userProfile.medicalConditions.join(', '), icon: 'medical' },
        { label: 'Allergies', value: userProfile.allergies.join(', '), icon: 'warning' },
        { label: 'Medications', value: userProfile.medications.join(', '), icon: 'medical-outline' },
      ],
    },
    {
      title: 'Emergency Contact',
      items: [
        { label: 'Name', value: userProfile.emergencyContact.name, icon: 'call' },
        { label: 'Phone', value: userProfile.emergencyContact.phone, icon: 'phone-portrait' },
        { label: 'Relationship', value: userProfile.emergencyContact.relationship, icon: 'people' },
      ],
    },
  ];

  const settingsOptions = [
    {
      title: 'Notifications',
      subtitle: 'Receive health reminders and updates',
      icon: 'notifications',
      type: 'switch',
      value: notificationsEnabled,
      onValueChange: setNotificationsEnabled,
    },
    {
      title: 'Dark Mode',
      subtitle: 'Switch to dark theme',
      icon: 'moon',
      type: 'switch',
      value: darkModeEnabled,
      onValueChange: setDarkModeEnabled,
    },
    {
      title: 'Privacy Settings',
      subtitle: 'Manage data sharing preferences',
      icon: 'shield-checkmark',
      type: 'navigate',
      onPress: () => Alert.alert('Privacy Settings', 'Privacy settings screen would open here'),
    },
    {
      title: 'Export Health Data',
      subtitle: 'Download your health information',
      icon: 'download',
      type: 'navigate',
      onPress: () => Alert.alert('Export Data', 'Data export would start here'),
    },
  ];

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing screen would open here');
  };

  const handleEmergencyCall = () => {
    Alert.alert(
      'Emergency Call',
      'This would initiate an emergency call. In a real app, this would call emergency services.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Emergency', style: 'destructive', onPress: () => {} },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={40} color="#4CAF50" />
            </View>
            <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
              <Ionicons name="create" size={20} color="white" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{userProfile.name}</Text>
          <Text style={styles.userEmail}>{userProfile.email}</Text>
        </View>

        {/* Emergency Call Button */}
        <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergencyCall}>
          <Ionicons name="call" size={24} color="white" />
          <Text style={styles.emergencyButtonText}>Emergency Call</Text>
        </TouchableOpacity>

        {/* Profile Sections */}
        {profileSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item, itemIndex) => (
              <View key={itemIndex} style={styles.profileItem}>
                <View style={styles.profileItemLeft}>
                  <View style={styles.profileItemIcon}>
                    <Ionicons name={item.icon as any} size={20} color="#4CAF50" />
                  </View>
                  <View style={styles.profileItemContent}>
                    <Text style={styles.profileItemLabel}>{item.label}</Text>
                    <Text style={styles.profileItemValue}>{item.value}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ))}

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          {settingsOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.settingItem}
              onPress={option.type === 'navigate' ? option.onPress : undefined}
            >
              <View style={styles.settingItemLeft}>
                <View style={styles.settingItemIcon}>
                  <Ionicons name={option.icon as any} size={20} color="#4CAF50" />
                </View>
                <View style={styles.settingItemContent}>
                  <Text style={styles.settingItemTitle}>{option.title}</Text>
                  <Text style={styles.settingItemSubtitle}>{option.subtitle}</Text>
                </View>
              </View>
              {option.type === 'switch' ? (
                <Switch
                  value={option.value}
                  onValueChange={option.onValueChange}
                  trackColor={{ false: '#e0e0e0', true: '#4CAF50' }}
                  thumbColor="white"
                />
              ) : (
                <Ionicons name="chevron-forward" size={20} color="#ccc" />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>Sancvita Health App v1.0.0</Text>
          <Text style={styles.appInfoSubtext}>Your AI-powered health companion</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profileHeader: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e8f5e8',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#4CAF50',
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#666',
  },
  emergencyButton: {
    backgroundColor: '#F44336',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    marginHorizontal: 20,
    marginVertical: 20,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  emergencyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  profileItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e8f5e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  profileItemContent: {
    flex: 1,
  },
  profileItemLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  profileItemValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e8f5e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  settingItemContent: {
    flex: 1,
  },
  settingItemTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginBottom: 2,
  },
  settingItemSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  appInfoText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  appInfoSubtext: {
    fontSize: 14,
    color: '#999',
  },
});
