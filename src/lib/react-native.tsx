import React from "react";
import {
  Alert,
  Animated,
  DevSettings,
  I18nManager,
  Image,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text as RNText,
  TextInput as RNTextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import type {
  ImageSourcePropType,
  StyleProp,
  TextStyle,
  ViewStyle,
} from "react-native";
import { useDirectionDefaults } from "@/context/DirectionContext";

const styles = StyleSheet.create({
  rtlText: {
    textAlign: "right",
    writingDirection: "rtl",
  },
  ltrText: {
    textAlign: "left",
    writingDirection: "ltr",
  },
});

const RTLText = React.forwardRef<
  React.ElementRef<typeof RNText>,
  React.ComponentProps<typeof RNText>
>(function RTLText({ style, ...props }, ref) {
  const defaults = useDirectionDefaults();
  const baseTextStyle = defaults?.textStyle ??
    (I18nManager.isRTL ? styles.rtlText : styles.ltrText);

  return <RNText ref={ref} {...props} style={[baseTextStyle, style]} />;
});

RTLText.displayName = "Text";

const RTLTextInputBase = React.forwardRef<
  React.ElementRef<typeof RNTextInput>,
  React.ComponentProps<typeof RNTextInput>
>(function RTLTextInput({ style, ...props }, ref) {
  const defaults = useDirectionDefaults();
  const baseTextStyle = defaults?.textStyle ??
    (I18nManager.isRTL ? styles.rtlText : styles.ltrText);

  return <RNTextInput ref={ref} {...props} style={[baseTextStyle, style]} />;
});

RTLTextInputBase.displayName = "TextInput";

export const Text = RTLText as unknown as typeof RNText;
export const TextInput = Object.assign(
  RTLTextInputBase,
  RNTextInput,
) as unknown as typeof RNTextInput;

export {
  Alert,
  Animated,
  DevSettings,
  I18nManager,
  Image,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  TouchableOpacity,
  View,
  useWindowDimensions,
};

export type { ImageSourcePropType, StyleProp, TextStyle, ViewStyle };
