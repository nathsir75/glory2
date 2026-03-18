import { Injectable, inject } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable }         from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

import { ApiResponse, ApiListResponse } from '../models/api-response.model';
import { DEFAULT_API_CONFIG } from './api.config';

export interface AppSettingEntry {
  id:        number;
  key:       string;
  value:     string;
  group:     string;
  label:     string;
  updatedAt: string;
}

function apiError(label: string) {
  return (err: any): never => {
    console.error(`[GLORY-SERVICE] ${label} failed:`, err?.error?.error ?? err.message);
    throw err;
  };
}

@Injectable({ providedIn: 'root' })
export class SettingsDataService {

  private http = inject(HttpClient);
  private base = `${DEFAULT_API_CONFIG.baseUrl}/settings`;

  // ── All settings ─────────────────────────────────────────────
  getAll(): Observable<AppSettingEntry[]> {
    console.log('[GLORY-API] SettingsDataService.getAll()');
    return this.http.get<ApiListResponse<AppSettingEntry>>(this.base).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Settings loaded: ${items.length}`)),
      catchError(apiError('getAll'))
    );
  }

  // ── By group ─────────────────────────────────────────────────
  getByGroup(group: string): Observable<AppSettingEntry[]> {
    console.log(`[GLORY-API] SettingsDataService.getByGroup("${group}")`);
    return this.http.get<ApiListResponse<AppSettingEntry>>(`${this.base}/group/${group}`).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Settings [${group}]: ${items.length}`)),
      catchError(apiError('getByGroup'))
    );
  }

  // ── Single by key ────────────────────────────────────────────
  getByKey(key: string): Observable<AppSettingEntry> {
    console.log(`[GLORY-API] SettingsDataService.getByKey("${key}")`);
    return this.http.get<ApiResponse<AppSettingEntry>>(`${this.base}/${key}`).pipe(
      map(r => r.data),
      tap(s => console.log(`[GLORY-SERVICE] Setting "${s.key}" = "${s.value}"`)),
      catchError(apiError('getByKey'))
    );
  }

  // ── Upsert single key ────────────────────────────────────────
  upsert(key: string, value: string): Observable<AppSettingEntry> {
    console.log(`[GLORY-API] SettingsDataService.upsert("${key}")`);
    return this.http.put<ApiResponse<AppSettingEntry>>(`${this.base}/${key}`, { value }).pipe(
      map(r => r.data),
      tap(s => console.log(`[GLORY-SERVICE] Setting upserted: "${s.key}" = "${s.value}"`)),
      catchError(apiError('upsert'))
    );
  }

  // ── Bulk upsert ──────────────────────────────────────────────
  bulkUpsert(settings: { key: string; value: string }[]): Observable<AppSettingEntry[]> {
    console.log(`[GLORY-API] SettingsDataService.bulkUpsert() — ${settings.length} keys`);
    return this.http.put<ApiListResponse<AppSettingEntry>>(this.base, { settings }).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Settings bulk saved: ${items.length}`)),
      catchError(apiError('bulkUpsert'))
    );
  }
}
