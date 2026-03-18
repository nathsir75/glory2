import { Injectable, inject } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable }         from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

import { Activity, ActivityCategory, ActivityPayload } from '../models/activity.model';
import { ApiResponse, ApiListResponse } from '../models/api-response.model';
import { DEFAULT_API_CONFIG } from './api.config';

function apiError(label: string) {
  return (err: any): never => {
    console.error(`[GLORY-SERVICE] ${label} failed:`, err?.error?.error ?? err.message);
    throw err;
  };
}

@Injectable({ providedIn: 'root' })
export class ActivityDataService {

  private http = inject(HttpClient);
  private base = `${DEFAULT_API_CONFIG.baseUrl}/activities`;

  // ── All (admin) ──────────────────────────────────────────────
  getAll(): Observable<Activity[]> {
    console.log('[GLORY-API] ActivityDataService.getAll()');
    return this.http.get<ApiListResponse<Activity>>(this.base).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Activities loaded: ${items.length}`)),
      catchError(apiError('getAll'))
    );
  }

  // ── Published (public) ───────────────────────────────────────
  getPublished(): Observable<Activity[]> {
    console.log('[GLORY-API] ActivityDataService.getPublished()');
    return this.http.get<ApiListResponse<Activity>>(`${this.base}/published`).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Published activities: ${items.length}`)),
      catchError(apiError('getPublished'))
    );
  }

  // ── Filter by category (client-side) ────────────────────────
  getByCategory(category: ActivityCategory): Observable<Activity[]> {
    console.log(`[GLORY-API] ActivityDataService.getByCategory("${category}")`);
    return this.getPublished().pipe(
      map(items => items.filter(a => a.category === category)),
      tap(items => console.log(`[GLORY-SERVICE] Activities [${category}]: ${items.length}`))
    );
  }

  // ── Single by ID ─────────────────────────────────────────────
  getById(id: number): Observable<Activity> {
    console.log(`[GLORY-API] ActivityDataService.getById(${id})`);
    return this.http.get<ApiResponse<Activity>>(`${this.base}/${id}`).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Activity: "${a.title}"`)),
      catchError(apiError('getById'))
    );
  }

  // ── Create ───────────────────────────────────────────────────
  add(payload: ActivityPayload): Observable<Activity> {
    console.log('[GLORY-API] ActivityDataService.add()', payload.title);
    return this.http.post<ApiResponse<Activity>>(this.base, payload).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Activity created: id=${a.id} "${a.title}"`)),
      catchError(apiError('add'))
    );
  }

  // ── Update ───────────────────────────────────────────────────
  update(id: number, changes: Partial<ActivityPayload>): Observable<Activity> {
    console.log(`[GLORY-API] ActivityDataService.update(${id})`);
    return this.http.patch<ApiResponse<Activity>>(`${this.base}/${id}`, changes).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Activity updated: id=${a.id}`)),
      catchError(apiError('update'))
    );
  }

  // ── Publish toggle ───────────────────────────────────────────
  togglePublish(id: number): Observable<Activity> {
    console.log(`[GLORY-API] ActivityDataService.togglePublish(${id})`);
    return this.http.patch<ApiResponse<Activity>>(`${this.base}/${id}/publish`, {}).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Activity id=${a.id} isPublished=${a.isPublished}`)),
      catchError(apiError('togglePublish'))
    );
  }

  // ── Delete ───────────────────────────────────────────────────
  delete(id: number): Observable<void> {
    console.log(`[GLORY-API] ActivityDataService.delete(${id})`);
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`).pipe(
      map(() => void 0),
      tap(() => console.log(`[GLORY-SERVICE] Activity deleted: id=${id}`)),
      catchError(apiError('delete'))
    );
  }
}
