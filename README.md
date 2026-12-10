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