export interface Membre {
  readonly id: number;
  nomComplet: string;
  telephone: string;
  montantCotisation: number;
  ordrePassage: number;
  dateEntree: string; // format 'AAAA-MM-JJ'
  actif: boolean;
}