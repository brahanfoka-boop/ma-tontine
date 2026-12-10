import { Membre } from '../modeles/membre.model';
import { Cotisation } from '../modeles/cotisation.model';
import { DonneesTontine } from '../modeles/donnees-tontine.model';
import { MODES_PAIEMENT } from '../modeles/mode-paiement.model';

function estObjet(valeur: unknown): valeur is Record<string, unknown> {
  return typeof valeur === 'object' && valeur !== null;
}

function estMembre(valeur: unknown): valeur is Membre {
  return (
    estObjet(valeur) &&
    typeof valeur['id'] === 'number' &&
    typeof valeur['nomComplet'] === 'string' &&
    typeof valeur['telephone'] === 'string' &&
    typeof valeur['montantCotisation'] === 'number' &&
    typeof valeur['ordrePassage'] === 'number' &&
    typeof valeur['dateEntree'] === 'string' &&
    typeof valeur['actif'] === 'boolean'
  );
}

function estCotisation(valeur: unknown): valeur is Cotisation {
  const modesAutorises: readonly unknown[] = MODES_PAIEMENT;
  return (
    estObjet(valeur) &&
    typeof valeur['id'] === 'number' &&
    typeof valeur['membreId'] === 'number' &&
    typeof valeur['numeroTour'] === 'number' &&
    typeof valeur['montant'] === 'number' &&
    typeof valeur['date'] === 'string' &&
    modesAutorises.includes(valeur['mode'])
  );
}

export function estDonneesTontine(valeur: unknown): valeur is DonneesTontine {
  return (
    estObjet(valeur) &&
    Array.isArray(valeur['membres']) &&
    valeur['membres'].every(estMembre) &&
    Array.isArray(valeur['cotisations']) &&
    valeur['cotisations'].every(estCotisation) &&
    typeof valeur['numeroTourCourant'] === 'number' &&
    valeur['numeroTourCourant'] >= 1
  );
}