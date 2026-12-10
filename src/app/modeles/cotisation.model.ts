import { ModePaiement } from './mode-paiement.model';

export interface Cotisation {
  readonly id: number;
  membreId: number;
  numeroTour: number;
  montant: number;
  date: string; // format 'AAAA-MM-JJ'
  mode: ModePaiement;
}