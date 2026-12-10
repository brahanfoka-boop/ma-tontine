import { Component, computed, inject } from '@angular/core';
import { DecimalPipe, NgClass } from '@angular/common';
import { TontineService } from '../../Services/tontine.service';

type EtatTour = 'passe' | 'en-cours' | 'a-venir';

interface LigneTour {
  numero: number;
  beneficiaire: string;
  cagnotte: number;
  etat: EtatTour;
}

@Component({
  selector: 'app-tours',
  imports: [DecimalPipe, NgClass],
  templateUrl: './tours.html',
  styleUrl: './tours.css',
})
export class Tours {
  protected readonly tontine = inject(TontineService);

  readonly lignes = computed<LigneTour[]>(() => {
    const courant: number = this.tontine.numeroTourCourant();
    return this.tontine.tours().map((tour): LigneTour => ({
      numero: tour.numero,
      beneficiaire: this.tontine.trouverMembre(tour.beneficiaireId)?.nomComplet ?? 'Inconnu',
      cagnotte: this.tontine.montantAttendu(),
      etat: tour.cloture ? 'passe' : tour.numero === courant ? 'en-cours' : 'a-venir',
    }));
  });

  cloturer(): void {
    this.tontine.cloturerTour();
  }
}