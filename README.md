# Doable

Doable is a React Native task-management application designed to make managing tasks and deadlines feel more doable.

## Preview

[SCREENSHOT]

## Features

- Create and organize tasks
- Assign tasks to categories
- Track task due dates
- View tasks in a calendar
- Mark tasks as completed
- Track overall completion progress

## Technologies

- JavaScript
- React Native
- Expo

## Running the Project

### 1. Clone the repository
```bash
git clone https://github.com/juliadicostanzo/Doable.git
cd Doable
```

### 2. Install dependencies:
```bash
npm install
npm install @react-navigation/native
npm install @react-navigation/bottom-tabs
npm install @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
npm install @react-native-vector-icons/ionicons
npm install react-native-calendars
npm install react-native-element-dropdown
npx expo install @react-native-community/datetimepicker
npm install react-native-progress
npx expo install react-native-svg
npx expo install react-native-gesture-handler
npx expo install react-native-reanimated react-native-worklets
npx expo install firebase
npx expo install @react-native-async-storage/async-storage
```

### 3. Configure Firebase

Doable uses Firebase Authentication and Cloud Firestore for persistent data storage.

For security and configuration management, the Firebase API key is not included in this repository.

Create a local environment file by running:

```bash
cp .env.example .env
```

Add the provided Firebase API key to the `.env` file:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key_here
```

Contact the developer to obtain the API key for the existing Doable Firebase project.

### 4. Run the application

```bash
npx expo start
```

Scan the generated QR code using Expo Go to launch Doable on your mobile device.


## My Role

I designed and developed the application, including its interface, reusable React Native components, task-management functionality, and overall user experience.

