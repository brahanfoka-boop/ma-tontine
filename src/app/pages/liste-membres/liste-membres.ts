import { Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TontineService } from '../../Services/tontine.service';
import { Membre } from '../../modeles/membre.model';
import { StatutMembre } from '../../modeles/statut-membre.model';
import { BadgeStatut } from '../../composants/badge-statut/badge-statut';

interface LigneMembre {
  membre: Membre;
  statut: StatutMembre;
}

@Component({
  selector: 'app-liste-membres',
  imports: [RouterLink, DecimalPipe, BadgeStatut],
  templateUrl: './liste-membres.html',
  styleUrl: './liste-membres.css',
})
export class ListeMembres {
  private readonly tontine = inject(TontineService);

  readonly recherche = signal<string>('');

  readonly aucunMembre = computed<boolean>(() => this.tontine.membres().length === 0);

  readonly lignes = computed<LigneMembre[]>(() => {
    const terme: string = this.recherche().trim().toLowerCase();
    return [...this.tontine.membres()]
      .sort((a, b) => a.ordrePassage - b.ordrePassage)
      .filter((m) => m.nomComplet.toLowerCase().includes(terme))
      .map((m): LigneMembre => ({ membre: m, statut: this.tontine.statutDe(m) }));
  });
}