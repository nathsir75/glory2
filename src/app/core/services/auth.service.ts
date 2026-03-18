// core/services/auth.service.ts
// Handles login, logout, and session restore via JWT.
// Keeps the isLoggedIn signal so authGuard needs zero changes.
//
// [GLORY-ADMIN] log prefix

import { Injectable, signal } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable, tap, catchError, throwError } from 'rxjs';

import { TokenStorageService } from './token-storage.service';
import { environment }         from '../../../environments/environment';

export interface AuthUser {
  id:    number;
  name:  string;
  email: string;
  role:  string;
}

interface LoginResponse {
  success:      boolean;
  accessToken:  string;
  refreshToken: string;
  user:         AuthUser;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  // Reactive auth state — read by authGuard and components
  isLoggedIn = signal<boolean>(this.tokens.hasTokens());

  // Currently authenticated user — null when logged out
  currentUser = signal<AuthUser | null>(null);

  constructor(
    private http:   HttpClient,
    private tokens: TokenStorageService
  ) {
    console.log('[GLORY-ADMIN] AuthService initialised. hasTokens:', this.tokens.hasTokens());
  }

  // ── Login ────────────────────────────────────────────────────
  // Returns Observable<AuthUser> — caller navigates on success.
  login(email: string, password: string): Observable<AuthUser> {
    console.log('[GLORY-ADMIN] AuthService.login() →', email);

    return this.http.post<LoginResponse>(
      `${environment.apiBaseUrl}/auth/login`,
      { email, password }
    ).pipe(
      tap((res) => {
        this.tokens.setTokens(res.accessToken, res.refreshToken);
        this.isLoggedIn.set(true);
        this.currentUser.set(res.user);
        console.log(`[GLORY-ADMIN] Login OK — ${res.user.email} (${res.user.role})`);
      }),
      // Return just the user to callers
      tap({ error: (err) => console.warn('[GLORY-ADMIN] Login failed:', err?.error?.error ?? err.message) }),
      // Map full response to user
      (source) => new Observable<AuthUser>(observer =>
        source.subscribe({
          next:     (res) => observer.next(res.user),
          error:    (err) => observer.error(err),
          complete: ()    => observer.complete()
        })
      )
    );
  }

  // ── Logout ───────────────────────────────────────────────────
  logout(): void {
    this.tokens.clear();
    this.isLoggedIn.set(false);
    this.currentUser.set(null);
    console.log('[GLORY-ADMIN] Logout — session cleared.');
  }

  // ── Fetch current user from API ──────────────────────────────
  // Call on app init to restore user details after page refresh.
  fetchMe(): Observable<AuthUser> {
    return this.http.get<{ success: boolean; user: AuthUser }>(
      `${environment.apiBaseUrl}/auth/me`
    ).pipe(
      tap((res) => {
        this.currentUser.set(res.user);
        this.isLoggedIn.set(true);
        console.log('[GLORY-ADMIN] Session restored —', res.user.email);
      }),
      catchError((err) => {
        console.warn('[GLORY-ADMIN] fetchMe failed — clearing session.');
        this.logout();
        return throwError(() => err);
      }),
      (source) => new Observable<AuthUser>(observer =>
        source.subscribe({
          next:     (res) => observer.next(res.user),
          error:    (err) => observer.error(err),
          complete: ()    => observer.complete()
        })
      )
    );
  }
}
