# Ma Tontine

Application web Angular de gestion d'une tontine de quartier.
Elle permet de suivre les membres, leurs cotisations et l'ordre des tours,
avec des données sauvegardées dans le navigateur (localStorage).

## Lancer le projet
npm install
ng serve

## Lien en ligne
(à venir)
### Sauvegarde dans le localStorage
J'ai choisi un `effect` dans `TontineService` plutôt qu'une sauvegarde dans chaque action :
l'effect relit automatiquement les trois signals et réécrit les données dès que l'un change.
Ainsi, la sauvegarde est écrite à un seul endroit et ne peut pas être oubliée
si j'ajoute une nouvelle action plus tard.

Un second service, `StockageService`, est le seul à accéder au localStorage.
Si les données sont absentes ou corrompues, l'application revient aux données d'exemple.
# Ma Tontine

Application web Angular de gestion d'une tontine de quartier.
Elle permet de suivre les membres, leurs cotisations et l'ordre des tours,
avec des données sauvegardées dans le navigateur (localStorage).

## Lien en ligne

(à venir)

## Lancer le projet

```bash
npm install
ng serve
```

Puis ouvrir http://localhost:4200

## Pages

| Adresse | Page |
|---|---|
| `/tableau-de-bord` | Totaux, barre de progression, bénéficiaire, retards, réinitialisation |
| `/membres` | Liste avec recherche et badges de statut |
| `/membres/:id` | Fiche d'un membre et historique |
| `/membres/nouveau` et `/membres/:id/modifier` | Formulaire partagé d'ajout et de modification |
| `/cotisations` | Enregistrement d'une cotisation et historique |
| `/tours` | Calendrier des tours (chargé paresseusement) |

## Mes choix techniques

### Organisation
- `modeles/` : interfaces `Membre`, `Cotisation`, `Tour` et type restreint `ModePaiement`.
- `services/` : `TontineService` (toutes les données et la logique) et `StockageService` (seul accès au localStorage).
- `pages/` : une page par route. `composants/` : menu, badge de statut, barre de progression.
- `directives/` : validateur `appOrdreUnique` pour l'ordre de passage.

### Signals et service central
Les membres, les cotisations et le numéro du tour en cours sont des signals privés, exposés en lecture seule.
Tout ce qui se déduit (totaux, pourcentage, retards, prochain bénéficiaire, tours) est un `computed`.
La règle « en retard » est écrite une seule fois, dans `membresEnRetard`, et réutilisée partout.

### Sauvegarde dans le localStorage
J'ai choisi un `effect` dans `TontineService` plutôt qu'une sauvegarde dans chaque action :
l'effect relit automatiquement les trois signals et réécrit les données dès que l'un change.
Ainsi, la sauvegarde est écrite à un seul endroit et ne peut pas être oubliée
si j'ajoute une nouvelle action plus tard.
Si les données sont absentes ou corrompues, l'application revient aux données d'exemple.

### Formulaires
Formulaires template-driven avec `ngModel`. L'unicité de l'ordre de passage est vérifiée par
une directive de validation qui interroge le service : le formulaire devient invalide
et le bouton reste désactivé.

### Routage
`withComponentInputBinding()` transmet le paramètre `:id` et le paramètre de requête `?membre=`
directement aux composants sous forme d'`input`. La page des tours est chargée paresseusement.