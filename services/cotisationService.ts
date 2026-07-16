import { Cotisation } from '../types';
import { mockCotisations, getCotisationsByUserId, getCotisationsByTontineId } from '../mocks/cotisations';
import { simulateNetworkRequest } from './delay';

export interface PaymentData {
  tontineId: string;
  tourId: string;
  amount: number;
  currency: 'FCFA' | 'CDF';
  method: 'mobile_money' | 'cash' | 'bank';
}

export const cotisationService = {
  async getCotisations(userId: string): Promise<Cotisation[]> {
    const cotisations = getCotisationsByUserId(userId);
    return simulateNetworkRequest(cotisations, 300);
  },

  async getCotisationsByTontine(tontineId: string): Promise<Cotisation[]> {
    const cotisations = getCotisationsByTontineId(tontineId);
    return simulateNetworkRequest(cotisations, 300);
  },

  async payCotisation(data: PaymentData): Promise<Cotisation> {
    const newCotisation: Cotisation = {
      id: `c${mockCotisations.length + 1}`,
      tontineId: data.tontineId,
      userId: '1',
      userName: 'Jean-Pierre Mbemba',
      tourId: data.tourId,
      amount: data.amount,
      currency: data.currency,
      status: 'a_jour',
      paidAt: new Date().toISOString(),
      dueDate: new Date().toISOString(),
      method: data.method,
    };
    mockCotisations.push(newCotisation);
    return simulateNetworkRequest(newCotisation, 800);
  },

  async getCotisationById(id: string): Promise<Cotisation | undefined> {
    const cotisation = mockCotisations.find(c => c.id === id);
    return simulateNetworkRequest(cotisation, 200);
  },
};
