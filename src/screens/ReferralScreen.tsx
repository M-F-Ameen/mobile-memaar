import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import ScreenHeader from "@/components/ScreenHeader";
import { REFERRAL_CODE } from "@/constants";
import { useLayoutDefaults } from "@/utils/layoutDefaults";
import * as Clipboard from "expo-clipboard";

export default function ReferralScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const { direction, isArabic, rowDirection, textAlign, writingDirection, alignStart } =
    useLayoutDefaults();
  const handleCopy = async () => {
    await Clipboard.setStringAsync(REFERRAL_CODE);
    Alert.alert(t("codeCopied"));
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="referral-screen"
    >
      <ScreenHeader title={t("referrals")} />
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 100 }}
      >
        <View
          style={[styles.codeCard, { backgroundColor: colors.primary }]}
          testID="referral-code-card"
        >
          <Text
            style={{
              fontSize: 14,
              color: colors.primaryForeground + "99",
              textAlign,
              writingDirection,
            }}
          >
            {t("yourReferralCode")}
          </Text>
          <Text
            style={{
              fontSize: 36,
              fontWeight: "700",
              color: colors.primaryForeground,
              letterSpacing: 6,
              marginTop: 12,
              textAlign,
              writingDirection,
            }}
          >
            {REFERRAL_CODE}
          </Text>
          <View style={{ flexDirection: rowDirection, gap: 16, marginTop: 20 }}>
            <TouchableOpacity
              testID="copy-code-button"
              onPress={handleCopy}
              style={[
                styles.actionBtn,
                {
                  backgroundColor: colors.primaryForeground + "25",
                  flexDirection: rowDirection,
                },
              ]}
            >
              <Ionicons
                name="copy-outline"
                size={18}
                color={colors.primaryForeground}
              />
              <Text
                style={{
                  color: colors.primaryForeground,
                  fontWeight: "600",
                  textAlign,
                  writingDirection,
                }}
              >
                {t("copy")}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              testID="share-code-button"
              onPress={() => Alert.alert(t("linkShared"))}
              style={[
                styles.actionBtn,
                {
                  backgroundColor: colors.primaryForeground + "25",
                  flexDirection: rowDirection,
                },
              ]}
            >
              <Ionicons
                name="share-outline"
                size={18}
                color={colors.primaryForeground}
              />
              <Text
                style={{
                  color: colors.primaryForeground,
                  fontWeight: "600",
                  textAlign,
                  writingDirection,
                }}
              >
                {t("share")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={[styles.statsRow, { flexDirection: rowDirection }]}
          testID="referral-stats"
        >
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <View
              style={[
                styles.statIcon,
                { backgroundColor: colors.primary + "15" },
              ]}
            >
              <Ionicons
                name="people-outline"
                size={24}
                color={colors.primaryForeground}
              />
            </View>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "700",
                color: colors.foreground,
                textAlign,
                writingDirection,
              }}
            >
              8
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              }}
            >
              {t("registered")}
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <View
              style={[
                styles.statIcon,
                { backgroundColor: colors.success + "15" },
              ]}
            >
              <Ionicons name="people" size={24} color={colors.success} />
            </View>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "700",
                color: colors.foreground,
                textAlign,
                writingDirection,
              }}
            >
              3
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              }}
            >
              {t("converted")}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.pointsCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              flexDirection: rowDirection,
            },
          ]}
        >
          <View
            style={[styles.statIcon, { backgroundColor: colors.accent + "15" }]}
          >
            <Ionicons
              name="star-outline"
              size={24}
              color={colors.accentForeground}
            />
          </View>
          <View style={{ alignItems: alignStart }}>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "700",
                color: colors.accent,
                textAlign,
                writingDirection,
              }}
            >
              4,500
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              }}
            >
              {t("pointsFromReferrals")}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  codeCard: { borderRadius: 24, padding: 32, alignItems: "center" },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
  },
  statsRow: { flexDirection: "row", gap: 16 },
  statCard: { flex: 1, borderRadius: 24, padding: 20, borderWidth: 1 },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  pointsCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
  },
});



