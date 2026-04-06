export const userData = {
  name: "Ahmed Al-Rashid",
  nameAr: "أحمد الراشد",
  email: "ahmed@email.com",
  phone: "+966 55 123 4567",
  customerCode: "CUST-00482",
  avatarUrl: null as string | null,
  points: 12450,
  pendingPoints: 850,
  redeemedPoints: 3200,
  expiredPoints: 120,
  totalEarned: 16620,
  tier: "GOLD",
};
export const unitsData = [
  { id: "1", code: "VL-042-B", project: "Al Nakheel Gardens", projectAr: "حدائق النخيل", type: "villa", area: 320, status: "active", bedrooms: 5, bathrooms: 6, floor: "G+1", building: "Block B", price: 1850000, completionDate: "2024-06-15", features: ["Private Pool", "Garden", "Maid's Room", "Driver's Room", "Smart Home"], featuresAr: ["مسبح خاص", "حديقة", "غرفة خادمة", "غرفة سائق", "منزل ذكي"] },
  { id: "2", code: "AP-118-A", project: "Degla Tower", projectAr: "برج دجلة", type: "apartment", area: 145, status: "active", bedrooms: 2, bathrooms: 3, floor: "11", building: "Tower A", price: 950000, completionDate: "2024-03-01", features: ["Balcony", "City View", "Built-in Wardrobes", "Parking"], featuresAr: ["شرفة", "إطلالة على المدينة", "خزائن مدمجة", "موقف سيارة"] },
  { id: "3", code: "TH-007-C", project: "Pearl Residences", projectAr: "مساكن اللؤلؤ", type: "townhouse", area: 250, status: "handover", bedrooms: 4, bathrooms: 5, floor: "G+2", building: "Cluster C", price: 1200000, completionDate: "2023-12-20", features: ["Rooftop Terrace", "Private Entrance", "Storage", "Maid's Room"], featuresAr: ["تراس على السطح", "مدخل خاص", "مخزن", "غرفة خادمة"] },
  { id: "4", code: "AP-205-D", project: "Degla Tower", projectAr: "برج دجلة", type: "apartment", area: 180, status: "underConstruction", bedrooms: 3, bathrooms: 4, floor: "20", building: "Tower D", price: 1100000, completionDate: "2025-09-30", features: ["Sea View", "Corner Unit", "Large Balcony", "Premium Finishing"], featuresAr: ["إطلالة بحرية", "وحدة ركنية", "شرفة كبيرة", "تشطيب فاخر"] },
];
export const installmentsData = [
  { id: "1", amount: 45000, due: "2025-02-15", status: "due", contract: "CNT-2024-0042", unit: "VL-042-B", number: 4, total: 10 },
  { id: "2", amount: 45000, due: "2025-01-15", status: "paid", contract: "CNT-2024-0042", unit: "VL-042-B", number: 3, total: 10, paymentMethod: "Bank Transfer", paidDate: "2025-01-14" },
  { id: "3", amount: 45000, due: "2024-12-15", status: "paid", contract: "CNT-2024-0042", unit: "VL-042-B", number: 2, total: 10, paymentMethod: "Credit Card", paidDate: "2024-12-13" },
  { id: "4", amount: 50000, due: "2025-03-15", status: "upcoming", contract: "CNT-2024-0118", unit: "AP-118-A", number: 3, total: 5 },
  { id: "5", amount: 30000, due: "2024-11-01", status: "overdue", contract: "CNT-2023-0007", unit: "TH-007-C", number: 5, total: 4 },
];
export const contractsData = [
  { id: "1", number: "CNT-2024-0042", type: "salesAgreement", status: "active", value: 1850000, unit: "VL-042-B" },
  { id: "2", number: "CNT-2024-0118", type: "salesAgreement", status: "active", value: 950000, unit: "AP-118-A" },
  { id: "3", number: "CNT-2023-0007", type: "offPlan", status: "completed", value: 1200000, unit: "TH-007-C" },
];
export const notificationsData = [
  { id: 1, title: "pointsEarned", body: "You earned 500 points for your Jan installment payment.", bodyAr: "لقد كسبت 500 نقطة مقابل دفعة قسط يناير.", read: false, icon: "Star", time: "2h ago", timeAr: "منذ ساعتين" },
  { id: 2, title: "installmentReminder", body: "Your next installment of EGP 45,000 is due on Feb 15.", bodyAr: "قسطك القادم بقيمة 45,000 ريال مستحق في 15 فبراير.", read: false, icon: "CreditCard", time: "5h ago", timeAr: "منذ 5 ساعات" },
  { id: 3, title: "newCampaign", body: "Early payment bonus: Pay early and earn 2x points.", bodyAr: "مكافأة الدفع المبكر: ادفع مبكراً واكسب نقاط مضاعفة.", read: false, icon: "Gift", time: "1d ago", timeAr: "منذ يوم" },
  { id: 4, title: "tierUpgrade", body: "Congratulations! You've been upgraded to Gold tier.", bodyAr: "تهانينا! تمت ترقيتك إلى المستوى الذهبي.", read: true, icon: "TrendingUp", time: "3d ago", timeAr: "منذ 3 أيام" },
  { id: 5, title: "referralBonus", body: "Your referral Mohammed completed a booking. You earned 1,500 pts.", bodyAr: "أكمل المُحال محمد حجزاً. لقد كسبت 1,500 نقطة.", read: true, icon: "Star", time: "5d ago", timeAr: "منذ 5 أيام" },
];
export const documentsData = [
  { id: 1, title: "Sales Contract - VL-042-B", titleAr: "عقد بيع - VL-042-B", category: "contract", type: "pdf" },
  { id: 2, title: "Payment Receipt - Jan 2025", titleAr: "إيصال دفع - يناير 2025", category: "receipt", type: "pdf" },
  { id: 3, title: "Account Statement Q4 2024", titleAr: "كشف حساب الربع الرابع 2024", category: "statement", type: "pdf" },
  { id: 4, title: "Unit Floor Plan", titleAr: "مخطط الوحدة", category: "unitDocument", type: "image" },
  { id: 5, title: "Handover Checklist", titleAr: "قائمة التسليم", category: "project", type: "doc" },
];
export const contractTermsEN = [
  "Buyer agrees to the total purchase price as stated in the agreement.",
  "Payment shall be made according to the installment schedule below.",
  "Late payments are subject to a penalty of 1% per month.",
  "Unit handover is contingent upon full payment completion.",
  "Buyer may not transfer ownership without developer approval.",
  "Maintenance fees apply after unit handover date.",
];
export const contractTermsAR = [
  "يوافق المشتري على إجمالي سعر الشراء المذكور في الاتفاقية.",
  "يتم الدفع وفقاً لجدول الأقساط أدناه.",
  "التأخر في الدفع يخضع لغرامة ١٪ شهرياً.",
  "تسليم الوحدة مرهون بإتمام كامل الدفعات.",
  "لا يجوز للمشتري نقل الملكية دون موافقة المطور.",
  "تُطبق رسوم الصيانة بعد تاريخ تسليم الوحدة.",
];
