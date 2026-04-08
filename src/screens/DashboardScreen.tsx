import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  useWindowDimensions,
  Platform,
} from "@/lib/react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { api } from "@/services/api";
import { useCountUp } from "@/hooks/useCountUp";
import { SkeletonList } from "@/components/SkeletonCard";
import ScreenHeader from "@/components/ScreenHeader";
import { getShadow, platformTextTight } from "@/utils/platformStyles";
import {
  COUNT_UP_DURATION_MS,
  POINTS_TO_EGP_RATIO,
} from "@/constants";
import { HOME_GOLD } from "@/constants/homeGold";
import type { User } from "@/types";
import type { RootNavigationProp } from "@/navigation/types";

export default function DashboardScreen() {
  const { t, isRTL } = useLanguage();
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const nav = useNavigation<RootNavigationProp>();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  // Animation values
  const loyaltyCardAnim = useRef(new Animated.Value(0)).current;
  const statsAnim = useRef(new Animated.Value(0)).current;
  const quickActionsAnim = useRef(new Animated.Value(0)).current;
  const offersAnim = useRef(new Animated.Value(0)).current;
  const statDotPulseAnim = useRef(new Animated.Value(0)).current;
  const activeOffersScrollRef = useRef<ScrollView | null>(null);
  const activeOffersOffsetRef = useRef(0);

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

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(statDotPulseAnim, {
          toValue: 1,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(statDotPulseAnim, {
          toValue: 0,
          duration: 850,
          useNativeDriver: true,
        }),
      ]),
    );

    pulseLoop.start();

    return () => {
      pulseLoop.stop();
    };
  }, [statDotPulseAnim]);

  const pointsCount = useCountUp(
    user?.points ?? 0,
    COUNT_UP_DURATION_MS,
    !loading,
  );
  const unitsCount = useCountUp(4, 800, !loading);
  const contractsCount = useCountUp(3, 800, !loading);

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
  const quickActionPalette: Record<
    (typeof quickActions)[number]["screen"],
    {
      inner: string;
      rim: string;
      icon: string;
      highlight: string;
      shadow: string;
      shell: string;
      shellBorder: string;
    }
  > = {
    Installments: {
      inner: isDark ? "#1e2745" : "#edf2ff",
      rim: isDark ? "#3a4a78" : "#c8d5ff",
      icon: "#4d6fd6",
      highlight: isDark ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.95)",
      shadow: isDark ? "rgba(0,0,0,0.55)" : "rgba(98,119,178,0.35)",
      shell: isDark ? "#232a36" : "#f8fafc",
      shellBorder: isDark ? "#30394a" : "#dfe6ef",
    },
    Referral: {
      inner: isDark ? "#1b2f28" : "#ecf9f1",
      rim: isDark ? "#345a4c" : "#c8ead6",
      icon: "#2f9b65",
      highlight: isDark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.95)",
      shadow: isDark ? "rgba(0,0,0,0.55)" : "rgba(74,138,102,0.32)",
      shell: isDark ? "#232a36" : "#f8fafc",
      shellBorder: isDark ? "#30394a" : "#dfe6ef",
    },
    Redemption: {
      inner: isDark ? "#342919" : "#fff4e6",
      rim: isDark ? "#5f4928" : "#f2d6b0",
      icon: "#c07a19",
      highlight: isDark ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.92)",
      shadow: isDark ? "rgba(0,0,0,0.58)" : "rgba(170,122,55,0.34)",
      shell: isDark ? "#232a36" : "#f8fafc",
      shellBorder: isDark ? "#30394a" : "#dfe6ef",
    },
    Documents: {
      inner: isDark ? "#2a2039" : "#f4efff",
      rim: isDark ? "#4b3f64" : "#ddcdfc",
      icon: "#7a4bcc",
      highlight: isDark ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.95)",
      shadow: isDark ? "rgba(0,0,0,0.58)" : "rgba(124,92,182,0.33)",
      shell: isDark ? "#232a36" : "#f8fafc",
      shellBorder: isDark ? "#30394a" : "#dfe6ef",
    },
    Support: {
      inner: isDark ? "#182e35" : "#e9f8fb",
      rim: isDark ? "#2f4f59" : "#c7e7ee",
      icon: "#1c93a8",
      highlight: isDark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.95)",
      shadow: isDark ? "rgba(0,0,0,0.56)" : "rgba(67,132,145,0.33)",
      shell: isDark ? "#232a36" : "#f8fafc",
      shellBorder: isDark ? "#30394a" : "#dfe6ef",
    },
  };
  const navHomeGold = "rgb(196, 165, 90)";
  const statCards = [
    {
      key: "units",
      testID: "stat-units",
      icon: "business-outline" as const,
      value: unitsCount,
      eyebrow: t("myUnits"),
      onPress: () => nav.navigate("MainTabs", { screen: "Units" }),
      backgroundColor: isDark ? "#232a36" : "#ffffff",
      borderColor: isDark ? "#313b4a" : "#dde3ec",
      iconBackground: isDark ? "rgba(196,165,90,0.16)" : "rgba(196,165,90,0.14)",
      iconBorderColor: isDark ? "rgba(196,165,90,0.36)" : "rgba(196,165,90,0.26)",
      iconColor: navHomeGold,
      valueColor: colors.foreground,
      accentColor: navHomeGold,
      accentSoft: isDark ? "rgba(196,165,90,0.28)" : "rgba(196,165,90,0.24)",
      metaTextColor: isDark ? "#f5e7be" : "#5a4320",
      highlight: isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.85)",
      shade: isDark ? "rgba(0,0,0,0.30)" : "rgba(24,39,65,0.08)",
      glow: isDark ? "rgba(196,165,90,0.12)" : "rgba(196,165,90,0.10)",
      rim: isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.94)",
      iconGloss: isDark ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.85)",
      iconShade: isDark ? "rgba(0,0,0,0.32)" : "rgba(79,58,22,0.14)",
    },
    {
      key: "contracts",
      testID: "stat-contracts",
      icon: "document-text-outline" as const,
      value: contractsCount,
      eyebrow: t("myContracts"),
      onPress: () => nav.navigate("Contracts"),
      backgroundColor: isDark ? "#2b2418" : "#fff8ec",
      borderColor: isDark ? "#4e3f22" : "#efd8aa",
      iconBackground: isDark ? "rgba(196,165,90,0.22)" : "rgba(196,165,90,0.18)",
      iconBorderColor: isDark ? "rgba(196,165,90,0.40)" : "rgba(196,165,90,0.30)",
      iconColor: navHomeGold,
      valueColor: colors.foreground,
      accentColor: navHomeGold,
      accentSoft: isDark ? "rgba(196,165,90,0.32)" : "rgba(196,165,90,0.26)",
      metaTextColor: isDark ? "#f7e8bf" : "#4f3a16",
      highlight: isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.88)",
      shade: isDark ? "rgba(0,0,0,0.34)" : "rgba(106,76,24,0.12)",
      glow: isDark ? "rgba(196,165,90,0.14)" : "rgba(196,165,90,0.12)",
      rim: isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.96)",
      iconGloss: isDark ? "rgba(255,255,255,0.11)" : "rgba(255,255,255,0.88)",
      iconShade: isDark ? "rgba(0,0,0,0.34)" : "rgba(92,67,20,0.16)",
    },
  ];

  const rowDirection = isRTL ? "row-reverse" : "row";
  const textAlign = isRTL ? "right" : "left";
  const alignStart = isRTL ? "flex-end" : "flex-start";
  const writingDirection = isRTL ? "rtl" : "ltr";
  const direction = Platform.OS === "web" ? writingDirection : undefined;
  const firstName = (isRTL ? user?.nameAr : user?.name)?.split(" ")[0] ?? "";
  const greeting = `${t("welcomeShort")} ${firstName}`;
  const isSmallScreen = screenWidth < 360;
  const isCompactScreen = screenWidth < 340;
  const isLargeScreen = screenWidth >= 430;
  const homepageGold = navHomeGold;
  const homepageGoldStrong = isDark ? HOME_GOLD.base : HOME_GOLD.deep;
  const homepageGoldSoft = isDark
    ? "rgba(244,209,136,0.22)"
    : "rgba(207,145,71,0.16)";
  const homepageGoldText = HOME_GOLD.shadow;
  const loyaltyGold = navHomeGold;
  const loyaltyGoldMuted = isDark
    ? "rgba(244,209,136,0.84)"
    : "rgba(207,145,71,0.84)";
  const loyaltyGoldSoft = isDark
    ? "rgba(244,209,136,0.18)"
    : "rgba(207,145,71,0.18)";
  const loyaltyGoldBadge = isDark
    ? "rgba(244,209,136,0.24)"
    : "rgba(207,145,71,0.24)";
  const pointsGoldShadow = isDark
    ? "rgba(98,16,0,0.56)"
    : "rgba(98,16,0,0.42)";
  const pointsGoldShine = isDark
    ? "rgba(244,209,136,0.34)"
    : "rgba(207,145,71,0.30)";
  const paymentCardSurface = isDark ? "#1f2530" : "#ffffff";
  const paymentCardBorder = isDark ? "#2f3847" : "#dde3ec";
  const paymentCardHighlight = isDark
    ? "rgba(255,255,255,0.035)"
    : "rgba(255,255,255,0.42)";
  const paymentCardShade = isDark
    ? "rgba(0,0,0,0.16)"
    : "rgba(29,45,74,0.045)";
  const paymentDateBadgeBg = isDark
    ? "rgba(196,165,90,0.14)"
    : "rgba(196,165,90,0.12)";
  const paymentDateBadgeBorder = isDark
    ? "rgba(196,165,90,0.28)"
    : "rgba(196,165,90,0.22)";
  const paymentIconShell = isDark ? "#243042" : "#f9fbff";
  const paymentIconShellBorder = isDark ? "#384559" : "#dde5f0";
  const paymentIconInner = isDark ? "rgba(196,165,90,0.18)" : "rgba(196,165,90,0.16)";
  const paymentIconInnerBorder = isDark
    ? "rgba(196,165,90,0.34)"
    : "rgba(196,165,90,0.26)";
  const paymentIconGloss = isDark
    ? "rgba(255,255,255,0.10)"
    : "rgba(255,255,255,0.88)";
  const paymentIconShade = isDark
    ? "rgba(0,0,0,0.30)"
    : "rgba(86,64,25,0.16)";
  const horizontalPadding = isSmallScreen ? 14 : isLargeScreen ? 24 : 20;
  const sectionMarginTop = isSmallScreen ? 20 : 24;
  const cardRadius = isSmallScreen ? 20 : 24;
  const baseCardPadding = isSmallScreen ? 16 : 20;
  const sectionTitleSize = isSmallScreen ? 16 : 18;
  const pointsFontSize = isSmallScreen ? 34 : isLargeScreen ? 46 : 44;
  const statsNumberFontSize = isSmallScreen ? 24 : 28;
  const statIconSize = isSmallScreen ? 50 : 56;
  const quickActionGap = isSmallScreen ? 8 : 10;
  const quickActionSectionWidth = screenWidth - horizontalPadding * 2;
  const quickActionWidth = Math.floor(
    (quickActionSectionWidth - quickActionGap * 4) / 5,
  );
  const quickActionShellSize = Math.max(
    40,
    Math.min(52, quickActionWidth - (isSmallScreen ? 10 : 12)),
  );
  const quickActionInnerSize = Math.max(
    30,
    quickActionShellSize - (isSmallScreen ? 10 : 8),
  );
  const offerCardWidth = Math.max(
    220,
    Math.min(320, screenWidth - horizontalPadding * 2),
  );
  const activeOffersBase = [
    {
      id: "1",
      title: t("earlyPaymentBonus"),
      badge: t("payment"),
      icon: "flash-outline" as const,
      bg: colors.primary,
      textColor: loyaltyGold,
      badgeBg: loyaltyGoldBadge,
      sub: t("endsFeb28"),
      highlight: "rgba(255,255,255,0.07)",
      shade: "rgba(0,0,0,0.07)",
      iconShell: "rgba(255,255,255,0.12)",
      iconRim: "rgba(255,255,255,0.18)",
      footerBg: "rgba(255,255,255,0.08)",
      footerBorder: "rgba(255,255,255,0.14)",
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
      highlight: "rgba(255,255,255,0.08)",
      shade: "rgba(116, 55, 4, 0.12)",
      iconShell: "rgba(255,255,255,0.14)",
      iconRim: "rgba(255,255,255,0.22)",
      footerBg: "rgba(255,255,255,0.10)",
      footerBorder: "rgba(255,255,255,0.14)",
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
      highlight: "rgba(255,255,255,0.08)",
      shade: "rgba(4, 78, 58, 0.12)",
      iconShell: "rgba(255,255,255,0.14)",
      iconRim: "rgba(255,255,255,0.22)",
      footerBg: "rgba(255,255,255,0.10)",
      footerBorder: "rgba(255,255,255,0.14)",
    },
  ];
  const activeOffersLoop = [
    ...activeOffersBase,
    ...activeOffersBase,
    ...activeOffersBase,
  ];
  const contentBottomPadding = Math.max(100, insets.bottom + 84);

  useEffect(() => {
    if (loading || !user) return;

    const offerStep = offerCardWidth + 16;
    const baseLoopWidth = offerStep * activeOffersBase.length;
    const startOffset = baseLoopWidth;
    const pixelStep = 1.2;

    const initialTimer = setTimeout(() => {
      activeOffersScrollRef.current?.scrollTo({
        x: startOffset,
        animated: false,
      });
      activeOffersOffsetRef.current = startOffset;
    }, 0);

    const intervalId = setInterval(() => {
      let nextOffset = activeOffersOffsetRef.current + pixelStep;

      if (nextOffset >= baseLoopWidth * 2) {
        nextOffset = baseLoopWidth;
      }

      activeOffersScrollRef.current?.scrollTo({
        x: nextOffset,
        animated: false,
      });
      activeOffersOffsetRef.current = nextOffset;
    }, 16);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalId);
    };
  }, [offerCardWidth, activeOffersBase.length, loading, user]);

  if (loading || !user) return <SkeletonList count={6} />;

  return (
    <ScrollView
      style={{
        backgroundColor: colors.background,
        direction,
      }}
      contentContainerStyle={{ paddingBottom: contentBottomPadding }}
      testID="dashboard-screen"
    >
      <ScreenHeader
        title={greeting}
        showBack={false}
        testID="dashboard-header"
        notificationTestID="notifications-button"
      />

      <Animated.View
        style={[
          styles.loyaltyCard,
          {
            backgroundColor: colors.primary,
            marginHorizontal: horizontalPadding,
            borderRadius: cardRadius,
            padding: isSmallScreen ? 18 : 24,
          },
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
              color: loyaltyGold,
              fontWeight: "500",
              textAlign,
              writingDirection,
              flexShrink: 1,
            }}
            numberOfLines={1}
          >
            {t("loyaltyPoints")}
          </Text>
          <View style={[styles.tierBadge, { backgroundColor: homepageGold }]}>
            <Text
            style={{
              fontSize: 11,
              fontWeight: "700",
              color: homepageGoldText,
              textAlign: "center",
              writingDirection,
            }}
            >
              {user.tier}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.points3DContainer,
            { marginTop: 8, minHeight: pointsFontSize * 1.15 },
          ]}
        >
          <Text
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              fontSize: pointsFontSize,
              fontWeight: "800",
              color: pointsGoldShadow,
              textAlign,
              writingDirection,
              letterSpacing: 0.4,
              transform: [{ translateY: 2 }],
              ...platformTextTight,
            }}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
          >
            {pointsCount.toLocaleString()}
          </Text>
          <Text
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              fontSize: pointsFontSize,
              fontWeight: "800",
              color: pointsGoldShine,
              textAlign,
              writingDirection,
              letterSpacing: 0.4,
              transform: [{ translateY: -1 }],
              ...platformTextTight,
            }}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
          >
            {pointsCount.toLocaleString()}
          </Text>
          <Text
            style={{
              fontSize: pointsFontSize,
              fontWeight: "800",
              color: loyaltyGold,
              textAlign,
              writingDirection,
              letterSpacing: 0.4,
              ...platformTextTight,
            }}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
          >
            {pointsCount.toLocaleString()}
          </Text>
        </View>
        <View
          style={[
            styles.loyaltyMetaRow,
            {
              flexDirection: rowDirection,
              alignSelf: alignStart,
            },
          ]}
        >
          <View
            style={[
              styles.pendingBadge,
              {
                backgroundColor: loyaltyGoldSoft,
                flexDirection: rowDirection,
              },
            ]}
          >
            <Ionicons name="star" size={14} color={loyaltyGold} />
            <Text
              style={{
                fontSize: 13,
                color: loyaltyGold,
                fontWeight: "500",
                textAlign,
                writingDirection,
                flexShrink: 1,
              }}
              numberOfLines={1}
            >
              {user.pendingPoints} {t("pending")}
            </Text>
          </View>
          <Text
            style={{
              fontSize: 14,
              color: loyaltyGoldMuted,
              textAlign,
              writingDirection,
              flexShrink: 1,
            }}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            ˜ EGP {(user.points / POINTS_TO_EGP_RATIO).toLocaleString()}
          </Text>
        </View>
      </Animated.View>

      <Animated.View
        style={[
          styles.statsRow,
          {
            flexDirection: isCompactScreen ? "column" : rowDirection,
            direction,
            gap: isSmallScreen ? 12 : 16,
            paddingHorizontal: horizontalPadding,
            marginTop: sectionMarginTop - 4,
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
        {statCards.map((card) => (
          <TouchableOpacity
            key={card.key}
            testID={card.testID}
            onPress={card.onPress}
            style={[
              styles.statCardModern,
              {
                backgroundColor: card.backgroundColor,
                borderColor: card.borderColor,
                borderRadius: cardRadius,
                padding: baseCardPadding,
                width: isCompactScreen ? "100%" : undefined,
                minHeight: isSmallScreen ? 124 : 136,
                direction,
              },
            ]}
          >
            <View
              pointerEvents="none"
              style={[styles.statCardGlow, { backgroundColor: card.glow }]}
            />
            <View
              pointerEvents="none"
              style={[styles.statCardRim, { backgroundColor: card.rim }]}
            />
            <View
              pointerEvents="none"
              style={[styles.statCardHighlight, { backgroundColor: card.highlight }]}
            />
            <View
              pointerEvents="none"
              style={[styles.statCardShade, { backgroundColor: card.shade }]}
            />
            <View style={styles.statCardContent}>
              <View
                style={[
                  styles.statCardHeader,
                  { flexDirection: rowDirection, marginBottom: isSmallScreen ? 8 : 10 },
                ]}
              >
                <View style={[styles.statIconGroup, { flexDirection: rowDirection }]}>
                  <View style={styles.statNumberTopWrap}>
                    <Text
                      style={[
                        styles.statNumberTopShadow,
                        {
                          textAlign,
                          writingDirection: isRTL ? "rtl" : "ltr",
                        },
                      ]}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.9}
                    >
                      {card.value}
                    </Text>
                    <Text
                      style={[
                        styles.statNumberTopHighlight,
                        {
                          textAlign,
                          writingDirection: isRTL ? "rtl" : "ltr",
                        },
                      ]}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.9}
                    >
                      {card.value}
                    </Text>
                    <Text
                      style={[
                        styles.statNumberTop,
                        {
                          color: card.valueColor,
                          textAlign,
                          writingDirection: isRTL ? "rtl" : "ltr",
                        },
                      ]}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.9}
                    >
                      {card.value}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.statIcon,
                      {
                        backgroundColor: card.iconBackground,
                        borderColor: card.iconBorderColor,
                        width: statIconSize,
                        height: statIconSize,
                        borderRadius: isSmallScreen ? 14 : 16,
                      },
                    ]}
                  >
                    <View
                      pointerEvents="none"
                      style={[
                        styles.statSurfaceGloss,
                        { backgroundColor: card.iconGloss },
                      ]}
                    />
                    <View
                      pointerEvents="none"
                      style={[
                        styles.statSurfaceShade,
                        { backgroundColor: card.iconShade },
                      ]}
                    />
                    <Ionicons
                      name={card.icon}
                      size={isSmallScreen ? 21 : 23}
                      color={card.iconColor}
                    />
                  </View>
                </View>
              </View>
              <View
                style={[
                  styles.statCardBottom,
                  {
                    flexDirection: rowDirection,
                    marginTop: 2,
                  },
                ]}
              >
              </View>
              <View
                style={[
                  styles.statMetaChip,
                  {
                    alignSelf: alignStart,
                    backgroundColor: card.accentSoft,
                    flexDirection: rowDirection,
                  },
                ]}
              >
                <View style={styles.statMetaDotWrap}>
                  <Animated.View
                    style={[
                      styles.statMetaDotPulse,
                      {
                        opacity: statDotPulseAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.2, 0.7],
                        }),
                        transform: [
                          {
                            scale: statDotPulseAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: [0.85, 1.9],
                            }),
                          },
                        ],
                      },
                    ]}
                  />
                  <View style={styles.statMetaDot} />
                </View>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "700",
                    color: card.metaTextColor,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                    ...platformTextTight,
                  }}
                  numberOfLines={1}
                >
                  {card.eyebrow}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </Animated.View>

      <Animated.View
        style={[
          styles.section,
          {
            paddingHorizontal: horizontalPadding,
            marginTop: sectionMarginTop,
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
          style={[
            styles.sectionTitle,
            {
              color: colors.foreground,
              textAlign,
              writingDirection,
              fontSize: sectionTitleSize,
            },
          ]}
          numberOfLines={1}
        >
          {t("quickActions")}
        </Text>
        <View
          style={{
            gap: quickActionGap,
            flexDirection: rowDirection,
            direction,
          }}
        >
          {quickActions.map(({ icon, label, screen }) => {
            const palette = quickActionPalette[screen];
            const shellSize = quickActionShellSize;
            const innerSize = quickActionInnerSize;

            return (
              <TouchableOpacity
                key={screen}
                testID={`quick-action-${screen.toLowerCase()}`}
                onPress={() => nav.navigate(screen)}
                style={[
                  styles.quickAction,
                  {
                    direction,
                    width: quickActionWidth,
                  },
                ]}
              >
                <View
                  style={[
                    styles.quickIconShell,
                    {
                      backgroundColor: palette.shell,
                      borderColor: palette.shellBorder,
                      width: shellSize,
                      height: shellSize,
                      borderRadius: shellSize / 2,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.quickIconHighlight,
                      {
                        backgroundColor: palette.highlight,
                      },
                    ]}
                  />
                  <View
                    style={[
                      styles.quickIconShadow,
                      {
                        backgroundColor: palette.shadow,
                      },
                    ]}
                  />
                  <View
                    style={[
                      styles.quickIconInner,
                      {
                        backgroundColor: palette.inner,
                        borderColor: palette.rim,
                        width: innerSize,
                        height: innerSize,
                        borderRadius: innerSize / 2,
                      },
                    ]}
                  >
                    <Ionicons
                      name={icon}
                      size={isSmallScreen ? 22 : 24}
                      color={palette.icon}
                    />
                  </View>
                </View>
                <Text
                  style={{
                    fontSize: isSmallScreen ? 11 : 12,
                    color: colors.foreground,
                    fontWeight: "600",
                    textAlign: "center",
                    writingDirection: isRTL ? "rtl" : "ltr",
                    lineHeight: isSmallScreen ? 13 : 14,
                    minHeight: isSmallScreen ? 24 : 28,
                    opacity: 0.9,
                    ...platformTextTight,
                  }}
                  numberOfLines={2}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </Animated.View>

      <View
        style={[
          styles.section,
          { paddingHorizontal: horizontalPadding, marginTop: sectionMarginTop },
        ]}
        testID="next-payment"
      >
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.foreground, textAlign, fontSize: sectionTitleSize },
          ]}
          numberOfLines={1}
        >
          {t("nextPaymentDue")}
        </Text>
        <TouchableOpacity
          testID="next-payment-card"
          onPress={() => nav.navigate("InstallmentDetail", { id: "1" })}
          style={[
            styles.paymentCard,
            {
              backgroundColor: paymentCardSurface,
              borderColor: paymentCardBorder,
              flexDirection: rowDirection,
              direction,
              borderRadius: cardRadius,
              padding: baseCardPadding,
            },
          ]}
        >
          <View
            pointerEvents="none"
            style={[
              styles.paymentCardHighlight,
              { backgroundColor: paymentCardHighlight },
            ]}
          />
          <View
            pointerEvents="none"
            style={[styles.paymentCardShade, { backgroundColor: paymentCardShade }]}
          />
          <View
            style={{
              flexDirection: rowDirection,
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              paddingHorizontal: isSmallScreen ? 4 : 8,
              direction,
              gap: isSmallScreen ? 8 : 12,
            }}
          >
            <View
              style={[
                styles.paymentIcon,
                {
                  backgroundColor: paymentIconShell,
                  borderColor: paymentIconShellBorder,
                  width: statIconSize,
                  height: statIconSize,
                  borderRadius: isSmallScreen ? 14 : 16,
                },
              ]}
            >
              <View
                style={[
                  styles.paymentIconInner,
                  {
                    backgroundColor: paymentIconInner,
                    borderColor: paymentIconInnerBorder,
                  },
                ]}
              >
                <View
                  pointerEvents="none"
                  style={[
                    styles.paymentIconGloss,
                    { backgroundColor: paymentIconGloss },
                  ]}
                />
                <View
                  pointerEvents="none"
                  style={[
                    styles.paymentIconShade,
                    { backgroundColor: paymentIconShade },
                  ]}
                />
                <Ionicons
                  name="card-outline"
                  size={isSmallScreen ? 22 : 24}
                  color={homepageGoldStrong}
                />
              </View>
            </View>
            <View
              style={{
                flexDirection: "column",
                alignItems: alignStart,
                flex: 1,
                marginStart: isSmallScreen ? 8 : 12,
                direction,
              }}
            >
              <Text
                style={{
                  fontSize: isSmallScreen ? 14 : 15,
                  fontWeight: "700",
                  color: colors.foreground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                  flexShrink: 1,
                }}
                numberOfLines={1}
              >
                Villa 42-B
              </Text>
              <View
                style={[
                  styles.paymentDueBadge,
                  {
                    backgroundColor: paymentDateBadgeBg,
                    borderColor: paymentDateBadgeBorder,
                    flexDirection: rowDirection,
                  },
                ]}
              >
                <Ionicons name="calendar-outline" size={12} color={homepageGoldStrong} />
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.mutedForeground,
                    textAlign,
                    writingDirection: isRTL ? "rtl" : "ltr",
                    flexShrink: 1,
                    ...platformTextTight,
                  }}
                  numberOfLines={1}
                >
                  {t("due")}: 2025-02-15
                </Text>
              </View>
            </View>
            <View style={{ alignItems: alignStart }}>
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "600",
                  color: colors.mutedForeground,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                  textTransform: "uppercase",
                  letterSpacing: 0.4,
                  ...platformTextTight,
                }}
                numberOfLines={1}
              >
                Amount
              </Text>
              <Text
                style={{
                  fontSize: isSmallScreen ? 18 : 20,
                  fontWeight: "800",
                  color: homepageGoldStrong,
                  textAlign,
                  writingDirection: isRTL ? "rtl" : "ltr",
                  marginTop: 4,
                  flexShrink: 1,
                  ...platformTextTight,
                }}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
              >
                EGP 45,000
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <Animated.View
        style={[
          styles.section,
          {
            paddingHorizontal: horizontalPadding,
            marginTop: sectionMarginTop,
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
            direction,
          }}
        >
          <Text
            style={[
              styles.sectionTitle,
              {
                color: colors.foreground,
                marginBottom: 0,
                textAlign,
                fontSize: sectionTitleSize,
                flexShrink: 1,
              },
            ]}
            numberOfLines={1}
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
                color: homepageGoldStrong,
                textAlign,
                writingDirection: isRTL ? "rtl" : "ltr",
              }}
              numberOfLines={1}
            >
              {t("viewAll")}
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          ref={activeOffersScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 16, flexDirection: rowDirection }}
        >
          {activeOffersLoop.map((offer, index) => (
            <TouchableOpacity
              key={`${offer.id}-${index}`}
              testID={`offer-card-${offer.id}`}
              onPress={() => nav.navigate("OfferDetail", { id: offer.id })}
              style={[
                styles.offerCard,
                {
                  width: offerCardWidth,
                  borderRadius: cardRadius,
                  padding: isSmallScreen ? 18 : 20,
                  backgroundColor: offer.bg,
                  borderColor: offer.footerBorder,
                  direction,
                },
              ]}
            >
              <View
                pointerEvents="none"
                style={[
                  styles.offerCardHighlight,
                  { backgroundColor: offer.highlight },
                ]}
              />
              <View
                pointerEvents="none"
                style={[
                  styles.offerCardShade,
                  { backgroundColor: offer.shade },
                ]}
              />
              <View
                style={{
                  flexDirection: rowDirection,
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  marginBottom: 14,
                  gap: 12,
                }}
              >
                <View
                  style={{
                    flexDirection: rowDirection,
                    alignItems: "center",
                    gap: 10,
                    flexShrink: 1,
                  }}
                >
                  <View
                    style={[
                      styles.offerIcon,
                      {
                        backgroundColor: offer.iconShell,
                        borderColor: offer.iconRim,
                      },
                    ]}
                  >
                    <View
                      pointerEvents="none"
                      style={styles.offerIconGloss}
                    />
                    <View
                      pointerEvents="none"
                      style={styles.offerIconShade}
                    />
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
                fontWeight: "700",
                color: offer.textColor,
                textAlign,
                writingDirection,
                textTransform: "uppercase",
                        letterSpacing: 0.3,
                      }}
                      numberOfLines={1}
                    >
                      {offer.badge}
                    </Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.offerPill,
                    {
                      backgroundColor: offer.footerBg,
                      borderColor: offer.footerBorder,
                    },
                  ]}
                >
                  <Ionicons
                    name="sparkles-outline"
                    size={12}
                    color={offer.textColor}
                  />
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: "700",
                      color: offer.textColor,
                      textAlign,
                      writingDirection,
                      ...platformTextTight,
                    }}
                    numberOfLines={1}
                  >
                    Live
                  </Text>
                </View>
              </View>
              <Text
                style={{
                  fontSize: isSmallScreen ? 16 : 18,
                  fontWeight: "800",
                  color: offer.textColor,
                  textAlign,
                  writingDirection,
                  flexShrink: 1,
                  lineHeight: isSmallScreen ? 22 : 24,
                  ...platformTextTight,
                }}
                numberOfLines={2}
              >
                {offer.title}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: offer.textColor + "CC",
                  marginTop: 8,
                  textAlign,
                  writingDirection,
                  flexShrink: 1,
                  lineHeight: 18,
                }}
                numberOfLines={2}
              >
                {offer.sub}
              </Text>
              <View
                style={[
                  styles.offerFooter,
                  {
                    backgroundColor: offer.footerBg,
                    borderColor: offer.footerBorder,
                  },
                ]}
              >
                <View
                  style={{
                    flexDirection: rowDirection,
                    alignItems: "center",
                    gap: 6,
                    flexShrink: 1,
                  }}
                >
                  <Ionicons
                    name="time-outline"
                    size={14}
                    color={offer.textColor}
                  />
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: "600",
                      color: offer.textColor,
                      textAlign,
                      writingDirection,
                      ...platformTextTight,
                    }}
                    numberOfLines={1}
                  >
                    Limited-time offer
                  </Text>
                </View>
                <View
                  style={[
                    styles.offerActionChip,
                    { backgroundColor: offer.badgeBg },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: "700",
                      color: offer.textColor,
                      textAlign,
                      writingDirection,
                      ...platformTextTight,
                    }}
                    numberOfLines={1}
                  >
                    Explore
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loyaltyCard: {
    marginTop: 8,
    overflow: "hidden",
  },
  points3DContainer: {
    position: "relative",
    justifyContent: "center",
  },
  tierBadge: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  loyaltyMetaRow: {
    alignItems: "center",
    gap: 10,
    marginTop: 14,
  },
  pendingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  statsRow: {
    flexDirection: "row",
  },
  statCardModern: {
    flex: 1,
    borderWidth: 1,
    justifyContent: "flex-start",
    overflow: "hidden",
    position: "relative",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 7,
  },
  statCardGlow: {
    position: "absolute",
    top: -18,
    right: -10,
    width: 110,
    height: 110,
    borderRadius: 999,
  },
  statCardRim: {
    position: "absolute",
    top: 1,
    left: 1,
    right: 1,
    height: 2,
    opacity: 0.95,
  },
  statCardHighlight: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "48%",
  },
  statCardShade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "36%",
  },
  statCardContent: {
    flex: 1,
    justifyContent: "space-between",
    gap: 8,
  },
  statCardHeader: {
    justifyContent: "space-between",
    alignItems: "center",
  },
  statCardBottom: {
    justifyContent: "flex-start",
    alignItems: "center",
    minHeight: 0,
  },
  statIconGroup: {
    alignItems: "center",
    gap: 12,
  },
  statNumberTopWrap: {
    minWidth: 52,
    minHeight: 46,
    justifyContent: "center",
    position: "relative",
  },
  statNumberTop: {
    fontSize: 42,
    fontWeight: "800",
    minWidth: 28,
    letterSpacing: 0.3,
    textShadowColor: "rgba(0,0,0,0.18)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    ...platformTextTight,
  },
  statNumberTopShadow: {
    position: "absolute",
    fontSize: 42,
    fontWeight: "800",
    minWidth: 28,
    letterSpacing: 0.3,
    color: "rgba(44, 30, 10, 0.42)",
    transform: [{ translateX: 0.8 }, { translateY: 2 }],
    ...platformTextTight,
  },
  statNumberTopHighlight: {
    position: "absolute",
    fontSize: 42,
    fontWeight: "800",
    minWidth: 28,
    letterSpacing: 0.3,
    color: "rgba(255,255,255,0.42)",
    transform: [{ translateX: -0.5 }, { translateY: -1 }],
    ...platformTextTight,
  },
  statIcon: {
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  statSurfaceGloss: {
    position: "absolute",
    top: 2,
    left: 3,
    right: 3,
    height: "34%",
    borderRadius: 999,
  },
  statSurfaceShade: {
    position: "absolute",
    left: 2,
    right: 2,
    bottom: 2,
    height: "32%",
    borderRadius: 999,
  },
  statMetaChip: {
    marginTop: 4,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: "center",
    gap: 6,
  },
  statMetaDotWrap: {
    width: 10,
    height: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  statMetaDotPulse: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: "rgba(46, 204, 113, 0.34)",
  },
  statMetaDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#2ecc71",
  },
  section: {},
  sectionTitle: { fontWeight: "700", marginBottom: 16 },
  quickAction: { alignItems: "center", gap: 8 },
  quickIconShell: {
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    ...getShadow("icon"),
  },
  quickIconHighlight: {
    position: "absolute",
    top: 4,
    left: 5,
    width: "56%",
    height: "34%",
    borderRadius: 99,
    opacity: 0.95,
  },
  quickIconShadow: {
    position: "absolute",
    bottom: 4,
    right: 5,
    width: "58%",
    height: "36%",
    borderRadius: 99,
    opacity: 0.42,
  },
  quickIconInner: {
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  paymentCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 6,
  },
  paymentCardHighlight: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "24%",
  },
  paymentCardShade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "20%",
  },
  paymentIcon: {
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    ...getShadow("icon"),
  },
  paymentIconInner: {
    width: "74%",
    height: "74%",
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  paymentIconGloss: {
    position: "absolute",
    top: 2,
    left: 4,
    right: 4,
    height: "34%",
    borderRadius: 10,
  },
  paymentIconShade: {
    position: "absolute",
    left: 3,
    right: 3,
    bottom: 3,
    height: "30%",
    borderRadius: 10,
  },
  paymentDueBadge: {
    marginTop: 8,
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  offerCard: {
    overflow: "hidden",
    position: "relative",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 8,
    gap: 0,
  },
  offerCardHighlight: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "24%",
  },
  offerCardShade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "20%",
  },
  offerIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    overflow: "hidden",
  },
  offerIconGloss: {
    position: "absolute",
    top: 2,
    left: 3,
    right: 3,
    height: "36%",
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.22)",
  },
  offerIconShade: {
    position: "absolute",
    left: 3,
    right: 3,
    bottom: 3,
    height: "28%",
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.12)",
  },
  offerBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  offerPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  offerFooter: {
    marginTop: 14,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  offerActionChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    minWidth: 70,
    alignItems: "center",
    justifyContent: "center",
  },
});

