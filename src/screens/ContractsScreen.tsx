import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import ContractCard from "@/components/contracts/ContractCard";
import ScreenHeader from "@/components/ScreenHeader";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import type { RootNavigationProp } from "@/navigation/types";
import { api } from "@/services/api";
import { useLayoutDefaults } from "@/utils/layoutDefaults";
import type { Contract } from "@/types";

export default function ContractsScreen() {
  const { t } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<RootNavigationProp>();
  const { width } = useWindowDimensions();
  const [contracts, setContracts] = useState<Contract[]>([]);
  const { direction, isArabic, rowDirection, textAlign, writingDirection } = useLayoutDefaults();

  const isCompact = width < 380;
  const horizontalPadding = isCompact ? 16 : 20;

  useEffect(() => {
    api.getContracts().then(setContracts);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        direction,
      }}
      testID="contracts-screen"
    >
      <ScreenHeader
        title={t("myContracts")}
        notificationTestID="contracts-notifications-button"
      />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingBottom: 100,
          gap: 16,
        }}
      >
        <TouchableOpacity
          testID="contracts-search-button"
          onPress={() => nav.navigate("Search")}
          style={[
            styles.searchButton,
            {
              backgroundColor: colors.muted,
              borderColor: colors.border,
              alignSelf: "flex-start",
              flexDirection: rowDirection,
            },
          ]}
        >
          <Ionicons name="search-outline" size={16} color={colors.foreground} />
          <Text
            style={{
              color: colors.foreground,
              fontSize: 13,
              fontWeight: "600",
              textAlign,
              writingDirection,
            }}
          >
            {t("search")}
          </Text>
        </TouchableOpacity>
        {contracts.map((contract) => (
          <ContractCard
            key={contract.id}
            contract={contract}
            colors={colors}
            isArabic={isArabic}
            t={t}
            onPress={() => nav.navigate("ContractDetail", { id: contract.id })}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  searchButton: {
    borderWidth: 1,
    borderRadius: 999,
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
});




