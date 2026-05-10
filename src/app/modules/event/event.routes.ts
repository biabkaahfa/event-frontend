import { Routes } from '@angular/router';

export const EVENT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./event-list/event-list').then(m => m.EventListComponent)
  },
  {
    path: 'create',
    loadComponent: () => import('./event-create/event-create').then(m => m.EventCreateComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./event-detail/event-detail').then(m => m.EventDetailComponent)
  }
];
