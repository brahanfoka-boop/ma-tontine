import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TontineService } from '../../Services/tontine.service';
import { BarreProgression } from '../../composants/barre-progression/barre-progression';

@Component({
  selector: 'app-tableau-de-bord',
  imports: [DecimalPipe, RouterLink, BarreProgression],
  templateUrl: './tableau-de-bord.html',
  styleUrl: './tableau-de-bord.css',
})
export class TableauDeBord {
  protected readonly tontine = inject(TontineService);

  readonly confirmationVisible = signal<boolean>(false);

  demanderReinitialisation(): void {
    this.confirmationVisible.set(true);
  }

  annulerReinitialisation(): void {
    this.confirmationVisible.set(false);
  }

  confirmerReinitialisation(): void {
    this.tontine.reinitialiser();
    this.confirmationVisible.set(false);
  }
}