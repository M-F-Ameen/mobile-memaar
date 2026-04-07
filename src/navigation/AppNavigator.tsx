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
        getComponent={() => require("@/screens/DashboardScreen").default}
        options={{ tabBarLabel: t("home") }}
      />
      <Tab.Screen
        name="Units"
        getComponent={() => require("@/screens/UnitsScreen").default}
        options={{ tabBarLabel: t("units") }}
      />
      <Tab.Screen
        name="Profile"
        getComponent={() => require("@/screens/ProfileScreen").default}
        options={{ tabBarLabel: t("profile") }}
      />
      <Tab.Screen
        name="Offers"
        getComponent={() => require("@/screens/OffersScreen").default}
        options={{ tabBarLabel: t("offers") }}
      />
      <Tab.Screen
        name="Wallet"
        getComponent={() => require("@/screens/WalletScreen").default}
        options={{ tabBarLabel: t("wallet") }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();

  return (
    <NavigationContainer direction={isRTL ? "rtl" : "ltr"}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: "slide_from_right",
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
        <Stack.Screen
          name="UnitDetail"
          getComponent={() => require("@/screens/UnitDetailScreen").default}
        />
        <Stack.Screen
          name="OfferDetail"
          getComponent={() => require("@/screens/OfferDetailScreen").default}
        />
        <Stack.Screen
          name="InstallmentDetail"
          getComponent={() =>
            require("@/screens/InstallmentDetailScreen").default
          }
        />
        <Stack.Screen
          name="ContractDetail"
          getComponent={() => require("@/screens/ContractDetailScreen").default}
        />
        <Stack.Screen
          name="EditProfile"
          getComponent={() => require("@/screens/EditProfileScreen").default}
          options={{ animation: "slide_from_bottom" }}
        />
        <Stack.Screen
          name="Installments"
          getComponent={() => require("@/screens/InstallmentsScreen").default}
        />
        <Stack.Screen
          name="Referral"
          getComponent={() => require("@/screens/ReferralScreen").default}
        />
        <Stack.Screen
          name="Notifications"
          getComponent={() => require("@/screens/NotificationsScreen").default}
        />
        <Stack.Screen
          name="Documents"
          getComponent={() => require("@/screens/DocumentsScreen").default}
        />
        <Stack.Screen
          name="Redemption"
          getComponent={() => require("@/screens/RedemptionScreen").default}
        />
        <Stack.Screen
          name="Contracts"
          getComponent={() => require("@/screens/ContractsScreen").default}
        />
        <Stack.Screen
          name="Settings"
          getComponent={() => require("@/screens/SettingsScreen").default}
          options={{ animation: "slide_from_bottom" }}
        />
        <Stack.Screen
          name="Support"
          getComponent={() => require("@/screens/SupportScreen").default}
          options={{ animation: "slide_from_bottom" }}
        />
        <Stack.Screen
          name="Search"
          getComponent={() => require("@/screens/SearchScreen").default}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
