import {ActivatedRouteSnapshot, CanActivateFn, Router} from '@angular/router';
import {AuthService} from '../services/auth-service';
import {inject} from '@angular/core';

export const roleGuard: CanActivateFn = (route:ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = route.data['roles']

  if (auth.hasAnyRole(allowedRoles)) {
    return true;
  }
  return router.createUrlTree(['/welcome']);
}
