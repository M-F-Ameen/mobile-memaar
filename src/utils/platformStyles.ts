import { Platform, type TextStyle, type ViewStyle } from "@/lib/react-native";

type ShadowPreset = "card" | "raised" | "icon";

const shadowMap: Record<ShadowPreset, ViewStyle> = {
  card:
    Platform.OS === "ios"
      ? {
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.1,
          shadowRadius: 12,
        }
      : {
          shadowColor: "#000",
          elevation: 3,
        },
  raised:
    Platform.OS === "ios"
      ? {
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.14,
          shadowRadius: 16,
        }
      : {
          shadowColor: "#000",
          elevation: 5,
        },
  icon:
    Platform.OS === "ios"
      ? {
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.16,
          shadowRadius: 8,
        }
      : {
          shadowColor: "#000",
          elevation: 4,
        },
};

export const getShadow = (preset: ShadowPreset): ViewStyle => shadowMap[preset];

export const platformTextTight: TextStyle =
  Platform.OS === "android"
    ? {
        includeFontPadding: false,
        textAlignVertical: "center",
      }
    : {};

