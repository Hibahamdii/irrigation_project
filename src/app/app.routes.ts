import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'parcelles',
    loadComponent: () =>
      import('./pages/parcelles/parcelles.component').then((m) => m.ParcellesComponent),
  },
  {
    path: 'parcelles/:id',
    loadComponent: () =>
      import('./pages/parcelle-details/parcelle-details.component').then(
        (m) => m.ParcelleDetailsComponent
      ),
  },
  {
    path: 'irrigation',
    loadComponent: () =>
      import('./pages/irrigation/irrigation.component').then((m) => m.IrrigationComponent),
  },
  {
    path: 'historique',
    loadComponent: () =>
      import('./pages/historique/historique.component').then((m) => m.HistoriqueComponent),
  },
  {
    path: 'alertes',
    loadComponent: () =>
      import('./pages/alertes/alertes.component').then((m) => m.AlertesComponent),
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./pages/settings/settings.component').then((m) => m.SettingsComponent),
  },
  {
    path: 'carte',
    loadComponent: () =>
      import('./pages/map-view/map-view.component').then((m) => m.MapViewComponent),
  },
  {
    path: 'meteo',
    loadComponent: () =>
      import('./pages/meteo/meteo.component').then((m) => m.MeteoComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
