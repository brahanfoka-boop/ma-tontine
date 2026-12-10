import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuNavigation } from './composants/menu-navigation/menu-navigation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuNavigation],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}