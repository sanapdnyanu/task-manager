
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page')
        .then(m => m.LoginPage)
  },
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/home/home.page')
        .then(m => m.HomePage)
  },
  {
    path: 'task/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/task-details/task-details.page')
        .then(m => m.TaskDetailsPage)
  },
  {
    path: 'settings',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/settings/settings.page')
        .then(m => m.SettingsPage)
  },
  {
    path: 'add-task',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/add-task/add-task.page')
        .then(m => m.AddTaskPage)
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
