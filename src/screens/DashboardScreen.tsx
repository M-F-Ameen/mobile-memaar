import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { api } from "@/services/api";
import { useCountUp } from "@/hooks/useCountUp";
import { SkeletonList } from "@/components/SkeletonCard";
import {
  SKELETON_DELAY_MS,
  COUNT_UP_DURATION_MS,
  POINTS_TO_EGP_RATIO,
} from "@/constants";
import type { User } from "@/types";
import type { RootNavigationProp } from "@/navigation/types";

export default function DashboardScreen() {
  const { t, isRTL } = useLanguage();
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const nav = useNavigation<RootNavigationProp>();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  // Animation values
  const loyaltyCardAnim = useRef(new Animated.Value(0)).current;
  const statsAnim = useRef(new Animated.Value(0)).current;
  const quickActionsAnim = useRef(new Animated.Value(0)).current;
  const offersAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    api.getUser().then((data) => {
      setUser(data);
      setLoading(false);
      // Start entrance animations
      Animated.stagger(200, [
        Animated.timing(loyaltyCardAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(statsAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(quickActionsAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(offersAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, []);

  const pointsCount = useCountUp(
    user?.points ?? 0,
    COUNT_UP_DURATION_MS,
    !loading,
  );
  const unitsCount = useCountUp(4, 800, !loading);
  const contractsCount = useCountUp(3, 800, !loading);

  if (loading || !user) return <SkeletonList count={6} />;

  const quickActions = [
    {
      icon: "card-outline" as const,
      label: t("installments"),
      screen: "Installments" as const,
    },
    {
      icon: "people-outline" as const,
      label: t("referrals"),
      screen: "Referral" as const,
    },
    {
      icon: "gift-outline" as const,
      label: t("redeem"),
      screen: "Redemption" as const,
    },
    {
      icon: "document-text-outline" as const,
      label: t("documents"),
      screen: "Documents" as const,
    },
    {
      icon: "headset-outline" as const,
      label: t("support"),
      screen: "Support" as const,
    },
  ];

  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";
  const alignStart = isRTL ? "flex-end" : "flex-start";

  return (
    <ScrollView
      style={{
        backgroundColor: colors.background,
        direction: isRTL ? "rtl" : "ltr",
      }}
      contentContainerStyle={{ paddingBottom: 100 }}
      testID="dashboard-screen"
    >
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 20,
            flexDirection: "row",
            direction: "ltr",
          },
        ]}
        testID="dashboard-header"
      >
        {isRTL ? (
          <>
            <View
              style={{
                flexDirection: rowDirection,
                gap: 12,
              }}
            >
              <TouchableOpacity
                testID="search-button"
                onPress={() => nav.navigate("Search")}
                style={[styles.iconBtn, { backgroundColor: colors.muted }]}
              >
                <Ionicons
                  name="search-outline"
                  size={20}
                  color={colors.foreground}
                />
              </TouchableOpacity>
              <TouchableOpacity
                testID="notifications-button"
                onPress={() => nav.navigate("Notifications")}
                style={[styles.iconBtn, { backgroundColor: colors.muted }]}
              >
                <Ionicons
                  name="notifications-outline"
                  size={20}
                  color={colors.foreground}
                />
                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor: colors.accent,
                      right: undefined,
                      left: 4,
                    },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: 9,
                      fontWeight: "700",
                      color: colors.accentForeground,
                    }}
                  >
                    3
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: "row-reverse",
                alignItems: "center",
                gap: 8,
              }}
            >
              <TouchableOpacity
                onPress={() => nav.navigate("MainTabs", { screen: "Profile" })}
              >
                <Image
                  source={require("../../assets/user-image.jpg")}
                  style={styles.userImage}
                />
              </TouchableOpacity>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "700",
                  color: colors.foreground,
                  textAlign: "right",
                  writingDirection: "rtl",
                }}
              >
                {`${t("welcomeBack")} ${(isRTL ? user.nameAr : user.name).split(" ")[0]}`}
              </Text>
            </View>
          </>
        ) : (
          <>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
              }}
            >
              <TouchableOpacity
                onPress={() => nav.navigate("MainTabs", { screen: "Profile" })}
              >
                <Image
                  source={require("../../assets/user-image.jpg")}
                  style={styles.userImage}
                />
              </TouchableOpacity>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "700",
                  color: colors.foreground,
                  textAlign: "left",
                  writingDirection: "ltr",
                }}
              >
                {`${t("welcomeBack")} ${(isRTL ? user.nameAr : user.name).split(" ")[0]}`}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                gap: 12,
              }}
            >
              <TouchableOpacity
                testID="search-button"
                onPress={() => nav.navigate("Search")}
                style={[styles.iconBtn, { backgroundColor: colors.muted }]}
              >
                <Ionicons
                  name="search-outline"
                  size={20}
                  color={colors.foreground}
                />
              </TouchableOpacity>
              <TouchableOpacity
                testID="notifications-button"
                onPress={() => nav.navigate("Notifications")}
                style={[styles.iconBtn, { backgroundColor: colors.muted }]}
              >
                <Ionicons
                  name="notifications-outline"
                  size={20}
                  color={colors.foreground}
                />
                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor: colors.accent,
                      right: 4,
                      left: undefined,
                    },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: 9,
                      fontWeight: "700",
                      color: colors.accentForeground,
                    }}
                  >
                    3
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      <Animated.View
        style={[
          styles.loyaltyCard,
          { backgroundColor: colors.primary },
          {
            opacity: loyaltyCardAnim,
            transform: [
              {
                translateY: loyaltyCardAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-20, 0],
                }),
              },
            ],
          },
        ]}
        testID="loyalty-card"
      >
        <View
          style={{
            flexDirection: rowDirection,
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              color: colors.primaryForeground,
              fontWeight: "500",
              textAlign,
            }}
          >
            {t("loyaltyPoints")}
          </Text>
          <View style={[styles.tierBadge, { backgroundColor: colors.accent }]}>
            <Text
              style={{
                fontSize: 11,
                fontWeight: "700",
                color: colors.accentForeground,
              }}
            >
              {user.tier}
            </Text>
          </View>
        </View>
        <Text
          style={{
            fontSize: 44,
            fontWeight: "700",
            color: colors.primaryForeground,
            marginTop: 8,
            textAlign,
          }}
        >
          {pointsCount.toLocaleString()}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: colors.primaryForeground + "80",
            marginTop: 4,
            textAlign,
          }}
        >
          ≈ EGP {(user.points / POINTS_TO_EGP_RATIO).toLocaleString()}
        </Text>
        <View
          style={[
            styles.pendingBadge,
            {
              backgroundColor: colors.primaryForeground + "18",
              flexDirection: rowDirection,
              alignSelf: alignStart,
            },
          ]}
        >
          <Ionicons name="star" size={14} color={colors.primaryForeground} />
          <Text
            style={{
              fontSize: 13,
              color: colors.primaryForeground,
              fontWeight: "500",
              textAlign,
            }}
          >
            {user.pendingPoints} {t("pending")}
          </Text>
        </View>
      </Animated.View>

      <Animated.View
        style={[
          styles.statsRow,
          {
            flexDirection: rowDirection,
            direction: isRTL ? "rtl" : "ltr",
            transform: [
              {
                translateX: statsAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [50, 0],
                }),
              },
            ],
            opacity: statsAnim,
          },
        ]}
        testID="stat-cards"
      >
        <TouchableOpacity
          testID="stat-units"
          onPress={() => nav.navigate("MainTabs", { screen: "Units" })}
          style={[
            styles.statCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              alignItems: alignStart,
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          <View
            style={{
              flexDirection: rowDirection,
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              paddingHorizontal: 8,
              direction: isRTL ? "rtl" : "ltr",
            }}
          >
            <View
              style={[
                styles.statIcon,
                { backgroundColor: colors.primary + "15" },
              ]}
            >
              <Ionicons
                name="business-outline"
                size={24}
                color={colors.primaryForeground}
              />
            </View>
            <View
              style={{
                flexDirection: "column",
                alignItems: alignStart,
                flex: 1,
                marginLeft: isRTL ? 16 : 16,
                marginRight: isRTL ? 0 : 0,
                direction: isRTL ? "rtl" : "ltr",
              }}
            >
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "700",
                  color: colors.foreground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                }}
              >
                {unitsCount}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: colors.mutedForeground,
                  marginTop: 4,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                }}
              >
                {t("units")}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          testID="stat-contracts"
          onPress={() => nav.navigate("Contracts")}
          style={[
            styles.statCard,
            {
              backgroundColor: colors.accent + "08",
              borderColor: colors.accent + "15",
              alignItems: alignStart,
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          <View
            style={{
              flexDirection: rowDirection,
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              paddingHorizontal: 8,
              direction: isRTL ? "rtl" : "ltr",
            }}
          >
            <View
              style={[
                styles.statIcon,
                { backgroundColor: colors.accent + "15" },
              ]}
            >
              <Ionicons
                name="card-outline"
                size={24}
                color={colors.accentForeground}
              />
            </View>
            <View
              style={{
                flexDirection: "column",
                alignItems: alignStart,
                flex: 1,
                marginLeft: isRTL ? 16 : 16,
                marginRight: isRTL ? 0 : 0,
                direction: isRTL ? "rtl" : "ltr",
              }}
            >
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "700",
                  color: colors.foreground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                }}
              >
                {contractsCount}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: colors.mutedForeground,
                  marginTop: 4,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                }}
              >
                {t("contracts")}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View
        style={[
          styles.section,
          {
            transform: [
              {
                scale: quickActionsAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.8, 1],
                }),
              },
            ],
            opacity: quickActionsAnim,
          },
        ]}
        testID="quick-actions"
      >
        <Text
          style={[styles.sectionTitle, { color: colors.foreground, textAlign }]}
        >
          {t("quickActions")}
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: 12,
            paddingHorizontal: 20,
            flexDirection: rowDirection,
            direction: isRTL ? "rtl" : "ltr",
          }}
        >
          {quickActions.map(({ icon, label, screen }) => (
            <TouchableOpacity
              key={screen}
              testID={`quick-action-${screen.toLowerCase()}`}
              onPress={() => nav.navigate(screen)}
              style={[styles.quickAction, { direction: isRTL ? "rtl" : "ltr" }]}
            >
              <View
                style={[styles.quickIcon, { backgroundColor: colors.muted }]}
              >
                <Ionicons name={icon} size={24} color={colors.primary} />
              </View>
              <Text
                style={{
                  fontSize: 11,
                  color: colors.mutedForeground,
                  fontWeight: "500",
                  textAlign: "center",
                  writingDirection: isRTL ? "rtl" : "ltr",
                }}
              >
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      <View style={styles.section} testID="next-payment">
        <Text
          style={[styles.sectionTitle, { color: colors.foreground, textAlign }]}
        >
          {t("nextPaymentDue")}
        </Text>
        <TouchableOpacity
          testID="next-payment-card"
          onPress={() => nav.navigate("InstallmentDetail", { id: "1" })}
          style={[
            styles.paymentCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              flexDirection: rowDirection,
              direction: isRTL ? "rtl" : "ltr",
            },
          ]}
        >
          <View
            style={{
              flexDirection: rowDirection,
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              paddingHorizontal: 8,
              direction: isRTL ? "rtl" : "ltr",
            }}
          >
            <View
              style={[
                styles.paymentIcon,
                { backgroundColor: colors.accent + "15" },
              ]}
            >
              <Ionicons
                name="card-outline"
                size={24}
                color={colors.accentForeground}
              />
            </View>
            <View
              style={{
                flexDirection: "column",
                alignItems: alignStart,
                flex: 1,
                marginLeft: isRTL ? 16 : 16,
                marginRight: isRTL ? 0 : 0,
                direction: isRTL ? "rtl" : "ltr",
              }}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "700",
                  color: colors.foreground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                }}
              >
                Villa 42-B
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: colors.mutedForeground,
                  marginTop: 4,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                }}
              >
                {t("due")}: 2025-02-15
              </Text>
            </View>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "700",
                color: colors.accent,
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
                marginLeft: isRTL ? 0 : 16,
                marginRight: isRTL ? 16 : 0,
              }}
            >
              EGP 45,000
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <Animated.View
        style={[
          styles.section,
          {
            transform: [
              {
                translateY: offersAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [30, 0],
                }),
              },
            ],
            opacity: offersAnim,
          },
        ]}
        testID="active-offers"
      >
        <View
          style={{
            flexDirection: rowDirection,
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
            direction: isRTL ? "rtl" : "ltr",
          }}
        >
          <Text
            style={[
              styles.sectionTitle,
              { color: colors.foreground, marginBottom: 0, textAlign },
            ]}
          >
            {t("activeOffers")}
          </Text>
          <TouchableOpacity
            onPress={() => nav.navigate("MainTabs", { screen: "Offers" })}
          >
            <Text
              style={{
                fontSize: 13,
                fontWeight: "600",
                color: colors.accent,
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              }}
            >
              {t("viewAll")}
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 16, flexDirection: rowDirection }}
        >
          {[
            {
              id: "1",
              title: t("earlyPaymentBonus"),
              badge: t("payment"),
              icon: "flash-outline" as const,
              bg: colors.primary,
              textColor: colors.primaryForeground,
              badgeBg: colors.primaryForeground + "25",
              sub: t("endsFeb28"),
            },
            {
              id: "2",
              title: t("referral2xPoints"),
              badge: t("referral"),
              icon: "people-outline" as const,
              bg: "#d97706",
              textColor: "#ffffff",
              badgeBg: "#ffffff20",
              sub: t("endsFeb28"),
            },
            {
              id: "3",
              title: t("ramadanSpecial"),
              badge: t("campaign"),
              icon: "star-outline" as const,
              bg: "#059669",
              textColor: "#ffffff",
              badgeBg: "#ffffff20",
              sub: t("endsMar31"),
            },
          ].map((offer) => (
            <TouchableOpacity
              key={offer.id}
              testID={`offer-card-${offer.id}`}
              onPress={() => nav.navigate("OfferDetail", { id: offer.id })}
              style={[
                styles.offerCard,
                {
                  backgroundColor: offer.bg,
                  direction: isRTL ? "rtl" : "ltr",
                },
              ]}
            >
              <View
                style={{
                  flexDirection: rowDirection,
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <View
                  style={{
                    flexDirection: rowDirection,
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <View
                    style={[
                      styles.offerIcon,
                      { backgroundColor: offer.badgeBg },
                    ]}
                  >
                    <Ionicons
                      name={offer.icon}
                      size={20}
                      color={offer.textColor}
                    />
                  </View>
                  <View
                    style={[
                      styles.offerBadge,
                      { backgroundColor: offer.badgeBg },
                    ]}
                  >
                    <Text
                      style={{
                        fontSize: 11,
                        fontWeight: "600",
                        color: offer.textColor,
                        textAlign,
                      }}
                    >
                      {offer.badge}
                    </Text>
                  </View>
                </View>
              </View>
              <Text
                style={{
                  fontSize: 17,
                  fontWeight: "700",
                  color: offer.textColor,
                  textAlign,
                }}
              >
                {offer.title}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: offer.textColor + "80",
                  marginTop: 6,
                  textAlign,
                }}
              >
                {offer.sub}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  userImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  iconBtn: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  loyaltyCard: {
    marginHorizontal: 20,
    marginTop: 8,
    borderRadius: 24,
    padding: 24,
    overflow: "hidden",
  },
  tierBadge: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  pendingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 16,
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  statsRow: {
    flexDirection: "row",
    gap: 16,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  statCard: { flex: 1, borderRadius: 24, padding: 20, borderWidth: 1 },
  statIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  section: { paddingHorizontal: 20, marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 16 },
  quickAction: { alignItems: "center", gap: 8, width: 50 },
  quickIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  paymentCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 24,
    padding: 20,
    gap: 16,
    borderWidth: 1,
  },
  paymentIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  offerCard: { width: 280, borderRadius: 24, padding: 24, overflow: "hidden" },
  offerIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  offerBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
});
