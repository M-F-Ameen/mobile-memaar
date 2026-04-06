export interface User {
  name: string;
  nameAr: string;
  email: string;
  phone: string;
  customerCode: string;
  avatarUrl: string | null;
  points: number;
  pendingPoints: number;
  redeemedPoints: number;
  expiredPoints: number;
  totalEarned: number;
  tier: string;
}

export interface Unit {
  id: string;
  code: string;
  project: string;
  projectAr: string;
  type: string;
  area: number;
  status: string;
  bedrooms: number;
  bathrooms: number;
  floor: string;
  building: string;
  price: number;
  completionDate: string;
  features: string[];
  featuresAr: string[];
}

export interface Installment {
  id: string;
  amount: number;
  due: string;
  status: string;
  contract: string;
  unit: string;
  number: number;
  total: number;
  paymentMethod?: string;
  paidDate?: string;
}

export interface Contract {
  id: string;
  number: string;
  type: string;
  status: string;
  value: number;
  unit: string;
}

export interface Notification {
  id: number;
  title: string;
  body: string;
  bodyAr: string;
  read: boolean;
  icon: string;
  time: string;
  timeAr: string;
}

export interface Document {
  id: number;
  title: string;
  titleAr: string;
  category: string;
  type: string;
}
