import { Component, OnInit, computed, inject, input } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TontineService } from '../../Services/tontine.service';
import { Membre } from '../../modeles/membre.model';
import { OrdreUniqueDirective } from '../../directives/ordre-unique.directive';

interface ModeleFormulaireMembre {
  nomComplet: string;
  telephone: string;
  montantCotisation: number | null;
  ordrePassage: number | null;
  dateEntree: string;
}

@Component({
  selector: 'app-formulaire-membre',
  imports: [FormsModule, NgClass, RouterLink, OrdreUniqueDirective],
  templateUrl: './formulaire-membre.html',
  styleUrl: './formulaire-membre.css',
})
export class FormulaireMembre implements OnInit {
  private readonly tontine = inject(TontineService);
  private readonly router = inject(Router);

  readonly id = input<string>(); // présent sur /membres/:id/modifier, absent sur /membres/nouveau

  readonly estModification = computed<boolean>(() => this.id() !== undefined);

  readonly membreEnModification = computed<Membre | undefined>(() => {
    const id = this.id();
    return id === undefined ? undefined : this.tontine.trouverMembre(Number(id));
  });

  readonly idAIgnorer = computed<number | undefined>(() => this.membreEnModification()?.id);

  modele: ModeleFormulaireMembre = {
    nomComplet: '',
    telephone: '',
    montantCotisation: null,
    ordrePassage: null,
    dateEntree: '',
  };

  ngOnInit(): void {
    const membre = this.membreEnModification();
    if (membre) {
      // Mode modification : on préremplit les champs
      this.modele = {
        nomComplet: membre.nomComplet,
        telephone: membre.telephone,
        montantCotisation: membre.montantCotisation,
        ordrePassage: membre.ordrePassage,
        dateEntree: membre.dateEntree,
      };
    }
  }

  enregistrer(formulaire: NgForm): void {
    const { montantCotisation, ordrePassage } = this.modele;
    if (formulaire.invalid || montantCotisation === null || ordrePassage === null) return;

    const donnees = {
      nomComplet: this.modele.nomComplet.trim(),
      telephone: this.modele.telephone,
      montantCotisation,
      ordrePassage,
      dateEntree: this.modele.dateEntree,
    };

    const existant = this.membreEnModification();
    let idDestination: number;

    if (existant) {
      this.tontine.modifierMembre({ ...existant, ...donnees });
      idDestination = existant.id;
    } else {
      idDestination = this.tontine.ajouterMembre({ ...donnees, actif: true }).id;
    }

    this.router.navigate(['/membres', idDestination]);
  }
}