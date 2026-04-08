import React from "react";
import { StatusBar } from "expo-status-bar";
import { View } from "@/lib/react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Toast from "react-native-toast-message";
import { DirectionProvider } from "@/context/DirectionContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import AppNavigator from "@/navigation/AppNavigator";
import { useRTL } from "@/utils/rtl";

function AppContent() {
  const { direction } = useRTL();

  return (
    <View style={{ flex: 1, direction }}>
      <StatusBar style="auto" />
      <AppNavigator />
      <Toast />
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <LanguageProvider>
            <DirectionProvider>
              <AppContent />
            </DirectionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
