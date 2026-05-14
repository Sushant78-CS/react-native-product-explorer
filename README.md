# React Native Product Explorer

A modern ecommerce-style mobile application built using **React Native CLI** and **TypeScript**.  
The application demonstrates scalable mobile architecture, API integration, state management, local persistence, and optimized list rendering.

---

# App Functionality

The application includes the following features:

- Product listing using a public API
- Infinite scroll pagination
- Product search with debounce optimization
- Add and remove favorite products
- Cart management with quantity handling
- Checkout flow with order success screen
- Persistent local storage using AsyncStorage
- Navigation between multiple screens
- Loading and empty states handling

---

# Tech Stack

- React Native CLI
- TypeScript
- Redux Toolkit
- React Navigation
- AsyncStorage
- Axios

---

# Project Structure

```txt
src/
 ├── api/              # API services and axios client
 ├── components/       # Reusable UI components
 ├── navigation/       # Navigation configuration
 ├── screens/          # Application screens
 ├── store/            # Redux store and slices
 ├── types/            # TypeScript types
 └── utils/            # Utility and storage helpers
```

---

# Installation and Setup

## 1. Clone the Repository

```bash
git clone https://github.com/Sushant78-CS/react-native-product-explorer
```

---

## 2. Navigate to the Project Directory

```bash
cd react-native-product-explorer
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
BASE_URL=https://dummyjson.com
```

---

## 5. Start Metro Bundler

```bash
npx react-native start
```

---

## 6. Run the Application

### Android

```bash
npx react-native run-android
```

### iOS

```bash
npx react-native run-ios
```
# Build Release APK

To generate the production APK:

```bash
cd android
./gradlew assembleRelease
```

Generated APK location:

```txt
android/app/build/outputs/apk/release/app-release.apk
```

---

# Key Technical Decisions

## Redux Toolkit

Redux Toolkit was used for scalable and predictable global state management for:
- favorites
- cart management
- application state handling

---

## AsyncStorage Persistence

AsyncStorage was implemented to persist:
- favorite products
- cart items

This ensures data restoration after app restart.

---

## Debounced Search

Search functionality uses debounce logic to:
- reduce unnecessary API calls
- improve performance
- enhance user experience

---

## Component-Based Architecture

Reusable components were created to improve:
- code maintainability
- scalability
- UI consistency

---

## Pagination and Infinite Scrolling

FlatList pagination was implemented to:
- improve rendering performance
- efficiently load large datasets
- optimize memory usage

---

# Improvements With More Time

Given additional time, the following improvements would be implemented:

- Authentication and user accounts
- Product detail screen
- Category filtering and sorting
- Dark mode support
- Payment gateway integration
- Unit and integration testing
- Improved animations and transitions
- Offline support
- Better accessibility support
- Backend integration for favorites and cart sync

---

# Demo Video

Add demo video link here.

```txt
https://drive.google.com/file/d/1sI-xxgPkhnuCu6g0Zppbv3Gu92foLZeH/view?usp=sharing
```

---

# APK Download

## GitHub Release

```txt
https://github.com/Sushant78-CS/react-native-product-explorer/releases/tag/v1.0.0
```

## Google Drive APK

```txt
https://drive.google.com/file/d/1jNfS3DvLxLwgoJA04xOJYVNN2cV1647h/view?usp=sharing
```

---

# Author

Sushant Sonkamble

---

# License

This project was developed for internship evaluation and learning purposes.