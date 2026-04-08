import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import ScreenHeader from "@/components/ScreenHeader";
import { useLayoutDefaults } from "@/utils/layoutDefaults";
import type { Document } from "@/types";

const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
  pdf: "document-text-outline",
  image: "image-outline",
  doc: "document-outline",
};

export default function DocumentsScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const [docs, setDocs] = useState<Document[]>([]);
  const { direction, isArabic, rowDirection, textAlign, writingDirection, alignStart } =
    useLayoutDefaults();

  useEffect(() => {
    api.getDocuments().then(setDocs);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="documents-screen"
    >
      <ScreenHeader title={t("documents")} />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 100 }}>
        {docs.map((doc, i) => (
          <View
            key={doc.id}
            testID={`document-item-${doc.id}`}
            style={[
              styles.row,
              { flexDirection: rowDirection },
              i < docs.length - 1 && {
                borderBottomWidth: 1,
                borderBottomColor: colors.border,
              },
            ]}
          >
            <View style={[styles.icon, { backgroundColor: colors.muted }]}>
              <Ionicons
                name={iconMap[doc.type] || "document-outline"}
                size={24}
                color={colors.primary}
              />
            </View>
            <View
              style={{ flex: 1, alignItems: alignStart }}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "700",
                  color: colors.foreground,
                  textAlign,
                  writingDirection,
                }}
                numberOfLines={1}
              >
                {isArabic ? doc.titleAr : doc.title}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: colors.accent,
                  fontWeight: "500",
                  marginTop: 2,
                  textAlign,
                  writingDirection,
                }}
              >
                {t(doc.category)}
              </Text>
            </View>
            <TouchableOpacity
              testID={`download-doc-${doc.id}`}
              style={[styles.dlBtn, { backgroundColor: "transparent" }]}
            >
              <Ionicons
                name="download-outline"
                size={20}
                color={colors.mutedForeground}
              />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingVertical: 20,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  dlBtn: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});



