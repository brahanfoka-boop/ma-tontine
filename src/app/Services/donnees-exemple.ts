import { Membre } from '../modeles/membre.model';
import { Cotisation } from '../modeles/cotisation.model';
import { DonneesTontine } from '../modeles/donnees-tontine.model';

const MEMBRES_EXEMPLE: readonly Membre[] = [
  { id: 1, nomComplet: 'Marie Nkoulou', telephone: '677123456', montantCotisation: 20000, ordrePassage: 1, dateEntree: '2026-01-05', actif: true },
  { id: 2, nomComplet: 'Paul Essomba', telephone: '699234567', montantCotisation: 20000, ordrePassage: 2, dateEntree: '2026-01-05', actif: true },
  { id: 3, nomComplet: 'Aïcha Bello', telephone: '655345678', montantCotisation: 20000, ordrePassage: 3, dateEntree: '2026-01-12', actif: true },
  { id: 4, nomComplet: 'Jean Mbarga', telephone: '670456789', montantCotisation: 20000, ordrePassage: 4, dateEntree: '2026-02-01', actif: true },
  { id: 5, nomComplet: 'Clarisse Fotso', telephone: '691567890', montantCotisation: 20000, ordrePassage: 5, dateEntree: '2026-02-01', actif: true },
];

const COTISATIONS_EXEMPLE: readonly Cotisation[] = [
  { id: 1, membreId: 1, numeroTour: 1, montant: 20000, date: '2026-12-02', mode: 'Espèces' },
  { id: 2, membreId: 2, numeroTour: 1, montant: 20000, date: '2026-12-03', mode: 'Orange Money' },
  { id: 3, membreId: 4, numeroTour: 1, montant: 20000, date: '2026-12-05', mode: 'MTN Mobile Money' },
];

export function creerDonneesExemple(): DonneesTontine {
  return {
    membres: MEMBRES_EXEMPLE.map((m) => ({ ...m })),
    cotisations: COTISATIONS_EXEMPLE.map((c) => ({ ...c })),
    numeroTourCourant: 1,
  };
}