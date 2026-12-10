import { Component, input } from '@angular/core';
import { NgClass } from '@angular/common';
import { StatutMembre } from '../../modeles/statut-membre.model';

@Component({
  selector: 'app-badge-statut',
  imports: [NgClass],
  templateUrl: './badge-statut.html',
  styleUrl: './badge-statut.css',
})
export class BadgeStatut {
  readonly statut = input.required<StatutMembre>();
}