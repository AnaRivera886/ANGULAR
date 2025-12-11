import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { LoginComponent } from './features/auth/login/login';
import { UsersComponent } from './features/users/users.component';
import { authGuard } from './core/auth-guard';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: LoginComponent },
    { path: 'users', component: UsersComponent, canActivate: [authGuard] }
];


