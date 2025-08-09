# Sancvita Health App

A modern, AI-powered mobile health application built with React Native and Expo, designed to provide personalized health advice and wellness guidance.

## 🚀 Features

### Core Features
- **AI Health Chat**: Intelligent health consultation with AI-powered responses
- **Health Tips**: Categorized wellness advice and daily health guidance
- **User Profile**: Comprehensive health data management
- **Chat History**: Track and review previous health consultations
- **Emergency Access**: Quick emergency contact and call functionality

### AI Chat Capabilities
- Personalized health advice
- Quick question suggestions
- Real-time chat interface
- Health topic categorization
- Professional medical disclaimers

### Health Categories
- Nutrition and diet advice
- Exercise recommendations
- Mental health support
- Preventive care tips
- General wellness guidance

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation v6
- **UI Components**: React Native Elements + React Native Paper
- **Icons**: Expo Vector Icons
- **State Management**: React Hooks
- **Storage**: AsyncStorage (ready for implementation)
- **Styling**: StyleSheet with modern design principles

## 📱 Screenshots

The app includes:
- **Home Screen**: Dashboard with quick actions and health summary
- **AI Chat Screen**: Interactive health consultation interface
- **Health Tips Screen**: Categorized wellness information
- **Profile Screen**: User health data and settings
- **Chat History Screen**: Previous consultation records

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sancvita-health-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

### Development Commands

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run tests
npm test

# Lint code
npm run lint

# Build for production
expo build:ios
expo build:android
```

## 🏗 Project Structure

```
src/
├── components/          # Reusable UI components
├── screens/            # App screens
│   ├── HomeScreen.tsx
│   ├── AIChatScreen.tsx
│   ├── HealthTipsScreen.tsx
│   ├── ProfileScreen.tsx
│   └── ChatHistoryScreen.tsx
├── navigation/         # Navigation configuration
├── types/             # TypeScript type definitions
├── services/          # API and business logic
└── utils/             # Helper functions
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
EXPO_PUBLIC_API_URL=your_api_url_here
EXPO_PUBLIC_AI_SERVICE_KEY=your_ai_service_key
```

### App Configuration
- Update `app.json` for app metadata
- Modify `tsconfig.json` for TypeScript settings
- Customize theme colors in component styles

## 🎨 Customization

### Theme Colors
The app uses a health-focused color palette:
- Primary: `#4CAF50` (Green)
- Secondary: `#2196F3` (Blue)
- Accent: `#9C27B0` (Purple)
- Warning: `#F44336` (Red)

### Styling
- Modern card-based design
- Consistent spacing and typography
- Responsive layouts
- Platform-specific optimizations

## 🔒 Security & Privacy

- Local data storage
- No sensitive data transmission
- Medical disclaimers
- Professional advice warnings
- Emergency contact protection

## 🚨 Important Notes

### Medical Disclaimer
This app provides general health information and is **NOT** a substitute for professional medical advice. Always consult healthcare providers for specific medical concerns.

### Emergency Situations
For medical emergencies, call emergency services immediately. The app's emergency features are for convenience only.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

## 🔮 Future Enhancements

- Real AI service integration
- Health data synchronization
- Medication reminders
- Symptom tracking
- Telemedicine integration
- Health goal setting
- Community features

## 📊 Performance

- Optimized rendering with FlatList
- Efficient state management
- Minimal re-renders
- Smooth animations
- Fast navigation

---

**Built with ❤️ for better health and wellness**
