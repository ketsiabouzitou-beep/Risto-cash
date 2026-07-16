import { Cotisation, PaymentStatus } from '../types';

export const mockCotisations: Cotisation[] = [
  {
    id: 'c1',
    tontineId: 't1',
    userId: '1',
    userName: 'Jean-Pierre Mbemba',
    tourId: 'tour1',
    amount: 50000,
    currency: 'FCFA',
    status: 'a_jour',
    paidAt: '2024-02-08T10:30:00Z',
    dueDate: '2024-02-10T00:00:00Z',
    method: 'mobile_money',
  },
  {
    id: 'c2',
    tontineId: 't1',
    userId: '2',
    userName: 'Marie-Claire Nzinga',
    tourId: 'tour1',
    amount: 50000,
    currency: 'FCFA',
    status: 'a_jour',
    paidAt: '2024-02-09T14:15:00Z',
    dueDate: '2024-02-10T00:00:00Z',
    method: 'mobile_money',
  },
  {
    id: 'c3',
    tontineId: 't1',
    userId: '3',
    userName: 'François Massamba',
    tourId: 'tour1',
    amount: 50000,
    currency: 'FCFA',
    status: 'a_jour',
    paidAt: '2024-02-10T09:00:00Z',
    dueDate: '2024-02-10T00:00:00Z',
    method: 'cash',
  },
  {
    id: 'c4',
    tontineId: 't1',
    userId: '1',
    userName: 'Jean-Pierre Mbemba',
    tourId: 'tour2',
    amount: 50000,
    currency: 'FCFA',
    status: 'a_jour',
    paidAt: '2024-03-08T11:00:00Z',
    dueDate: '2024-03-10T00:00:00Z',
    method: 'mobile_money',
  },
  {
    id: 'c5',
    tontineId: 't1',
    userId: '3',
    userName: 'François Massamba',
    tourId: 'tour3',
    amount: 50000,
    currency: 'FCFA',
    status: 'en_retard',
    dueDate: '2024-04-10T00:00:00Z',
  },
  {
    id: 'c6',
    tontineId: 't1',
    userId: '5',
    userName: 'Pierre Moukoko',
    tourId: 'tour2',
    amount: 50000,
    currency: 'FCFA',
    status: 'penalise',
    dueDate: '2024-03-10T00:00:00Z',
  },
  {
    id: 'c7',
    tontineId: 't2',
    userId: '2',
    userName: 'Marie-Claire Nzinga',
    tourId: 'tour6',
    amount: 100000,
    currency: 'FCFA',
    status: 'a_jour',
    paidAt: '2024-02-28T16:00:00Z',
    dueDate: '2024-03-01T00:00:00Z',
    method: 'mobile_money',
  },
];

export const getCotisationsByUserId = (userId: string): Cotisation[] => {
  return mockCotisations.filter(c => c.userId === userId);
};

export const getCotisationsByTontineId = (tontineId: string): Cotisation[] => {
  return mockCotisations.filter(c => c.tontineId === tontineId);
};
