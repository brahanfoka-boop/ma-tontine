import { Membre } from './membre.model';
import { Cotisation } from './cotisation.model';

export interface DonneesTontine {
  membres: Membre[];
  cotisations: Cotisation[];
  numeroTourCourant: number;
}