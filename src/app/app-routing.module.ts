import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { NoAuthGuard } from './guards/no-auth-guard';
import { AuthGuard } from './guards/auth-guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'welcome-login',
    pathMatch: 'full'
  },

  {
    path: 'welcome-login',
    loadChildren: () =>
      import('./pages/auth/welcome-login/welcome-login.module')
      .then(m => m.WelcomeLoginPageModule),
    canActivate: [NoAuthGuard]
  },

  {
    path: 'auth',
    loadChildren: () =>
      import('./pages/auth/auth.module')
      .then(m => m.AuthPageModule),
    canActivate: [NoAuthGuard]
  },

  {
    path: 'tabs',
    loadChildren: () =>
      import('./pages/tabs/tabs.module')
      .then(m => m.TabsPageModule),
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
