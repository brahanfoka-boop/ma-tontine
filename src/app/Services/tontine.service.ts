import { Injectable, computed, signal } from '@angular/core';
import { Membre } from '../modeles/membre.model';
import { Cotisation } from '../modeles/cotisation.model';
import { Tour } from '../modeles/tour.model';
import { COTISATIONS_EXEMPLE, MEMBRES_EXEMPLE } from './donnees-exemple';

export type NouveauMembre = Omit<Membre, 'id'>;
export type NouvelleCotisation = Omit<Cotisation, 'id' | 'numeroTour'>;

@Injectable({ providedIn: 'root' })
export class TontineService {
  // ───────── 1. ÉTATS (privés, modifiables uniquement ici) ─────────
  private readonly _membres = signal<Membre[]>([...MEMBRES_EXEMPLE]);
  private readonly _cotisations = signal<Cotisation[]>([...COTISATIONS_EXEMPLE]);
  private readonly _numeroTourCourant = signal<number>(1);

  // Exposés à l'extérieur en lecture seule
  readonly membres = this._membres.asReadonly();
  readonly cotisations = this._cotisations.asReadonly();
  readonly numeroTourCourant = this._numeroTourCourant.asReadonly();

  // ───────── 2. VALEURS CALCULÉES ─────────
  readonly membresActifs = computed<Membre[]>(() =>
    this._membres().filter((m) => m.actif)
  );

  readonly tours = computed<Tour[]>(() =>
    [...this.membresActifs()]
      .sort((a, b) => a.ordrePassage - b.ordrePassage)
      .map((membre, index) => ({
        numero: index + 1,
        beneficiaireId: membre.id,
        cloture: index + 1 < this._numeroTourCourant(),
      }))
  );

  readonly cotisationsTourCourant = computed<Cotisation[]>(() =>
    this._cotisations().filter((c) => c.numeroTour === this._numeroTourCourant())
  );

  private readonly idsAyantPaye = computed<Set<number>>(
    () => new Set(this.cotisationsTourCourant().map((c) => c.membreId))
  );

  // RÈGLE UNIQUE : en retard = actif ET aucune cotisation pour le tour en cours
  readonly membresEnRetard = computed<Membre[]>(() =>
    this.membresActifs().filter((m) => !this.idsAyantPaye().has(m.id))
  );

  readonly montantAttendu = computed<number>(() =>
    this.membresActifs().reduce((total, m) => total + m.montantCotisation, 0)
  );

  readonly montantCollecte = computed<number>(() =>
    this.cotisationsTourCourant().reduce((total, c) => total + c.montant, 0)
  );

  readonly resteACollecter = computed<number>(() =>
    Math.max(0, this.montantAttendu() - this.montantCollecte())
  );

  readonly pourcentageCollecte = computed<number>(() => {
    const attendu = this.montantAttendu();
    if (attendu === 0) return 0;
    return Math.min(100, Math.round((this.montantCollecte() / attendu) * 100));
  });

  readonly prochainBeneficiaire = computed<Membre | undefined>(() => {
    const tour = this.tours().find((t) => t.numero === this._numeroTourCourant());
    return tour ? this.trouverMembre(tour.beneficiaireId) : undefined;
  });

  readonly tourPeutEtreCloture = computed<boolean>(
    () => this.prochainBeneficiaire() !== undefined && this.membresEnRetard().length === 0
  );

  // ───────── 3. ACTIONS ─────────
  trouverMembre(id: number): Membre | undefined {
    return this._membres().find((m) => m.id === id);
  }

  estEnRetard(membreId: number): boolean {
    return this.membresEnRetard().some((m) => m.id === membreId);
  }

  ordreEstDisponible(ordre: number, idAIgnorer?: number): boolean {
    return !this._membres().some((m) => m.ordrePassage === ordre && m.id !== idAIgnorer);
  }

  ajouterMembre(donnees: NouveauMembre): Membre {
    const nouveau: Membre = { ...donnees, id: this.prochainId(this._membres()) };
    this._membres.update((liste) => [...liste, nouveau]);
    return nouveau;
  }

  modifierMembre(membreModifie: Membre): void {
    this._membres.update((liste) =>
      liste.map((m) => (m.id === membreModifie.id ? membreModifie : m))
    );
  }

  basculerActif(id: number): void {
    this._membres.update((liste) =>
      liste.map((m) => (m.id === id ? { ...m, actif: !m.actif } : m))
    );
  }

  enregistrerCotisation(donnees: NouvelleCotisation): void {
    const nouvelle: Cotisation = {
      ...donnees,
      id: this.prochainId(this._cotisations()),
      numeroTour: this._numeroTourCourant(),
    };
    this._cotisations.update((liste) => [...liste, nouvelle]);
  }

  cloturerTour(): boolean {
    if (!this.tourPeutEtreCloture()) return false;
    this._numeroTourCourant.update((n) => n + 1);
    return true;
  }

  private prochainId(liste: readonly { id: number }[]): number {
    return liste.length === 0 ? 1 : Math.max(...liste.map((e) => e.id)) + 1;
  }
}