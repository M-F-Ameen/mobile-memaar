import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { api } from "@/services/api";
import ScreenHeader from "@/components/ScreenHeader";
import type { Unit, Contract, Document } from "@/types";
import type { RootNavigationProp } from "@/navigation/types";
import { useLayoutDefaults } from "@/utils/layoutDefaults";

export default function SearchScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<RootNavigationProp>();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<{
    units: Unit[];
    contracts: Contract[];
    docs: Document[];
  } | null>(null);
  const {
    isArabic,
    direction,
    rowDirection,
    textAlign,
    writingDirection,
    alignStart,
  } = useLayoutDefaults();

  const handleSearch = useCallback((text: string) => {
    setQuery(text);
    if (!text.trim()) {
      setResults(null);
      return;
    }
    api.search(text).then(setResults);
  }, []);

  const hasResults =
    results &&
    (results.units.length > 0 ||
      results.contracts.length > 0 ||
      results.docs.length > 0);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="search-screen"
    >
      <ScreenHeader title={t("search")} />
      <View style={{ paddingHorizontal: 16 }}>
        <View
          style={[
            styles.inputWrap,
            {
              backgroundColor: colors.muted,
              borderColor: colors.border,
              flexDirection: rowDirection,
            },
          ]}
        >
          <Ionicons
            name="search-outline"
            size={16}
            color={colors.mutedForeground}
          />
          <TextInput
            testID="search-input"
            value={query}
            onChangeText={handleSearch}
            placeholder={t("searchPlaceholder")}
            placeholderTextColor={colors.mutedForeground}
            autoFocus
            style={[
              styles.input,
              { color: colors.foreground, textAlign, writingDirection },
            ]}
          />
          {query ? (
            <TouchableOpacity
              testID="clear-search"
              onPress={() => handleSearch("")}
            >
              <Ionicons name="close" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {!results && (
          <View style={{ alignItems: "center", paddingTop: 60 }}>
            <Ionicons
              name="search-outline"
              size={48}
              color={colors.mutedForeground + "40"}
            />
            <Text
              style={{
                fontSize: 13,
                color: colors.mutedForeground,
                marginTop: 12,
                textAlign,
              }}
            >
              {t("searchHint")}
            </Text>
          </View>
        )}
        {results && !hasResults && (
          <View
            style={{ alignItems: "center", paddingTop: 60 }}
            testID="no-results"
          >
            <Text style={{ color: colors.mutedForeground, textAlign }}>
              {t("noResults")}
            </Text>
          </View>
        )}
        {results?.units.map((u) => (
          <TouchableOpacity
            key={u.id}
            testID={`search-unit-${u.id}`}
            onPress={() => nav.navigate("UnitDetail", { id: u.id })}
            style={[styles.resultRow, { flexDirection: rowDirection }]}
          >
            <Ionicons
              name="business-outline"
              size={16}
              color={colors.primary}
            />
            <View
              style={{ flex: 1, alignItems: alignStart }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "500",
                  color: colors.foreground,
                  textAlign,
                  writingDirection,
                }}
              >
                {u.code}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: colors.mutedForeground,
                  textAlign,
                  writingDirection,
                }}
              >
                {isArabic ? u.projectAr : u.project}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
        {results?.contracts.map((c) => (
          <TouchableOpacity
            key={c.id}
            testID={`search-contract-${c.id}`}
            onPress={() => nav.navigate("ContractDetail", { id: c.id })}
            style={[styles.resultRow, { flexDirection: rowDirection }]}
          >
            <Ionicons
              name="document-text-outline"
              size={16}
              color={colors.primary}
            />
            <View
              style={{ flex: 1, alignItems: alignStart }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "500",
                  color: colors.foreground,
                  textAlign,
                  writingDirection,
                }}
              >
                {c.number}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    gap: 8,
  },
  input: { flex: 1, paddingVertical: 12, fontSize: 14 },
  resultRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
});



