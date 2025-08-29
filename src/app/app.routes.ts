import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { BreedDetails } from './components/breed-details/breed-details';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'breeds/:id', component: BreedDetails, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];
