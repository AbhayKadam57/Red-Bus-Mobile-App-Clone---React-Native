# 🚌 Bus Booking App

A modern React Native application for booking bus tickets with real-time seat selection and payment integration.

## 📱 Features

- **User Authentication** - Login/Register functionality
- **Bus Search** - Search buses by route and date
- **Real-time Seat Selection** - Interactive seat map
- **Ticket Booking** - Secure payment and booking system
- **Booking History** - View past and current bookings
- **Cross-platform** - Works on both iOS and Android

## 🛠 Tech Stack

- **Frontend**: React Native, TypeScript
- **Styling**: NativeWind (Tailwind CSS)
- **State Management**: React Query (TanStack Query)
- **Navigation**: React Navigation
- **Storage**: MMKV for local storage
- **Authentication**: Google Sign-In integration
- **Backend**: Node.js API (deployed on Render)

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v16 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development - macOS only)
- JDK 11 or 17
- Android SDK Platform-Tools

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/bus-booking-app.git
   cd bus-booking-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Android Setup**
   - Open Android Studio
   - Install Android SDK and build tools
   - Create a virtual device or connect a physical device

## ⚙️ Configuration

### Environment Setup

1. **Create environment files**:
   ```bash
   cp .env.example .env
   ```

2. **Update API Configuration**:
   Edit `src/service/config.tsx`:
   ```typescript
   export const BASE_URL = 'YOUR_API_ENDPOINT_HERE';
   ```

### Android Keystore (Production)

1. **Generate a keystore**:
   ```bash
   cd android/app
   keytool -genkey -v -keystore release.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
   ```

2. **Update gradle.properties**:
   ```properties
   MYAPP_UPLOAD_STORE_FILE=release.keystore
   MYAPP_UPLOAD_KEY_ALIAS=my-key-alias
   MYAPP_UPLOAD_STORE_PASSWORD=****
   MYAPP_UPLOAD_KEY_PASSWORD=****
   ```

### Google Services (Optional)

1. **Add Google Services configuration**:
   - Place `google-services.json` in `android/app/`
   - Place `GoogleService-Info.plist` in `ios/bus_booking/`

## 🏃‍♂️ Running the App

### Development Mode

1. **Start Metro Bundler**:
   ```bash
   npx react-native start
   ```

2. **Run on Android**:
   ```bash
   npx react-native run-android
   ```

3. **Run on iOS** (macOS only):
   ```bash
   npx react-native run-ios
   ```

### Production Build

#### Android APK

1. **Build release APK**:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

2. **APK location**:
   ```
   android/app/build/outputs/apk/release/app-release.apk
   ```

#### iOS Archive

1. **Open in Xcode**:
   ```bash
   open ios/bus_booking.xcworkspace
   ```

2. **Archive for distribution** through Xcode

## 📁 Project Structure

```
src/
├── assets/           # Images, fonts, and other assets
├── components/       # Reusable UI components
│   ├── home/        # Home screen components
│   └── ui/          # Common UI components
├── navigation/       # Navigation configuration
├── screens/         # Screen components
├── service/         # API services and configuration
│   ├── requests/    # API request functions
│   ├── apiClient.tsx
│   ├── config.tsx
│   └── storage.tsx
└── utils/           # Utility functions and constants
```

## 🔧 Available Scripts

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Type checking
npx tsc --noEmit

# Run tests
npm test

# Clean cache
npx react-native start --reset-cache
```

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler not starting**:
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build failing**:
   ```bash
   cd android
   ./gradlew clean
   ./gradlew assembleDebug
   ```

3. **iOS build failing**:
   ```bash
   cd ios
   pod deintegrate
   pod install
   ```

4. **Network errors**:
   - Check your API endpoint in `src/service/config.tsx`
   - Ensure backend server is running
   - Check network permissions in Android manifest

### Build Errors

- **Duplicate resources**: Ensure no duplicate image files with same name
- **Keystore errors**: Verify keystore path and credentials
- **Google Services**: Ensure configuration files are properly placed

## 🔒 Security Notes

⚠️ **IMPORTANT**: Never commit these files to version control:
- `keystore.jks` (or any `.keystore` files)
- `google-services.json`
- `GoogleService-Info.plist`
- `.env` files with sensitive data
- `gradle.properties` with keystore passwords

## 🌐 API Integration

This app connects to a backend API deployed on Render. The API endpoints include:

- `POST /bus/search` - Search buses
- `GET /bus/:id` - Get bus details
- `POST /ticket/book` - Book tickets
- `GET /ticket/my-tickets` - Get user tickets
- `POST /auth/login` - User authentication

## 📱 Supported Platforms

- **Android**: API level 21+ (Android 5.0)
- **iOS**: iOS 11.0+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Support

For support, email support@busbooking.com or create an issue in this repository.

## 🙏 Acknowledgments

- React Native community
- NativeWind for styling
- TanStack Query for state management
- All contributors and testers

---

**Built with ❤️ using React Native**

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
