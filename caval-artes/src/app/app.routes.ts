import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'produtos' },
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/login/login.component').then(c => c.LoginComponent),
      },
      {
        path: 'produtos',
        loadComponent: () =>
          import('./pages/products/products.component').then(c => c.ProductsComponent),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
