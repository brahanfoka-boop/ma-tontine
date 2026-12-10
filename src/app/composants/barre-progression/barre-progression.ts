import { Component, input } from '@angular/core';

@Component({
  selector: 'app-barre-progression',
  templateUrl: './barre-progression.html',
  styleUrl: './barre-progression.css',
})
export class BarreProgression {
  readonly pourcentage = input.required<number>();
}