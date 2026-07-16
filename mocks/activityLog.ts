import { ActivityLog } from '../types';

export const mockActivityLog: ActivityLog[] = [
  {
    id: 'al1',
    userId: '1',
    action: 'PAYMENT_RECEIVED',
    description: 'Cotisation reçue de Marie-Claire Nzinga - Tour 3',
    timestamp: '2024-07-15T10:30:00Z',
    metadata: { tontineId: 't1', amount: 50000, currency: 'FCFA' },
  },
  {
    id: 'al2',
    userId: '1',
    action: 'TOUR_SCHEDULED',
    description: 'Tour 4 programmé pour Antoinette Makosso',
    timestamp: '2024-07-14T14:00:00Z',
    metadata: { tontineId: 't1', tourNumber: 4 },
  },
  {
    id: 'al3',
    userId: '1',
    action: 'MEMBER_REQUEST',
    description: 'Demande d\'adhésion reçue de Céline Boungou',
    timestamp: '2024-07-13T09:15:00Z',
    metadata: { tontineId: 't1', userId: '6' },
  },
  {
    id: 'al4',
    userId: '1',
    action: 'PAYMENT_LATE',
    description: 'François Massamba en retard de paiement',
    timestamp: '2024-07-12T16:45:00Z',
    metadata: { tontineId: 't1', userId: '3' },
  },
  {
    id: 'al5',
    userId: '1',
    action: 'DISTRIBUTION_COMPLETED',
    description: 'Distribution du tour 2 complétée',
    timestamp: '2024-07-10T11:20:00Z',
    metadata: { tontineId: 't1', tourNumber: 2, amount: 50000 },
  },
  {
    id: 'al6',
    userId: '1',
    action: 'LOGIN',
    description: 'Connexion réussie',
    timestamp: '2024-07-15T08:00:00Z',
    metadata: { ip: '192.168.1.1', device: 'iPhone' },
  },
];
