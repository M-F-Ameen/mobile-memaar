# Memaar Degla — Expo React Native App

> Customer loyalty & property management mobile application.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Expo SDK 54 |
| UI | React Native 0.81 |
| Navigation | React Navigation 7 |
| Language | TypeScript 5 |
| State | React Context API |
| Storage | AsyncStorage |
| Icons | @expo/vector-icons (Ionicons) |

## Quick Start

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** on your device, or press:
- `a` → Android emulator
- `i` → iOS simulator

## Project Structure

```
src/
├── screens/          # All app screens (21 screens)
├── components/       # Reusable UI components
├── navigation/       # React Navigation setup + types
├── context/          # Theme + Language providers
├── services/         # API service layer (mock-ready)
├── data/             # Mock data (isolated behind services)
├── constants/        # App-wide constants & theme tokens
├── types/            # Shared TypeScript interfaces
├── utils/            # Label mapping utilities
└── hooks/            # Custom hooks
```

## Screens

| Screen | File | Description |
|--------|------|-------------|
| Splash | SplashScreen.tsx | Animated logo + typewriter |
| Onboarding | OnboardingScreen.tsx | Welcome slides |
| Login | LoginScreen.tsx | Email/password auth |
| Dashboard | DashboardScreen.tsx | Stats, actions, offers |
| Units | UnitsScreen.tsx | Property unit list |
| Unit Detail | UnitDetailScreen.tsx | Unit info & features |
| Installments | InstallmentsScreen.tsx | Payment schedule |
| Installment Detail | InstallmentDetailScreen.tsx | Payment info |
| Contracts | ContractsScreen.tsx | Contract list |
| Contract Detail | ContractDetailScreen.tsx | Contract terms |
| Wallet | WalletScreen.tsx | Points & loyalty tier |
| Offers | OffersScreen.tsx | Active promotions |
| Offer Detail | OfferDetailScreen.tsx | Offer info |
| Profile | ProfileScreen.tsx | User profile |
| Edit Profile | EditProfileScreen.tsx | Profile editing |
| Settings | SettingsScreen.tsx | App preferences |
| Notifications | NotificationsScreen.tsx | Notification center |
| Documents | DocumentsScreen.tsx | Document library |
| Search | SearchScreen.tsx | Global search |
| Referral | ReferralScreen.tsx | Referral program |
| Support | SupportScreen.tsx | Contact support |
| Redemption | RedemptionScreen.tsx | Points redemption |

## Features

- 🌍 Bilingual (English / Arabic) with full RTL support
- 🌗 Dark / Light theme with system preference detection
- 📱 Native bottom tab navigation with 5 main tabs
- 🏠 Property unit management & tracking
- 💳 Installment payment tracking
- 📄 Contract management
- 🎁 Loyalty points & rewards
- 🔔 Notification center
- 📂 Document library
- 🔍 Global search
- 👤 User profile management
- 🤝 Referral program
- 💬 Support contact

## API Layer

All data flows through `src/services/api.ts`. To connect a real backend:

1. Replace mock implementations in `api.ts`
2. Add your base URL to environment config
3. No screen changes needed

## Environment

Create a `.env` file (see `.env.example`):

```
API_BASE_URL=https://your-api.com
```
