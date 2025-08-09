export type RootStackParamList = {
  Main: undefined;
  ChatHistory: undefined;
};

export type TabParamList = {
  Home: undefined;
  'AI Chat': undefined;
  'Health Tips': undefined;
  Profile: undefined;
};

export type ChatMessage = {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  type: 'text' | 'image' | 'file';
};

export type ChatSession = {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
};

export type HealthTip = {
  id: string;
  title: string;
  content: string;
  category: 'nutrition' | 'exercise' | 'mental-health' | 'prevention' | 'general';
  imageUrl?: string;
  readTime: number; // in minutes
  createdAt: Date;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  height?: number; // in cm
  weight?: number; // in kg
  medicalConditions?: string[];
  allergies?: string[];
  medications?: string[];
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
};
