import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from "react-native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import ScreenHeader from "@/components/ScreenHeader";
import type { User } from "@/types";
import { useLayoutDefaults } from "@/utils/layoutDefaults";

export default function EditProfileScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const { direction, textAlign, writingDirection } = useLayoutDefaults();

  useEffect(() => {
    api.getUser().then((data) => {
      setUser(data);
      setName(data.name);
      setEmail(data.email);
      setPhone(data.phone);
    });
  }, []);

  if (!user) return null;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="edit-profile-screen"
    >
      <ScreenHeader title={t("editProfile")} />
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 24, paddingBottom: 100 }}
      >
        <View style={{ alignItems: "center" }}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text
              style={{
                fontSize: 36,
                fontWeight: "700",
                color: colors.primaryForeground,
                textAlign,
              }}
            >
              {name.charAt(0)}
            </Text>
          </View>
          <Text
            style={{
              fontSize: 13,
              color: colors.mutedForeground,
              marginTop: 12,
              textAlign,
            }}
          >
            {t("changePhoto")}
          </Text>
        </View>
        {[
          { label: t("fullName"), value: name, onChange: setName },
          { label: t("email"), value: email, onChange: setEmail },
          { label: t("phone"), value: phone, onChange: setPhone },
        ].map(({ label, value, onChange }) => (
          <View key={label}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: colors.mutedForeground,
                marginBottom: 8,
                textAlign,
              }}
            >
              {label}
            </Text>
            <TextInput
              value={value}
              onChangeText={onChange}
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
          </View>
        ))}
        <View>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: colors.mutedForeground,
              marginBottom: 8,
              textAlign,
            }}
          >
            {t("customerCode")}
          </Text>
          <TextInput
            value={user.customerCode}
            editable={false}
            style={[
              styles.input,
              {
                backgroundColor: colors.muted + "80",
                borderColor: colors.border,
                color: colors.mutedForeground,
                textAlign,
                writingDirection,
              },
            ]}
          />
        </View>
        <TouchableOpacity
          testID="save-profile-button"
          onPress={() => {
            api.updateProfile({ name, email, phone });
            Alert.alert(t("profileUpdated"));
          }}
          style={[styles.saveBtn, { backgroundColor: colors.primary }]}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: colors.primaryForeground,
            }}
          >
            {t("saveChanges")}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 15,
  },
  saveBtn: { paddingVertical: 16, borderRadius: 24, alignItems: "center" },
});



