import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then(m => m.HomePage)
  },
  {
    path: 'task/:id',
    loadComponent: () =>
      import('./pages/task-details/task-details.page')
        .then(m => m.TaskDetailsPage)
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./pages/settings/settings.page')
        .then(m => m.SettingsPage)
  },
  {
    path: 'add-task',
    loadComponent: () =>
      import('./pages/add-task/add-task.page')
        .then(m => m.AddTaskPage)
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];