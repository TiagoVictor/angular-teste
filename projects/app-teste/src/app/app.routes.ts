import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  },
  {
        path: 'button-demo',
        loadComponent: () => import('./pages/button-demo/button-demo').then((m) => m.ButtonDemo),
    }
];