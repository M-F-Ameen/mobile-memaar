/**
 * Navigation type definitions for the entire app.
 * All screens should use these types for type-safe navigation.
 */
import type { NativeStackScreenProps, NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { BottomTabScreenProps, BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, CompositeNavigationProp, NavigatorScreenParams } from '@react-navigation/native';

/** Bottom tab parameter list */
export type MainTabParamList = {
  Dashboard: undefined;
  Units: undefined;
  Wallet: undefined;
  Offers: undefined;
  Profile: undefined;
};

/** Root stack parameter list */
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  UnitDetail: { id: string };
  OfferDetail: { id: string };
  InstallmentDetail: { id: string };
  ContractDetail: { id: string };
  EditProfile: undefined;
  Installments: undefined;
  Referral: undefined;
  Notifications: undefined;
  Documents: undefined;
  Redemption: undefined;
  Contracts: undefined;
  Settings: undefined;
  Support: undefined;
  Search: undefined;
};

/** Props for screens in the root stack */
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

/** Props for screens in the bottom tabs */
export type MainTabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, T>,
    NativeStackScreenProps<RootStackParamList>
  >;

/** Navigation prop for screens that need to navigate within root stack */
export type RootNavigationProp = NativeStackNavigationProp<RootStackParamList>;

/** Composite navigation prop for tab screens that also navigate to stack screens */
export type TabRootNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList>,
  NativeStackNavigationProp<RootStackParamList>
>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
