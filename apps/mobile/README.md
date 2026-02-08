# Nexia Mobile App

Application mobile React Native (Expo) pour Nexia - Entertainment Tracking & Recommendation Platform.

## Stack

-   **Framework**: React Native avec Expo
-   **Router**: Expo Router (file-based routing)
-   **State Management**: Zustand
-   **Authentication**: Firebase Auth
-   **HTTP Client**: Axios

## Getting Started

### Prerequisites

-   Node.js >= 18
-   Expo CLI (`npm install -g expo-cli`)
-   iOS Simulator (Mac) ou Android Emulator

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### Environment Variables

Créez un fichier `.env` :

```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api/v1
EXPO_PUBLIC_FIREBASE_API_KEY=your-api-key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
EXPO_PUBLIC_FIREBASE_APP_ID=your-app-id
```

## Structure

```
├── app/                    # Expo Router screens
│   ├── (auth)/            # Auth screens
│   ├── (tabs)/            # Main tab screens
│   └── media/             # Media detail screens
├── src/
│   ├── components/        # Reusable components
│   ├── config/            # Configuration files
│   ├── constants/         # Constants and theme
│   ├── hooks/             # Custom hooks
│   ├── services/          # API services
│   ├── store/             # Zustand stores
│   ├── types/             # TypeScript types
│   └── utils/             # Utility functions
└── assets/                # Static assets
```

## Features

-   🔐 Firebase Authentication
-   📱 Tab-based navigation
-   🎨 Dark theme UI
-   🔍 Multi-source media search
-   📊 Personal statistics
-   💡 Smart recommendations
