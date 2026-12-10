import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Membre } from '../modeles/membre.model';
import { Cotisation } from '../modeles/cotisation.model';
import { Tour } from '../modeles/tour.model';
import { DonneesTontine } from '../modeles/donnees-tontine.model';
import { StockageService } from './stockage.service';
import { creerDonneesExemple } from './donnees-exemple';
import { estDonneesTontine } from './validation-donnees';
import { StatutMembre } from '../modeles/statut-membre.model';

export type NouveauMembre = Omit<Membre, 'id'>;
export type NouvelleCotisation = Omit<Cotisation, 'id' | 'numeroTour'>;

const CLE_STOCKAGE = 'ma-tontine:donnees'; // NOUVEAU : clé unique préfixée

@Injectable({ providedIn: 'root' })
export class TontineService {
  private readonly stockage = inject(StockageService); // NOUVEAU
  private readonly donneesInitiales: DonneesTontine = this.chargerDonnees(); // NOUVEAU

  // ───────── 1. ÉTATS ─────────
  private readonly _membres = signal<Membre[]>(this.donneesInitiales.membres);
  private readonly _cotisations = signal<Cotisation[]>(this.donneesInitiales.cotisations);
  private readonly _numeroTourCourant = signal<number>(this.donneesInitiales.numeroTourCourant);

  readonly membres = this._membres.asReadonly();
  readonly cotisations = this._cotisations.asReadonly();
  readonly numeroTourCourant = this._numeroTourCourant.asReadonly();

  // NOUVEAU : sauvegarde automatique à chaque changement
  constructor() {
    effect(() => {
      const donnees: DonneesTontine = {
        membres: this._membres(),
        cotisations: this._cotisations(),
        numeroTourCourant: this._numeroTourCourant(),
      };
      this.stockage.ecrire(CLE_STOCKAGE, donnees);
    });
  }

  // ───────── 2. VALEURS CALCULÉES ─────────
  readonly membresActifs = computed<Membre[]>(() =>
    this._membres().filter((m) => m.actif)
  );
  readonly cotisationsTriees = computed<Cotisation[]>(() =>
    [...this._cotisations()].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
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
  statutDe(membre: Membre): StatutMembre {
    if (!membre.actif) return 'Inactif';
    return this.estEnRetard(membre.id) ? 'En retard' : 'À jour';
  }

  cotisationsDe(membreId: number): Cotisation[] {
    return this.cotisationsTriees().filter((c) => c.membreId === membreId);
  }

  totalVerseDe(membreId: number): number {
    return this.cotisationsDe(membreId).reduce((total, c) => total + c.montant, 0);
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

  // NOUVEAU : retour aux données d'exemple
  reinitialiser(): void {
    const exemple = creerDonneesExemple();
    this._membres.set(exemple.membres);
    this._cotisations.set(exemple.cotisations);
    this._numeroTourCourant.set(exemple.numeroTourCourant);
  }

  // NOUVEAU : lecture au démarrage, avec repli si absent ou corrompu
  private chargerDonnees(): DonneesTontine {
    const brut: unknown = this.stockage.lire(CLE_STOCKAGE);
    return estDonneesTontine(brut) ? brut : creerDonneesExemple();
  }

  private prochainId(liste: readonly { id: number }[]): number {
    return liste.length === 0 ? 1 : Math.max(...liste.map((e) => e.id)) + 1;
  }
}