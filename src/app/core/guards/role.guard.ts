import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/auth.models';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = (route.data['roles'] ?? []) as UserRole[];
  if (allowedRoles.length === 0 || authService.hasAnyRole(allowedRoles)) {
    return true;
  }

  const currentRole = authService.getCurrentUser()?.role;
  if (currentRole === 'RESPONSABLE_RH') {
    return router.createUrlTree(['/espace-rh']);
  }
  if (currentRole === 'ADMIN') {
    return router.createUrlTree(['/espace-admin']);
  }
  if (currentRole === 'UTILISATEUR') {
    return router.createUrlTree(['/espace-candidat']);
  }

  return router.createUrlTree(['/login']);
};
