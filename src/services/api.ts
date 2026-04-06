/**
 * API Service Layer — Centralized module for all backend communication.
 * Screens MUST use this layer instead of importing mockData directly.
 * Replace mock implementations when connecting to a real API.
 */
import {
  userData,
  unitsData,
  installmentsData,
  contractsData,
  notificationsData,
  documentsData,
  contractTermsEN,
  contractTermsAR,
} from '@/data/mockData';
import type { User, Unit, Installment, Contract, Notification, Document } from '@/types';

const simulateDelay = (ms = 800): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  async getUser(): Promise<User> {
    await simulateDelay();
    return userData;
  },

  async getUnits(): Promise<Unit[]> {
    await simulateDelay();
    return unitsData;
  },

  async getUnitById(id: string): Promise<Unit | undefined> {
    await simulateDelay();
    return unitsData.find((u) => u.id === id);
  },

  async getInstallments(): Promise<Installment[]> {
    await simulateDelay();
    return installmentsData;
  },

  async getInstallmentById(id: string): Promise<Installment | undefined> {
    await simulateDelay();
    return installmentsData.find((i) => i.id === id);
  },

  async getContracts(): Promise<Contract[]> {
    await simulateDelay();
    return contractsData;
  },

  async getContractById(id: string): Promise<Contract | undefined> {
    await simulateDelay();
    return contractsData.find((c) => c.id === id);
  },

  async getNotifications(): Promise<Notification[]> {
    await simulateDelay();
    return notificationsData;
  },

  async getDocuments(): Promise<Document[]> {
    await simulateDelay();
    return documentsData;
  },

  getContractTerms(lang: 'en' | 'ar'): string[] {
    return lang === 'ar' ? contractTermsAR : contractTermsEN;
  },

  async getInstallmentsByContract(contractNumber: string): Promise<Installment[]> {
    await simulateDelay(300);
    return installmentsData.filter((i) => i.contract === contractNumber);
  },

  async search(query: string): Promise<{ units: Unit[]; contracts: Contract[]; docs: Document[] }> {
    await simulateDelay(300);
    const q = query.toLowerCase();
    return {
      units: unitsData.filter(u => u.code.toLowerCase().includes(q) || u.project.toLowerCase().includes(q)),
      contracts: contractsData.filter(c => c.number.toLowerCase().includes(q)),
      docs: documentsData.filter(d => d.title.toLowerCase().includes(q)),
    };
  },

  async login(_email: string, _password: string): Promise<{ success: boolean }> {
    await simulateDelay(500);
    return { success: true };
  },

  async payInstallment(_id: string): Promise<{ success: boolean }> {
    await simulateDelay(500);
    return { success: true };
  },

  async updateProfile(_data: { name?: string; email?: string; phone?: string }): Promise<{ success: boolean }> {
    await simulateDelay(500);
    return { success: true };
  },

  async sendSupportMessage(_data: { name: string; email: string; message: string }): Promise<{ success: boolean }> {
    await simulateDelay(500);
    return { success: true };
  },
};
