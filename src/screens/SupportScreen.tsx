import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import ScreenHeader from "@/components/ScreenHeader";
import { SUPPORT_EMAIL } from "@/constants";
import { useLayoutDefaults } from "@/utils/layoutDefaults";

export default function SupportScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const {
    direction,
    rowDirection,
    textAlign,
    writingDirection,
    alignStart,
  } = useLayoutDefaults();
  const faqs = Array.from({ length: 5 }, (_, i) => ({
    q: t(`faqQ${i + 1}`),
    a: t(`faqA${i + 1}`),
  }));

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="support-screen"
    >
      <ScreenHeader title={t("supportTitle")} />
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 100 }}
      >
        <View
          style={[styles.contactRow, { flexDirection: rowDirection }]}
          testID="contact-buttons"
        >
          <TouchableOpacity
            testID="call-button"
            style={[
              styles.contactCard,
              {
                backgroundColor: colors.success + "15",
                borderColor: colors.success + "30",
              },
            ]}
          >
            <View
              style={[
                styles.contactIcon,
                { backgroundColor: colors.success + "25" },
              ]}
            >
              <Ionicons name="call-outline" size={24} color={colors.success} />
            </View>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "700",
                color: colors.foreground,
                textAlign,
                writingDirection,
              }}
            >
              {t("callUs")}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              }}
            >
              {t("available24")}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            testID="whatsapp-button"
            style={[
              styles.contactCard,
              {
                backgroundColor: colors.success + "15",
                borderColor: colors.success + "30",
              },
            ]}
          >
            <View
              style={[
                styles.contactIcon,
                { backgroundColor: colors.success + "25" },
              ]}
            >
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={24}
                color={colors.success}
              />
            </View>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "700",
                color: colors.foreground,
                textAlign,
                writingDirection,
              }}
            >
              {t("whatsapp")}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              }}
            >
              {t("quickResponse")}
            </Text>
          </TouchableOpacity>
        </View>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
          testID="faq-section"
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: colors.foreground,
              marginBottom: 12,
              textAlign,
              writingDirection,
            }}
          >
            {t("faqTitle")}
          </Text>
          {faqs.map((faq, i) => (
            <TouchableOpacity
              key={i}
              testID={`faq-question-${i}`}
              onPress={() => setOpenFaq(openFaq === i ? null : i)}
              style={[styles.faqItem, { borderColor: colors.border }]}
            >
              <View
                style={{
                  flexDirection: rowDirection,
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: colors.foreground,
                    flex: 1,
                    textAlign,
                    writingDirection,
                  }}
                >
                  {faq.q}
                </Text>
                <Ionicons
                  name={openFaq === i ? "chevron-up" : "chevron-down"}
                  size={18}
                  color={colors.mutedForeground}
                />
              </View>
              {openFaq === i && (
                <Text
                  style={{
                    fontSize: 13,
                    color: colors.mutedForeground,
                    marginTop: 8,
                    lineHeight: 20,
                    textAlign,
                    writingDirection,
                  }}
                >
                  {faq.a}
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
          testID="contact-form-section"
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: colors.foreground,
              marginBottom: 12,
              textAlign,
              writingDirection,
            }}
          >
            {t("contactForm")}
          </Text>
          <TextInput
            placeholder={t("namePlaceholder")}
            placeholderTextColor={colors.mutedForeground}
            style={[
              styles.input,
              {
                backgroundColor: colors.muted,
                borderColor: colors.border,
                color: colors.foreground,
                textAlign,
                writingDirection,
              },
            ]}
          />
          <TextInput
            placeholder={t("email")}
            placeholderTextColor={colors.mutedForeground}
            keyboardType="email-address"
            style={[
              styles.input,
              {
                backgroundColor: colors.muted,
                borderColor: colors.border,
                color: colors.foreground,
                textAlign,
                writingDirection,
              },
            ]}
          />
          <TextInput
            placeholder={t("messagePlaceholder")}
            placeholderTextColor={colors.mutedForeground}
            multiline
            numberOfLines={3}
            style={[
              styles.input,
              {
                backgroundColor: colors.muted,
                borderColor: colors.border,
                color: colors.foreground,
                height: 80,
                textAlignVertical: "top",
                textAlign,
                writingDirection,
              },
            ]}
          />
          <TouchableOpacity
            testID="send-message-button"
            onPress={() => Alert.alert(t("messageSent"))}
            style={[styles.sendBtn, { backgroundColor: colors.primary }]}
          >
            <Text
              style={{
                fontSize: 15,
                fontWeight: "700",
                color: colors.primaryForeground,
                textAlign,
                writingDirection,
              }}
            >
              {t("sendMessage")}
            </Text>
          </TouchableOpacity>
        </View>
        <View
          style={[
            styles.emailCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              flexDirection: rowDirection,
            },
          ]}
        >
          <View
            style={[
              styles.emailIcon,
              { backgroundColor: colors.primary + "15" },
            ]}
          >
            <Ionicons
              name="mail-outline"
              size={24}
              color={colors.primaryForeground}
            />
          </View>
          <View style={{ alignItems: alignStart }}>
            <Text
              style={{
                fontSize: 13,
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              }}
            >
              {t("emailSupport")}
            </Text>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "700",
                color: colors.foreground,
                textAlign,
                writingDirection,
              }}
            >
              {SUPPORT_EMAIL}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  contactRow: { flexDirection: "row", gap: 16 },
  contactCard: {
    flex: 1,
    borderRadius: 24,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    gap: 4,
  },
  contactIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  card: { borderRadius: 24, padding: 20, borderWidth: 1, gap: 12 },
  faqItem: { borderWidth: 1, borderRadius: 16, padding: 16, marginBottom: 8 },
  input: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 14,
    fontSize: 15,
    marginBottom: 4,
  },
  sendBtn: {
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: "center",
    marginTop: 4,
  },
  emailCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
  },
  emailIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});



