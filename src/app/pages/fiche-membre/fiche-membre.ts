import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TontineService } from '../../Services/tontine.service';
import { Membre } from '../../modeles/membre.model';

@Component({
  selector: 'app-fiche-membre',
  imports: [RouterLink],
  templateUrl: './fiche-membre.html',
  styleUrl: './fiche-membre.css',
})
export class FicheMembre {
  private readonly tontine = inject(TontineService);

  readonly id = input.required<string>(); // reçu depuis l'adresse /membres/:id

  readonly membre = computed<Membre | undefined>(() =>
    this.tontine.trouverMembre(Number(this.id()))
  );
}