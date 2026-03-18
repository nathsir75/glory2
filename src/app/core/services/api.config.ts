// core/services/api.config.ts
// Central API configuration.
// DEFAULT_API_CONFIG — used directly by existing mock services (no change needed).
// API_CONFIG         — InjectionToken for services that use DI.

import { InjectionToken } from '@angular/core';
import { environment }    from '../../../environments/environment';

export interface ApiConfig {
  baseUrl:          string;
  useMock:          boolean;
  simulatedDelayMs: number;
}

export const DEFAULT_API_CONFIG: ApiConfig = {
  baseUrl:          environment.apiBaseUrl,
  useMock:          environment.useMock,
  simulatedDelayMs: environment.simulatedDelayMs
};

// InjectionToken — use this in new HTTP-backed services
export const API_CONFIG = new InjectionToken<ApiConfig>('API_CONFIG', {
  providedIn: 'root',
  factory:    () => DEFAULT_API_CONFIG
});
