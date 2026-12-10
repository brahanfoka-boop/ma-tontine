import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-menu-navigation',
  styleUrl: './menu-navigation.css',
  templateUrl: './menu-navigation.html',
})
export class MenuNavigation {}
