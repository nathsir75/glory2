// core/services/token-storage.service.ts
// Owns all JWT token read/write.
// Keeps localStorage keys in one place — nothing else touches them directly.

import { Injectable } from '@angular/core';

const ACCESS_KEY  = 'glory_access_token';
const REFRESH_KEY = 'glory_refresh_token';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {

  getAccessToken(): string | null  { return localStorage.getItem(ACCESS_KEY); }
  getRefreshToken(): string | null { return localStorage.getItem(REFRESH_KEY); }

  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(ACCESS_KEY,  accessToken);
    localStorage.setItem(REFRESH_KEY, refreshToken);
  }

  setAccessToken(accessToken: string): void {
    localStorage.setItem(ACCESS_KEY, accessToken);
  }

  clear(): void {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
  }

  hasTokens(): boolean {
    return !!this.getAccessToken();
  }
}
