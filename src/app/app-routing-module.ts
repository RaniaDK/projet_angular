import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'vaccins', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'vaccins',
    canActivate: [authGuard],
    loadChildren: () => import('./vaccins/vaccins.module').then(m => m.VaccinsModule),
  },
  { path: '**', redirectTo: 'vaccins' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
