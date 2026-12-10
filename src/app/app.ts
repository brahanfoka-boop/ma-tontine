import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { inject } from '@angular/core';
import { TontineService } from './Services/tontine.service';
import { MenuNavigation } from './composants/menu-navigation/menu-navigation';

@Component({
 imports: [RouterOutlet, MenuNavigation], 
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl:  './app.html',
})
export class App {
  private readonly tontine = inject(TontineService);
}
