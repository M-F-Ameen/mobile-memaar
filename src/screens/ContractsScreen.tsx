import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View, useWindowDimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import IconActionButton from "@/components/IconActionButton";
import ContractCard from "@/components/contracts/ContractCard";
import ScreenHeader from "@/components/ScreenHeader";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import type { RootNavigationProp } from "@/navigation/types";
import { api } from "@/services/api";
import type { Contract } from "@/types";

export default function ContractsScreen() {
  const { t, isRTL } = useLanguage();
  const { colors } = useTheme();
  const nav = useNavigation<RootNavigationProp>();
  const { width } = useWindowDimensions();
  const [contracts, setContracts] = useState<Contract[]>([]);

  const rowDirection = isRTL ? "row-reverse" : "row";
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
        direction: isRTL ? "rtl" : "ltr",
      }}
      testID="contracts-screen"
    >
      <ScreenHeader
        title={t("myContracts")}
        rightAction={
          <View style={[styles.headerActions, { flexDirection: rowDirection }]}>
            <IconActionButton
              icon="search-outline"
              onPress={() => nav.navigate("Search")}
              iconColor={colors.foreground}
              boxed={false}
              testID="contracts-search-button"
            />
            <IconActionButton
              icon="notifications-outline"
              onPress={() => nav.navigate("Notifications")}
              iconColor={colors.foreground}
              boxed={false}
              testID="contracts-notifications-button"
              badgeCount={3}
              badgeBackgroundColor="#d71920"
              badgeTextColor="#fff"
              badgeAlign={isRTL ? "left" : "right"}
            />
          </View>
        }
      />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingBottom: 100,
          gap: 16,
        }}
      >
        {contracts.map((contract) => (
          <ContractCard
            key={contract.id}
            contract={contract}
            colors={colors}
            isRTL={isRTL}
            t={t}
            onPress={() => nav.navigate("ContractDetail", { id: contract.id })}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerActions: {
    gap: 12,
  },
});
