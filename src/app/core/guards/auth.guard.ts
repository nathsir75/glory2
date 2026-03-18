import { inject } from '@angular/core';
import { CanActivateFn, CanActivateChildFn, Router } from '@angular/router';
import { AuthService } from '../services';

// ─────────────────────────────────────────────────────────────
// authGuard — functional route guard
//
// Used as both canActivate (shell route) and canActivateChild
// (each child route) on the admin area.
//
// Future: replace isLoggedIn() signal check with an Observable
// that validates a JWT token against the backend, e.g.:
//   return this.auth.validateToken().pipe(
//     map(valid => valid || router.createUrlTree(['/admin/login']))
//   );
// ─────────────────────────────────────────────────────────────

const guardFn: CanActivateFn & CanActivateChildFn = (_route, state) => {
  const auth   = inject(AuthService);
  const router = inject(Router);

  const loggedIn = auth.isLoggedIn();
  console.log(`[GLORY-ROUTE] authGuard → ${state.url} | authenticated: ${loggedIn}`);

  if (loggedIn) return true;

  console.warn(`[GLORY-ADMIN] Access denied for "${state.url}" — redirecting to login.`);
  return router.createUrlTree(['/admin/login']);
};

export const authGuard = guardFn;
