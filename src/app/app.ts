import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { inject } from '@angular/core';
import { TontineService } from './Services/tontine.service';

@Component({
 imports: [RouterOutlet, ], 
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl:  './app.html',
})
export class App {
  private readonly tontine = inject(TontineService);

constructor() {
  console.log('En retard :', this.tontine.membresEnRetard().map((m) => m.nomComplet));
  console.log('Collecté :', this.tontine.montantCollecte(), '/', this.tontine.montantAttendu());
}
}
