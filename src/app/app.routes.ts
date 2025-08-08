import { Routes } from '@angular/router';

/**
 * Application routes configuration
 * Defines navigation paths for the user dashboard
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/user-list/user-list.component').then(m => m.UserListComponent),
    title: 'User Dashboard - User List'
  },
  {
    path: 'user/:id',
    loadComponent: () => import('./components/user-details/user-details.component').then(m => m.UserDetailsComponent),
    title: 'User Dashboard - User Details'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
