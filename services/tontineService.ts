import { Tontine, Member, Tour } from '../types';
import { mockTontines } from '../mocks/tontines';
import { getMembersByTontineId } from '../mocks/members';
import { getToursByTontineId } from '../mocks/tours';
import { simulateNetworkRequest } from './delay';

export interface CreateTontineData {
  name: string;
  description: string;
  amount: number;
  currency: 'FCFA' | 'CDF';
  frequency: 'weekly' | 'biweekly' | 'monthly';
  theme: string;
  maxMembers: number;
}

export interface JoinTontineData {
  code: string;
}

export const tontineService = {
  async getTontines(): Promise<Tontine[]> {
    return simulateNetworkRequest(mockTontines, 400);
  },

  async getTontineById(id: string): Promise<Tontine | undefined> {
    const tontine = mockTontines.find(t => t.id === id);
    return simulateNetworkRequest(tontine, 300);
  },

  async getTontineByCode(code: string): Promise<Tontine | undefined> {
    const tontine = mockTontines.find(t => t.code === code);
    return simulateNetworkRequest(tontine, 300);
  },

  async createTontine(data: CreateTontineData): Promise<Tontine> {
    const newTontine: Tontine = {
      id: `t${mockTontines.length + 1}`,
      name: data.name,
      description: data.description,
      amount: data.amount,
      currency: data.currency,
      frequency: data.frequency,
      theme: data.theme as any,
      status: 'active',
      memberCount: 1,
      maxMembers: data.maxMembers,
      currentTour: 0,
      totalTours: data.maxMembers,
      adminId: '1',
      createdAt: new Date().toISOString(),
      nextPayoutDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      code: `${data.name.substring(0, 3).toUpperCase()}${new Date().getFullYear()}`,
    };
    mockTontines.push(newTontine);
    return simulateNetworkRequest(newTontine, 600);
  },

  async joinTontine(data: JoinTontineData): Promise<Tontine> {
    const tontine = await this.getTontineByCode(data.code);
    if (tontine) {
      tontine.memberCount += 1;
    }
    return simulateNetworkRequest(tontine!, 500);
  },

  async getMembers(tontineId: string): Promise<Member[]> {
    const members = getMembersByTontineId(tontineId);
    return simulateNetworkRequest(members, 300);
  },

  async getTours(tontineId: string): Promise<Tour[]> {
    const tours = getToursByTontineId(tontineId);
    return simulateNetworkRequest(tours, 300);
  },

  async approveMember(tontineId: string, userId: string): Promise<void> {
    return simulateNetworkRequest(undefined, 400);
  },

  async rejectMember(tontineId: string, userId: string): Promise<void> {
    return simulateNetworkRequest(undefined, 400);
  },

  async blockMember(tontineId: string, userId: string): Promise<void> {
    return simulateNetworkRequest(undefined, 400);
  },

  async removeMember(tontineId: string, userId: string): Promise<void> {
    return simulateNetworkRequest(undefined, 400);
  },
};
