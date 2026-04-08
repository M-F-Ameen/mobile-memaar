import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image } from "@/lib/react-native";
import { useNavigation } from "@react-navigation/native";
import { APP_NAME, SPLASH_DURATION_MS } from "@/constants";
import { APP_LOGO } from "@/constants/images";

export default function SplashScreen() {
  const nav = useNavigation<any>();

  useEffect(() => {
    const timeout = setTimeout(() => nav.replace("Onboarding"), SPLASH_DURATION_MS);
    return () => {
      clearTimeout(timeout);
    };
  }, [nav]);

  return (
    <View style={styles.container} testID="splash-screen">
      <Image
        source={APP_LOGO}
        defaultSource={APP_LOGO}
        fadeDuration={0}
        style={styles.logoImage}
        resizeMode="contain"
      />
      <Text style={styles.title}>{APP_NAME}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
    alignItems: "center",
    justifyContent: "center",
  },
  logoImage: { width: 120, height: 120, marginBottom: 16 },
  logo: { fontSize: 64, color: "#b89836", marginBottom: 24 },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "white",
    letterSpacing: 4,
  },
});

