import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'event',
    loadChildren: () => import('./modules/event/event.routes').then(m => m.EVENT_ROUTES)
  },
  {
    path: '',
    redirectTo: '/event',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/event'
  }
];
