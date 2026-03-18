import { Injectable, inject } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable }         from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

import { Award, AwardCategory, AwardPayload } from '../models/award.model';
import { ApiResponse, ApiListResponse } from '../models/api-response.model';
import { DEFAULT_API_CONFIG } from './api.config';

function apiError(label: string) {
  return (err: any): never => {
    console.error(`[GLORY-SERVICE] ${label} failed:`, err?.error?.error ?? err.message);
    throw err;
  };
}

@Injectable({ providedIn: 'root' })
export class AwardDataService {

  private http = inject(HttpClient);
  private base = `${DEFAULT_API_CONFIG.baseUrl}/awards`;

  // ── All (admin) ──────────────────────────────────────────────
  getAll(): Observable<Award[]> {
    console.log('[GLORY-API] AwardDataService.getAll()');
    return this.http.get<ApiListResponse<Award>>(this.base).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Awards loaded: ${items.length}`)),
      catchError(apiError('getAll'))
    );
  }

  // ── Published (public) ───────────────────────────────────────
  getPublished(): Observable<Award[]> {
    console.log('[GLORY-API] AwardDataService.getPublished()');
    return this.http.get<ApiListResponse<Award>>(`${this.base}/published`).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Published awards: ${items.length}`)),
      catchError(apiError('getPublished'))
    );
  }

  // ── Filter by category (client-side) ────────────────────────
  getByCategory(category: AwardCategory): Observable<Award[]> {
    console.log(`[GLORY-API] AwardDataService.getByCategory("${category}")`);
    return this.getPublished().pipe(
      map(items => items.filter(a => a.category === category)),
      tap(items => console.log(`[GLORY-SERVICE] Awards [${category}]: ${items.length}`))
    );
  }

  // ── Filter by year (client-side) ────────────────────────────
  getByYear(year: number): Observable<Award[]> {
    console.log(`[GLORY-API] AwardDataService.getByYear(${year})`);
    return this.getPublished().pipe(
      map(items => items.filter(a => a.year === year)),
      tap(items => console.log(`[GLORY-SERVICE] Awards [year=${year}]: ${items.length}`))
    );
  }

  // ── Single by ID ─────────────────────────────────────────────
  getById(id: number): Observable<Award> {
    console.log(`[GLORY-API] AwardDataService.getById(${id})`);
    return this.http.get<ApiResponse<Award>>(`${this.base}/${id}`).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Award: "${a.title}"`)),
      catchError(apiError('getById'))
    );
  }

  // ── Create ───────────────────────────────────────────────────
  add(payload: AwardPayload): Observable<Award> {
    console.log('[GLORY-API] AwardDataService.add()', payload.title);
    return this.http.post<ApiResponse<Award>>(this.base, payload).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Award created: id=${a.id} "${a.title}"`)),
      catchError(apiError('add'))
    );
  }

  // ── Update ───────────────────────────────────────────────────
  update(id: number, changes: Partial<AwardPayload>): Observable<Award> {
    console.log(`[GLORY-API] AwardDataService.update(${id})`);
    return this.http.patch<ApiResponse<Award>>(`${this.base}/${id}`, changes).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Award updated: id=${a.id}`)),
      catchError(apiError('update'))
    );
  }

  // ── Publish toggle ───────────────────────────────────────────
  togglePublish(id: number): Observable<Award> {
    console.log(`[GLORY-API] AwardDataService.togglePublish(${id})`);
    return this.http.patch<ApiResponse<Award>>(`${this.base}/${id}/publish`, {}).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Award id=${a.id} isPublished=${a.isPublished}`)),
      catchError(apiError('togglePublish'))
    );
  }

  // ── Delete ───────────────────────────────────────────────────
  delete(id: number): Observable<void> {
    console.log(`[GLORY-API] AwardDataService.delete(${id})`);
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`).pipe(
      map(() => void 0),
      tap(() => console.log(`[GLORY-SERVICE] Award deleted: id=${id}`)),
      catchError(apiError('delete'))
    );
  }
}
