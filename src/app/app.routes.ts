import { Routes } from '@angular/router';
import { EXPIRED_ROUTE } from './shared/constants/invitation-url';

export const routes: Routes = [
  {
    path: EXPIRED_ROUTE,
    loadComponent: () =>
      import('./shared/pages/wedding-expired-page/wedding-expired-page.component').then(
        (m) => m.WeddingExpiredPageComponent
      ),
  },
  {
    path: '',
    loadComponent: () =>
      import('./shared/layout/layout.component').then((m) => m.LayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/model-page/m01-page.component').then(
            (m) => m.M01PageComponent
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
