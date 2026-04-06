import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { APP_NAME, SPLASH_DURATION_MS } from "@/constants";

export default function SplashScreen() {
  const nav = useNavigation<any>();
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(APP_NAME.slice(0, i + 1));
      i++;
      if (i >= APP_NAME.length) clearInterval(interval);
    }, 200);
    const timeout = setTimeout(
      () => nav.replace("Onboarding"),
      SPLASH_DURATION_MS,
    );
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <View style={styles.container} testID="splash-screen">
      <Image
        source={require("../../assets/original logo.png")}
        style={styles.logoImage}
        resizeMode="contain"
      />
      <Text style={styles.title}>
        {text}
        <Text style={styles.cursor}>|</Text>
      </Text>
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
    color: "#b89836",
    letterSpacing: 4,
  },
  cursor: { opacity: 0.5 },
});
