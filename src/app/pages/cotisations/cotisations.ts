import { Component, OnInit, computed, inject, input } from '@angular/core';
import { DatePipe, DecimalPipe, NgClass } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { TontineService } from '../../Services/tontine.service';
import { Cotisation } from '../../modeles/cotisation.model';
import { MODES_PAIEMENT, ModePaiement } from '../../modeles/mode-paiement.model';

interface ModeleFormulaireCotisation {
  membreId: number | null;
  montant: number | null;
  date: string;
  mode: ModePaiement;
}

interface LigneHistorique {
  cotisation: Cotisation;
  nomMembre: string;
}

@Component({
  selector: 'app-cotisations',
  imports: [FormsModule, NgClass, DatePipe, DecimalPipe],
  templateUrl: './cotisations.html',
  styleUrl: './cotisations.css',
})
export class Cotisations implements OnInit {
  protected readonly tontine = inject(TontineService);
  private readonly router = inject(Router);

  readonly membre = input<string>(); // paramètre de requête ?membre=3 (depuis la fiche)

  readonly modesPaiement: readonly ModePaiement[] = MODES_PAIEMENT;

  readonly historique = computed<LigneHistorique[]>(() =>
    this.tontine.cotisationsTriees().map((c): LigneHistorique => ({
      cotisation: c,
      nomMembre: this.tontine.trouverMembre(c.membreId)?.nomComplet ?? 'Membre supprimé',
    }))
  );

  modele: ModeleFormulaireCotisation = {
    membreId: null,
    montant: null,
    date: new Date().toISOString().slice(0, 10), // aujourd'hui, format AAAA-MM-JJ
    mode: 'Espèces',
  };

  ngOnInit(): void {
    const idDepuisAdresse = this.membre();
    if (idDepuisAdresse !== undefined) {
      this.choisirMembre(Number(idDepuisAdresse));
    }
  }

  choisirMembre(membreId: number | null): void {
    this.modele.membreId = membreId;
    const membre = membreId === null ? undefined : this.tontine.trouverMembre(membreId);
    this.modele.montant = membre ? membre.montantCotisation : null; // préremplissage
  }

  enregistrer(formulaire: NgForm): void {
    const { membreId, montant } = this.modele;
    if (formulaire.invalid || membreId === null || montant === null) return;

    this.tontine.enregistrerCotisation({
      membreId,
      montant,
      date: this.modele.date,
      mode: this.modele.mode,
    });

    this.router.navigate(['/membres', membreId]);
  }
}