import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import type { RootStackParamList, MainTabParamList } from "./types";

import SplashScreen from "@/screens/SplashScreen";
import OnboardingScreen from "@/screens/OnboardingScreen";
import LoginScreen from "@/screens/LoginScreen";
import DashboardScreen from "@/screens/DashboardScreen";
import UnitsScreen from "@/screens/UnitsScreen";
import UnitDetailScreen from "@/screens/UnitDetailScreen";
import WalletScreen from "@/screens/WalletScreen";
import OffersScreen from "@/screens/OffersScreen";
import OfferDetailScreen from "@/screens/OfferDetailScreen";
import ProfileScreen from "@/screens/ProfileScreen";
import EditProfileScreen from "@/screens/EditProfileScreen";
import InstallmentsScreen from "@/screens/InstallmentsScreen";
import InstallmentDetailScreen from "@/screens/InstallmentDetailScreen";
import ReferralScreen from "@/screens/ReferralScreen";
import NotificationsScreen from "@/screens/NotificationsScreen";
import DocumentsScreen from "@/screens/DocumentsScreen";
import RedemptionScreen from "@/screens/RedemptionScreen";
import ContractsScreen from "@/screens/ContractsScreen";
import ContractDetailScreen from "@/screens/ContractDetailScreen";
import SettingsScreen from "@/screens/SettingsScreen";
import SupportScreen from "@/screens/SupportScreen";
import SearchScreen from "@/screens/SearchScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 0.5,
          paddingTop: 6,
          paddingBottom: insets.bottom + 8,
          height: 65 + insets.bottom,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mutedForeground,
        tabBarLabelStyle: { fontSize: 10, fontWeight: "600" },
        tabBarIcon: ({ color }) => {
          const icons: Record<
            keyof MainTabParamList,
            keyof typeof Ionicons.glyphMap
          > = {
            Dashboard: "home-outline",
            Units: "business-outline",
            Wallet: "wallet-outline",
            Offers: "pricetag-outline",
            Profile: "person-outline",
          };
          return <Ionicons name={icons[route.name]} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ tabBarLabel: t("home") }}
      />
      <Tab.Screen
        name="Units"
        component={UnitsScreen}
        options={{ tabBarLabel: t("units") }}
      />
      <Tab.Screen
        name="Wallet"
        component={WalletScreen}
        options={{ tabBarLabel: t("wallet") }}
      />
      <Tab.Screen
        name="Offers"
        component={OffersScreen}
        options={{ tabBarLabel: t("offers") }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: t("profile") }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { colors } = useTheme();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: "slide_from_right",
          transitionSpec: {
            open: {
              animation: "timing",
              config: {
                duration: 300,
                easing: require("react-native").Easing.out(
                  require("react-native").Easing.poly(4),
                ),
              },
            },
            close: {
              animation: "timing",
              config: {
                duration: 250,
                easing: require("react-native").Easing.in(
                  require("react-native").Easing.poly(4),
                ),
              },
            },
          },
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ animation: "fade" }}
        />
        <Stack.Screen name="UnitDetail" component={UnitDetailScreen} />
        <Stack.Screen name="OfferDetail" component={OfferDetailScreen} />
        <Stack.Screen
          name="InstallmentDetail"
          component={InstallmentDetailScreen}
        />
        <Stack.Screen name="ContractDetail" component={ContractDetailScreen} />
        <Stack.Screen
          name="EditProfile"
          component={EditProfileScreen}
          options={{ animation: "slide_from_bottom" }}
        />
        <Stack.Screen name="Installments" component={InstallmentsScreen} />
        <Stack.Screen name="Referral" component={ReferralScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="Documents" component={DocumentsScreen} />
        <Stack.Screen name="Redemption" component={RedemptionScreen} />
        <Stack.Screen name="Contracts" component={ContractsScreen} />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ animation: "slide_from_bottom" }}
        />
        <Stack.Screen
          name="Support"
          component={SupportScreen}
          options={{ animation: "slide_from_bottom" }}
        />
        <Stack.Screen name="Search" component={SearchScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
