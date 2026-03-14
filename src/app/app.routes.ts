import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { AuthChoiceComponent } from './features/auth-choice/auth-choice.component';
import { LoginCandidatComponent } from './features/login-candidat/login-candidat.component';
import { LoginAdminComponent } from './features/login-admin/login-admin.component';
import { RegisterComponent } from './features/register/register.component';
import { EspaceCandidatComponent } from './features/espace-candidat/espace-candidat.component';
import { EspaceAdminComponent } from './features/espace-admin/espace-admin.component';
import { EspaceRhComponent } from './features/espace-rh/espace-rh.component';
import { GestionConcoursComponent } from './features/gestion-concours/gestion-concours.component';
import { GestionAdminsComponent } from './features/gestion-admins/gestion-admins.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
	{ path: '', redirectTo: 'home', pathMatch: 'full' },
	{ path: 'home', component: HomeComponent },
	{ path: 'login', component: AuthChoiceComponent },
	{ path: 'login-candidat', component: LoginCandidatComponent },
	{ path: 'login-admin', component: LoginAdminComponent },
	{ path: 'register', component: RegisterComponent },
	{
		path: 'espace-candidat',
		component: EspaceCandidatComponent,
		canActivate: [authGuard, roleGuard],
		data: { roles: ['UTILISATEUR'] }
	},
	{
		path: 'espace-admin',
		component: EspaceAdminComponent,
		canActivate: [authGuard, roleGuard],
		data: { roles: ['ADMIN'] }
	},
	{
		path: 'espace-rh',
		component: EspaceRhComponent,
		canActivate: [authGuard, roleGuard],
		data: { roles: ['RESPONSABLE_RH'] }
	},
	{
		path: 'gestion-concours',
		component: GestionConcoursComponent,
		canActivate: [authGuard, roleGuard],
		data: { roles: ['ADMIN', 'RESPONSABLE_RH'] }
	},
	{
		path: 'gestion-admins',
		component: GestionAdminsComponent,
		canActivate: [authGuard, roleGuard],
		data: { roles: ['RESPONSABLE_RH'] }
	},
	{ path: '**', redirectTo: 'home' }
];
