import { Component, computed, inject, input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TontineService } from '../../Services/tontine.service';
import { Membre } from '../../modeles/membre.model';
import { Cotisation } from '../../modeles/cotisation.model';
import { StatutMembre } from '../../modeles/statut-membre.model';
import { BadgeStatut } from '../../composants/badge-statut/badge-statut';

@Component({
  selector: 'app-fiche-membre',
  imports: [RouterLink, DatePipe, DecimalPipe, BadgeStatut],
  templateUrl: './fiche-membre.html',
  styleUrl: './fiche-membre.css',
})
export class FicheMembre {
  private readonly tontine = inject(TontineService);

  readonly id = input.required<string>(); // reçu depuis l'adresse /membres/:id

  private readonly idNumerique = computed<number>(() => Number(this.id()));

  readonly membre = computed<Membre | undefined>(() =>
    this.tontine.trouverMembre(this.idNumerique())
  );

  readonly statut = computed<StatutMembre | undefined>(() => {
    const membre = this.membre();
    return membre ? this.tontine.statutDe(membre) : undefined;
  });

  readonly historique = computed<Cotisation[]>(() =>
    this.tontine.cotisationsDe(this.idNumerique())
  );

  readonly totalVerse = computed<number>(() =>
    this.tontine.totalVerseDe(this.idNumerique())
  );

  basculerActif(): void {
    const membre = this.membre();
    if (membre) {
      this.tontine.basculerActif(membre.id);
    }
  }
}