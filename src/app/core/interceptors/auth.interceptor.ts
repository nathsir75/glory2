// core/interceptors/auth.interceptor.ts
// Functional HTTP interceptor (Angular 17+ style).
//
// Behaviour:
//   1. Skips /auth/login and /auth/refresh (no token needed)
//   2. Attaches Authorization: Bearer <accessToken> to every other request
//   3. On 401 — attempts one silent token refresh, retries original request
//   4. If refresh also fails — clears tokens, redirects to /admin/login
//
// [GLORY-API] log prefix

import { HttpInterceptorFn, HttpRequest, HttpHandlerFn,
         HttpErrorResponse, HttpClient } from '@angular/common/http';
import { inject }        from '@angular/core';
import { Router }        from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';

import { TokenStorageService } from '../services/token-storage.service';
import { environment }         from '../../../environments/environment';

const SKIP_PATHS = ['/auth/login', '/auth/refresh'];

function addBearer(req: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
  return req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
}

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  const tokens = inject(TokenStorageService);
  const router  = inject(Router);

  // Skip auth endpoints and non-API requests (assets etc.)
  const skip = SKIP_PATHS.some(p => req.url.includes(p));
  if (skip || !req.url.startsWith(environment.apiBaseUrl)) return next(req);

  const accessToken = tokens.getAccessToken();
  const outgoing    = accessToken ? addBearer(req, accessToken) : req;

  return next(outgoing).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status !== 401) return throwError(() => err);

      const refreshToken = tokens.getRefreshToken();
      if (!refreshToken) {
        console.warn('[GLORY-API] 401 — no refresh token, redirecting to login.');
        tokens.clear();
        router.navigate(['/admin/login']);
        return throwError(() => err);
      }

      console.log('[GLORY-API] 401 — attempting token refresh…');
      const http = inject(HttpClient);

      return http.post<{ success: boolean; accessToken: string }>(
        `${environment.apiBaseUrl}/auth/refresh`,
        { refreshToken }
      ).pipe(
        switchMap((res) => {
          tokens.setAccessToken(res.accessToken);
          console.log('[GLORY-API] Token refreshed — retrying original request.');
          return next(addBearer(req, res.accessToken));
        }),
        catchError((refreshErr) => {
          console.warn('[GLORY-API] Refresh failed — clearing session.');
          tokens.clear();
          router.navigate(['/admin/login']);
          return throwError(() => refreshErr);
        })
      );
    })
  );
};
