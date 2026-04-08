import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import type { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { getShadow } from "@/utils/platformStyles";
import type { RootStackParamList, MainTabParamList } from "./types";

import SplashScreen from "@/screens/SplashScreen";
import OnboardingScreen from "@/screens/OnboardingScreen";
import LoginScreen from "@/screens/LoginScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const GOLD_ACCENT_BASE = "rgb(196, 165, 90)";
const GOLD_ACCENT_HIGHLIGHT = "rgb(196, 165, 90)";

interface CenterTabBarButtonProps extends BottomTabBarButtonProps {
  isDark: boolean;
  accentColor: string;
}

function CenterTabBarButton({
  children,
  style,
  accessibilityState,
  accessibilityRole,
  accessibilityLabel,
  testID,
  onPress,
  onLongPress,
  onLayout,
  disabled,
  hitSlop,
  isDark,
  accentColor,
}: CenterTabBarButtonProps) {
  const isActive = Boolean(accessibilityState?.selected);

  return (
    <TouchableOpacity
      onPress={onPress ?? undefined}
      onLongPress={onLongPress ?? undefined}
      onLayout={onLayout}
      hitSlop={hitSlop}
      disabled={disabled ?? undefined}
      testID={testID}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={accessibilityState}
      style={[styles.centerButtonTouchable, style]}
      activeOpacity={0.9}
    >
      <View
        style={[
          styles.centerButtonSurface,
          {
            backgroundColor: isActive
              ? isDark
                ? "#2a2f38"
                : "#f6f6f7"
              : isDark
                ? "#1f252f"
                : "#f2f2f3",
            borderColor: isActive
              ? accentColor
              : isDark
                ? "#3a4453"
                : "#dcdde0",
          },
        ]}
      >
        {children}
      </View>
    </TouchableOpacity>
  );
}

function MainTabs() {
  const { isDark } = useTheme();
  const { t, isArabic } = useLanguage();
  const insets = useSafeAreaInsets();
  const accentColor = isDark ? GOLD_ACCENT_HIGHLIGHT : GOLD_ACCENT_BASE;
  const navigationDirection = isArabic ? "rtl" : "ltr";

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          ...styles.tabBar,
          backgroundColor: isDark ? "#1a1f27" : "#f5f5f6",
          borderTopColor: isDark ? "#2d3542" : "#dfdfe2",
          paddingBottom: Math.max(insets.bottom, 8),
          height: 76 + insets.bottom,
          direction: navigationDirection,
        },
        tabBarActiveTintColor: accentColor,
        tabBarInactiveTintColor: isDark ? "#c9ced6" : "#1f242b",
        tabBarLabelStyle: route.name === "Profile" ? styles.hiddenLabel : styles.tabLabel,
        tabBarIconStyle: route.name === "Profile" ? styles.centerIcon : styles.tabIcon,
        tabBarItemStyle: route.name === "Profile" ? styles.centerItem : styles.tabItem,
        tabBarButton:
          route.name === "Profile"
            ? (props) => (
                <CenterTabBarButton
                  {...props}
                  isDark={isDark}
                  accentColor={accentColor}
                />
              )
            : undefined,
        tabBarIcon: ({ color, focused }) => {
          const iconColor =
            route.name === "Offers"
              ? focused
                ? "#d71920"
                : "#b94a50"
              : color;
          const icons: Record<
            keyof MainTabParamList,
            { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap }
          > = {
            Dashboard: { active: "home", inactive: "home-outline" },
            Offers: { active: "flame", inactive: "flame-outline" },
            Profile: { active: "person", inactive: "person-outline" },
            Wallet: { active: "wallet", inactive: "wallet-outline" },
            Units: { active: "menu", inactive: "menu-outline" },
          };
          return (
            <Ionicons
              name={focused ? icons[route.name].active : icons[route.name].inactive}
              size={route.name === "Profile" ? 28 : 23}
              color={iconColor}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        getComponent={() => require("@/screens/DashboardScreen").default}
        options={{ tabBarLabel: t("home") }}
      />
      <Tab.Screen
        name="Offers"
        getComponent={() => require("@/screens/OffersScreen").default}
        options={{ tabBarLabel: t("offers") }}
      />
      <Tab.Screen
        name="Profile"
        getComponent={() => require("@/screens/ProfileScreen").default}
        options={{ tabBarLabel: "" }}
      />
      <Tab.Screen
        name="Wallet"
        getComponent={() => require("@/screens/WalletScreen").default}
        options={{ tabBarLabel: t("wallet") }}
      />
      <Tab.Screen
        name="Units"
        getComponent={() => require("@/screens/UnitsScreen").default}
        options={{ tabBarLabel: t("units") }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { colors } = useTheme();
  const { isArabic } = useLanguage();
  const navigationDirection = isArabic ? "rtl" : "ltr";

  return (
    <NavigationContainer direction={navigationDirection}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: isArabic ? "slide_from_left" : "slide_from_right",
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

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    paddingTop: 9,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    ...getShadow("raised"),
  },
  tabItem: {
    paddingTop: 2,
  },
  centerItem: {
    marginTop: -24,
    paddingBottom: 4,
  },
  tabIcon: {
    marginBottom: 2,
  },
  centerIcon: {
    marginBottom: 0,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  hiddenLabel: {
    height: 0,
    margin: 0,
    padding: 0,
    fontSize: 0,
  },
  centerButtonTouchable: {
    alignItems: "center",
    justifyContent: "center",
  },
  centerButtonSurface: {
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 4,
    alignItems: "center",
    justifyContent: "center",
    ...getShadow("card"),
  },
});


