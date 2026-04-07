import React, { createContext, useContext, useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { DevSettings, I18nManager, Platform } from "react-native";

type Language = "en" | "ar";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    welcomeBack: "Welcome back,",
    welcomeShort: "Welcome",
    skip: "Skip",
    next: "Next",
    getStarted: "Get Started",
    viewAll: "View All",
    copy: "Copy",
    share: "Share",
    redeem: "Redeem",
    logout: "Logout",
    points: "Points",
    pts: "pts",
    search: "Search",
    searchPlaceholder: "Search units, contracts, documents...",
    searchHint: "Search for units, contracts, or documents",
    noResults: "No results found",
    home: "Home",
    units: "Units",
    wallet: "Wallet",
    offers: "Offers",
    profile: "Profile",
    onboarding1Title: "Manage Your Properties",
    onboarding1Subtitle:
      "View all your units, contracts, and payment schedules in one place.",
    onboarding2Title: "Earn Loyalty Points",
    onboarding2Subtitle:
      "Get rewarded for every payment and refer friends to earn more.",
    onboarding3Title: "Redeem Rewards",
    onboarding3Subtitle:
      "Use your points for discounts, upgrades, and exclusive services.",
    welcomeBackTitle: "Welcome Back",
    signInSubtitle: "Sign in to your Memaar Degla account",
    emailOrPhone: "Email or Phone",
    emailPlaceholder: "Enter your email or phone",
    password: "Password",
    passwordPlaceholder: "Enter your password",
    forgotPassword: "Forgot Password?",
    signIn: "Sign In",
    signInWithOtp: "Sign in with OTP instead",
    loyaltyPoints: "Loyalty Points",
    pending: "pending",
    contracts: "Contracts",
    quickActions: "Quick Actions",
    installments: "Installments",
    referrals: "Referrals",
    documents: "Documents",
    support: "Support",
    nextPaymentDue: "Next Payment Due",
    due: "Due",
    activeOffers: "Active Offers",
    earlyPaymentBonus: "Early Payment Bonus",
    referral2xPoints: "Referral Double Points",
    endsFeb28: "Ends Feb 28",
    myUnits: "My Units",
    active: "Active",
    handover: "Handover",
    underConstruction: "Under Construction",
    villa: "Villa",
    apartment: "Apartment",
    townhouse: "Townhouse",
    myWallet: "My Wallet",
    availablePoints: "Available Points",
    pendingStat: "Pending",
    redeemed: "Redeemed",
    expired: "Expired",
    totalEarned: "Total Earned",
    viewTransactionHistory: "View Transaction History",
    offersAndCampaigns: "Offers & Campaigns",
    payment: "Payment",
    referral: "Referral",
    campaign: "Campaign",
    earlyPaymentDesc:
      "Pay your installments early and earn 2x loyalty points on every payment.",
    referralDoubleDesc:
      "Refer a friend and both of you earn double points when they make their first purchase.",
    ramadanSpecial: "Ramadan Special Offer",
    ramadanDesc:
      "Exclusive Ramadan discounts on select units. Limited time offer.",
    referralDoublePoints: "Referral Double Points",
    endsMar31: "Ends Mar 31",
    email: "Email",
    phone: "Phone",
    myContracts: "My Contracts",
    editProfile: "Edit Profile",
    fullName: "Full Name",
    changePhoto: "Tap to change photo",
    customerCode: "Customer Code",
    saveChanges: "Save Changes",
    profileUpdated: "Profile updated successfully",
    paid: "Paid",
    overdue: "Overdue",
    upcoming: "Upcoming",
    installmentDetails: "Installment Details",
    installmentAmount: "Amount",
    dueDate: "Due Date",
    paymentMethodLabel: "Payment Method",
    paidOn: "Paid On",
    overdueWarning: "Overdue Payment",
    overdueWarningDesc:
      "This installment is overdue. A penalty of 1% per month may apply.",
    payNow: "Pay Now",
    confirmPayment: "Confirm Payment",
    cancel: "Cancel",
    confirm: "Confirm",
    paymentSuccess: "Payment processed successfully",
    yourReferralCode: "Your Referral Code",
    registered: "Registered",
    converted: "Converted",
    pointsFromReferrals: "Points from Referrals",
    notifications: "Notifications",
    pointsEarned: "Points Earned",
    installmentReminder: "Installment Reminder",
    newCampaign: "New Campaign",
    tierUpgrade: "Tier Upgrade",
    referralBonus: "Referral Bonus",
    allNotifications: "All",
    unreadNotifications: "Unread",
    notificationDeleted: "Notification deleted",
    noNotifications: "No notifications",
    markAllRead: "Mark All Read",
    contract: "Contract",
    receipt: "Receipt",
    statement: "Statement",
    unitDocument: "Unit Document",
    project: "Project",
    redeemPoints: "Redeem Points",
    availableBalance: "Available Balance",
    installmentDiscount: "Installment Discount",
    installmentDiscountDesc: "Get a discount on your next installment payment.",
    newUnitDiscount: "New Unit Discount",
    newUnitDiscountDesc: "Discount on purchasing a new unit in any project.",
    finishingUpgrade: "Finishing Upgrade",
    finishingUpgradeDesc: "Upgrade your unit's finishing to premium quality.",
    serviceVoucher: "Service Voucher",
    serviceVoucherDesc: "Redeem for maintenance or facility services.",
    salesAgreement: "Sales Agreement",
    offPlan: "Off Plan",
    completed: "Completed",
    unit: "Unit",
    codeCopied: "Code copied to clipboard",
    linkShared: "Link shared",
    redeemSuccess: "Points redeemed successfully!",
    contractDetails: "Contract Details",
    contractTerms: "Contract Terms",
    installmentSchedule: "Installment Schedule",
    paymentProgress: "Payment Progress",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    area: "Area",
    floor: "Floor",
    building: "Building",
    completionDate: "Completion Date",
    unitDetails: "Details",
    floorPlan: "Floor Plan",
    features: "Features",
    paymentSummary: "Payment Summary",
    totalPrice: "Total Price",
    paidAmount: "Paid",
    remaining: "Remaining",
    totalArea: "Total Area",
    unitType: "Unit Type",
    settings: "Settings",
    language: "Language",
    appearance: "Appearance",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    english: "English",
    arabic: "العربية",
    pushNotifications: "Push Notifications",
    emailNotifications: "Email Notifications",
    about: "About",
    privacyPolicy: "Privacy Policy",
    appVersion: "App Version",
    supportTitle: "Support",
    callUs: "Call Us",
    whatsapp: "WhatsApp",
    available24: "Available 24/7",
    quickResponse: "Quick Response",
    faqTitle: "Frequently Asked Questions",
    contactForm: "Contact Form",
    yourName: "Your Name",
    namePlaceholder: "Enter your name",
    messageLabel: "Message",
    messagePlaceholder: "How can we help?",
    sendMessage: "Send Message",
    messageSent: "Message sent successfully",
    emailSupport: "Email Support",
    faqQ1: "How do I earn loyalty points?",
    faqA1:
      "You earn points automatically with every installment payment. Early payments earn 2x points. You can also earn through referrals.",
    faqQ2: "How can I redeem my points?",
    faqA2:
      "Go to the Redeem section from your dashboard. Choose from installment discounts, unit upgrades, or service vouchers.",
    faqQ3: "When do my points expire?",
    faqA3:
      "Points are valid for 24 months from the date they were earned. Check your wallet for expiry details.",
    faqQ4: "How does the referral program work?",
    faqA4:
      "Share your unique referral code. When someone makes a purchase using your code, both of you earn bonus points.",
    faqQ5: "How do I update my personal information?",
    faqA5:
      "Go to Profile > Edit Profile. You can update your name, email, and phone number.",
    download: "Download",
    pointsHistory: "Points History",
  },
  ar: {
    welcomeBack: "مرحباً بعودتك،",
    welcomeShort: "\u0645\u0631\u062d\u0628\u0627\u064b",
    skip: "تخطي",
    next: "التالي",
    getStarted: "ابدأ الآن",
    viewAll: "عرض الكل",
    copy: "نسخ",
    share: "مشاركة",
    redeem: "استبدال",
    logout: "تسجيل الخروج",
    points: "نقاط",
    pts: "نقطة",
    search: "بحث",
    searchPlaceholder: "ابحث عن وحدات، عقود، مستندات...",
    searchHint: "ابحث عن وحدات أو عقود أو مستندات",
    noResults: "لا توجد نتائج",
    home: "الرئيسية",
    units: "الوحدات",
    wallet: "المحفظة",
    offers: "العروض",
    profile: "الملف الشخصي",
    onboarding1Title: "إدارة عقاراتك",
    onboarding1Subtitle: "اعرض جميع وحداتك وعقودك وجداول الدفع في مكان واحد.",
    onboarding2Title: "اكسب نقاط الولاء",
    onboarding2Subtitle:
      "احصل على مكافآت مع كل دفعة وأحِل أصدقاءك لكسب المزيد.",
    onboarding3Title: "استبدل المكافآت",
    onboarding3Subtitle: "استخدم نقاطك للحصول على خصومات وترقيات وخدمات حصرية.",
    welcomeBackTitle: "مرحباً بعودتك",
    signInSubtitle: "سجّل الدخول إلى حساب معمار دجلة",
    emailOrPhone: "البريد الإلكتروني أو الهاتف",
    emailPlaceholder: "أدخل بريدك الإلكتروني أو هاتفك",
    password: "كلمة المرور",
    passwordPlaceholder: "أدخل كلمة المرور",
    forgotPassword: "نسيت كلمة المرور؟",
    signIn: "تسجيل الدخول",
    signInWithOtp: "تسجيل الدخول برمز OTP بدلاً من ذلك",
    loyaltyPoints: "نقاط الولاء",
    pending: "معلّقة",
    contracts: "العقود",
    quickActions: "إجراءات سريعة",
    installments: "الأقساط",
    referrals: "الإحالات",
    documents: "المستندات",
    support: "الدعم",
    nextPaymentDue: "الدفعة القادمة المستحقة",
    due: "مستحقة",
    activeOffers: "العروض النشطة",
    earlyPaymentBonus: "مكافأة الدفع المبكر",
    referral2xPoints: "نقاط الإحالة المضاعفة",
    endsFeb28: "ينتهي 28 فبراير",
    myUnits: "وحداتي",
    active: "نشط",
    handover: "تسليم",
    underConstruction: "قيد الإنشاء",
    villa: "فيلا",
    apartment: "شقة",
    townhouse: "تاون هاوس",
    myWallet: "محفظتي",
    availablePoints: "النقاط المتاحة",
    pendingStat: "معلّقة",
    redeemed: "مستبدلة",
    expired: "منتهية",
    totalEarned: "إجمالي المكتسبة",
    viewTransactionHistory: "عرض سجل المعاملات",
    offersAndCampaigns: "العروض والحملات",
    payment: "دفع",
    referral: "إحالة",
    campaign: "حملة",
    earlyPaymentDesc: "ادفع أقساطك مبكراً واكسب نقاط ولاء مضاعفة مع كل دفعة.",
    referralDoubleDesc:
      "أحِل صديقاً وكلاكما يكسب نقاط مضاعفة عند أول عملية شراء.",
    ramadanSpecial: "عرض رمضان الخاص",
    ramadanDesc: "خصومات رمضان الحصرية على وحدات مختارة. عرض لفترة محدودة.",
    referralDoublePoints: "نقاط الإحالة المضاعفة",
    endsMar31: "ينتهي 31 مارس",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    myContracts: "عقودي",
    editProfile: "تعديل الملف الشخصي",
    fullName: "الاسم الكامل",
    changePhoto: "انقر لتغيير الصورة",
    customerCode: "رمز العميل",
    saveChanges: "حفظ التغييرات",
    profileUpdated: "تم تحديث الملف الشخصي بنجاح",
    paid: "مدفوع",
    overdue: "متأخر",
    upcoming: "قادم",
    installmentDetails: "تفاصيل القسط",
    installmentAmount: "المبلغ",
    dueDate: "تاريخ الاستحقاق",
    paymentMethodLabel: "طريقة الدفع",
    paidOn: "تاريخ الدفع",
    overdueWarning: "دفعة متأخرة",
    overdueWarningDesc: "هذا القسط متأخر. قد يتم تطبيق غرامة بنسبة ١٪ شهرياً.",
    payNow: "ادفع الآن",
    confirmPayment: "تأكيد الدفع",
    cancel: "إلغاء",
    confirm: "تأكيد",
    paymentSuccess: "تمت معالجة الدفعة بنجاح",
    yourReferralCode: "رمز الإحالة الخاص بك",
    registered: "مسجلون",
    converted: "محوّلون",
    pointsFromReferrals: "نقاط من الإحالات",
    notifications: "الإشعارات",
    pointsEarned: "نقاط مكتسبة",
    installmentReminder: "تذكير بالقسط",
    newCampaign: "حملة جديدة",
    tierUpgrade: "ترقية المستوى",
    referralBonus: "مكافأة الإحالة",
    allNotifications: "الكل",
    unreadNotifications: "غير مقروءة",
    notificationDeleted: "تم حذف الإشعار",
    noNotifications: "لا توجد إشعارات",
    markAllRead: "تحديد الكل كمقروء",
    contract: "عقد",
    receipt: "إيصال",
    statement: "كشف حساب",
    unitDocument: "مستند الوحدة",
    project: "مشروع",
    redeemPoints: "استبدال النقاط",
    availableBalance: "الرصيد المتاح",
    installmentDiscount: "خصم القسط",
    installmentDiscountDesc: "احصل على خصم على دفعة القسط التالية.",
    newUnitDiscount: "خصم وحدة جديدة",
    newUnitDiscountDesc: "خصم على شراء وحدة جديدة في أي مشروع.",
    finishingUpgrade: "ترقية التشطيب",
    finishingUpgradeDesc: "رقِّ تشطيب وحدتك إلى الجودة الممتازة.",
    serviceVoucher: "قسيمة خدمة",
    serviceVoucherDesc: "استبدل مقابل خدمات الصيانة أو المرافق.",
    salesAgreement: "اتفاقية بيع",
    offPlan: "على الخارطة",
    completed: "مكتمل",
    unit: "وحدة",
    codeCopied: "تم نسخ الرمز",
    linkShared: "تم مشاركة الرابط",
    redeemSuccess: "تم استبدال النقاط بنجاح!",
    contractDetails: "تفاصيل العقد",
    contractTerms: "شروط العقد",
    installmentSchedule: "جدول الأقساط",
    paymentProgress: "تقدم الدفع",
    bedrooms: "غرف النوم",
    bathrooms: "الحمامات",
    area: "المساحة",
    floor: "الطابق",
    building: "المبنى",
    completionDate: "تاريخ الإنجاز",
    unitDetails: "التفاصيل",
    floorPlan: "المخطط",
    features: "المميزات",
    paymentSummary: "ملخص الدفع",
    totalPrice: "السعر الإجمالي",
    paidAmount: "المدفوع",
    remaining: "المتبقي",
    totalArea: "المساحة الكلية",
    unitType: "نوع الوحدة",
    settings: "الإعدادات",
    language: "اللغة",
    appearance: "المظهر",
    darkMode: "الوضع الداكن",
    lightMode: "الوضع الفاتح",
    english: "English",
    arabic: "العربية",
    pushNotifications: "إشعارات الدفع",
    emailNotifications: "إشعارات البريد",
    about: "حول",
    privacyPolicy: "سياسة الخصوصية",
    appVersion: "إصدار التطبيق",
    supportTitle: "الدعم",
    callUs: "اتصل بنا",
    whatsapp: "واتساب",
    available24: "متاح 24/7",
    quickResponse: "استجابة سريعة",
    faqTitle: "الأسئلة الشائعة",
    contactForm: "نموذج الاتصال",
    yourName: "اسمك",
    namePlaceholder: "أدخل اسمك",
    messageLabel: "الرسالة",
    messagePlaceholder: "كيف يمكننا مساعدتك؟",
    sendMessage: "إرسال الرسالة",
    messageSent: "تم إرسال الرسالة بنجاح",
    emailSupport: "دعم البريد الإلكتروني",
    faqQ1: "كيف أكسب نقاط الولاء؟",
    faqA1:
      "تكسب النقاط تلقائياً مع كل دفعة قسط. الدفعات المبكرة تكسب نقاط مضاعفة. يمكنك أيضاً الكسب من خلال الإحالات.",
    faqQ2: "كيف أستبدل نقاطي؟",
    faqA2:
      "اذهب إلى قسم الاستبدال من لوحة التحكم. اختر من خصومات الأقساط أو ترقيات الوحدات أو قسائم الخدمة.",
    faqQ3: "متى تنتهي صلاحية نقاطي؟",
    faqA3:
      "النقاط صالحة لمدة 24 شهراً من تاريخ اكتسابها. تحقق من محفظتك لمعرفة تفاصيل الانتهاء.",
    faqQ4: "كيف يعمل برنامج الإحالة؟",
    faqA4:
      "شارك رمز الإحالة الفريد الخاص بك. عندما يقوم شخص بالشراء باستخدام رمزك، كلاكما يكسب نقاط إضافية.",
    faqQ5: "كيف أحدّث معلوماتي الشخصية؟",
    faqA5:
      "اذهب إلى الملف الشخصي > تعديل الملف الشخصي. يمكنك تحديث اسمك وبريدك الإلكتروني ورقم هاتفك.",
    download: "تحميل",
    pointsHistory: "سجل النقاط",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>("en");

  React.useEffect(() => {
    if (Platform.OS !== "web") {
      I18nManager.allowRTL(true);
      I18nManager.swapLeftAndRightInRTL(true);
    }

    let mounted = true;

    AsyncStorage.getItem("memaar-lang").then((saved) => {
      if (!mounted) return;
      if (saved === "ar" || saved === "en") {
        setLangState(saved);

        const nextIsRTL = saved === "ar";
        const directionChanged = I18nManager.isRTL !== nextIsRTL;

        if (Platform.OS !== "web" && directionChanged) {
          I18nManager.allowRTL(true);
          I18nManager.swapLeftAndRightInRTL(true);
          I18nManager.forceRTL(nextIsRTL);
          DevSettings.reload();
        }
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  const setLang = useCallback(
    (l: Language) => {
      if (l === lang) return;

      setLangState(l);
      AsyncStorage.setItem("memaar-lang", l);

      const nextIsRTL = l === "ar";
      const directionChanged = I18nManager.isRTL !== nextIsRTL;

      if (Platform.OS !== "web" && directionChanged) {
        I18nManager.allowRTL(true);
        I18nManager.swapLeftAndRightInRTL(true);
        I18nManager.forceRTL(nextIsRTL);

        // Full RTL layout updates require a reload on native platforms.
        DevSettings.reload();
      }
    },
    [lang],
  );

  const t = useCallback(
    (key: string) => translations[lang][key] || key,
    [lang],
  );
  const isRTL = lang === "ar";

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};


