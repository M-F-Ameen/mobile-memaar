type T = (key: string) => string;
export const getUnitStatusLabel = (s: string, t: T) => ({ active: t('active'), handover: t('handover'), underConstruction: t('underConstruction') }[s] || s);
export const getUnitTypeLabel = (s: string, t: T) => ({ villa: t('villa'), apartment: t('apartment'), townhouse: t('townhouse') }[s] || s);
export const getInstallmentStatusLabel = (s: string, t: T) => ({ paid: t('paid'), due: t('due'), overdue: t('overdue'), upcoming: t('upcoming') }[s] || s);
export const getContractTypeLabel = (s: string, t: T) => ({ salesAgreement: t('salesAgreement'), offPlan: t('offPlan') }[s] || s);
export const getContractStatusLabel = (s: string, t: T) => ({ active: t('active'), completed: t('completed') }[s] || s);
