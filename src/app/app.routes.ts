import { Routes } from '@angular/router';
import { TableauDeBord } from './pages/tableau-de-bord/tableau-de-bord';
import { ListeMembres } from './pages/liste-membres/liste-membres';
import { FicheMembre } from './pages/fiche-membre/fiche-membre';
import { FormulaireMembre } from './pages/formulaire-membre/formulaire-membre';
import { Cotisations } from './pages/cotisations/cotisations';
import { PageIntrouvable } from './pages/page-introuvable/page-introuvable';

export const routes: Routes = [
  { path: '', redirectTo: 'tableau-de-bord', pathMatch: 'full' },
  { path: 'tableau-de-bord', component: TableauDeBord, title: 'Tableau de bord · Ma Tontine' },
  { path: 'membres', component: ListeMembres, title: 'Membres · Ma Tontine' },
  { path: 'membres/nouveau', component: FormulaireMembre, title: 'Nouveau membre · Ma Tontine' },
  { path: 'membres/:id', component: FicheMembre, title: 'Fiche membre · Ma Tontine' },
  { path: 'membres/:id/modifier', component: FormulaireMembre, title: 'Modifier un membre · Ma Tontine' },
  { path: 'cotisations', component: Cotisations, title: 'Cotisations · Ma Tontine' },
  {
    path: 'tours',
    loadComponent: () => import('./pages/tours/tours').then((m) => m.Tours),
    title: 'Tours · Ma Tontine',
  },
  { path: '**', component: PageIntrouvable, title: 'Page introuvable · Ma Tontine' },
];