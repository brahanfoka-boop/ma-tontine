import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StockageService {
  lire(cle: string): unknown {
    try {
      const texte: string | null = localStorage.getItem(cle);
      return texte === null ? null : JSON.parse(texte);
    } catch {
      return null; // JSON illisible ou localStorage indisponible
    }
  }

  ecrire(cle: string, valeur: unknown): void {
    try {
      localStorage.setItem(cle, JSON.stringify(valeur));
    } catch {
      // stockage plein ou bloqué : on ne fait pas planter l'application
    }
  }
}