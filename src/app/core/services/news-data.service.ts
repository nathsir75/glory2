import { Injectable, inject } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable }         from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

import { News, NewsCategory, NewsPayload } from '../models/news.model';
import { ApiResponse, ApiListResponse } from '../models/api-response.model';
import { DEFAULT_API_CONFIG } from './api.config';

function apiError(label: string) {
  return (err: any): never => {
    console.error(`[GLORY-SERVICE] ${label} failed:`, err?.error?.error ?? err.message);
    throw err;
  };
}

@Injectable({ providedIn: 'root' })
export class NewsDataService {

  private http = inject(HttpClient);
  private base = `${DEFAULT_API_CONFIG.baseUrl}/news`;

  // ── All (admin) ──────────────────────────────────────────────
  getAll(): Observable<News[]> {
    console.log('[GLORY-API] NewsDataService.getAll()');
    return this.http.get<ApiListResponse<News>>(this.base).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] News loaded: ${items.length}`)),
      catchError(apiError('getAll'))
    );
  }

  // ── Published (public) ───────────────────────────────────────
  getPublished(): Observable<News[]> {
    console.log('[GLORY-API] NewsDataService.getPublished()');
    return this.http.get<ApiListResponse<News>>(`${this.base}/published`).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Published news: ${items.length}`)),
      catchError(apiError('getPublished'))
    );
  }

  // ── Filter by category (client-side) ────────────────────────
  getByCategory(category: NewsCategory): Observable<News[]> {
    console.log(`[GLORY-API] NewsDataService.getByCategory("${category}")`);
    return this.getPublished().pipe(
      map(items => items.filter(n => n.category === category)),
      tap(items => console.log(`[GLORY-SERVICE] News [${category}]: ${items.length}`))
    );
  }

  // ── Single by ID ─────────────────────────────────────────────
  getById(id: number): Observable<News> {
    console.log(`[GLORY-API] NewsDataService.getById(${id})`);
    return this.http.get<ApiResponse<News>>(`${this.base}/${id}`).pipe(
      map(r => r.data),
      tap(n => console.log(`[GLORY-SERVICE] News: "${n.title}"`)),
      catchError(apiError('getById'))
    );
  }

  // ── Single by slug (public detail) ──────────────────────────
  getBySlug(slug: string): Observable<News> {
    console.log(`[GLORY-API] NewsDataService.getBySlug("${slug}")`);
    return this.http.get<ApiResponse<News>>(`${this.base}/slug/${slug}`).pipe(
      map(r => r.data),
      tap(n => console.log(`[GLORY-SERVICE] News by slug "${slug}": "${n.title}"`)),
      catchError(apiError('getBySlug'))
    );
  }

  // ── Create ───────────────────────────────────────────────────
  add(payload: NewsPayload): Observable<News> {
    console.log('[GLORY-API] NewsDataService.add()', payload.title);
    return this.http.post<ApiResponse<News>>(this.base, payload).pipe(
      map(r => r.data),
      tap(n => console.log(`[GLORY-SERVICE] News created: id=${n.id} slug="${n.slug}"`)),
      catchError(apiError('add'))
    );
  }

  // ── Update ───────────────────────────────────────────────────
  update(id: number, changes: Partial<NewsPayload>): Observable<News> {
    console.log(`[GLORY-API] NewsDataService.update(${id})`);
    return this.http.patch<ApiResponse<News>>(`${this.base}/${id}`, changes).pipe(
      map(r => r.data),
      tap(n => console.log(`[GLORY-SERVICE] News updated: id=${n.id}`)),
      catchError(apiError('update'))
    );
  }

  // ── Publish toggle ───────────────────────────────────────────
  togglePublish(id: number): Observable<News> {
    console.log(`[GLORY-API] NewsDataService.togglePublish(${id})`);
    return this.http.patch<ApiResponse<News>>(`${this.base}/${id}/publish`, {}).pipe(
      map(r => r.data),
      tap(n => console.log(`[GLORY-SERVICE] News id=${n.id} isPublished=${n.isPublished}`)),
      catchError(apiError('togglePublish'))
    );
  }

  // ── Delete ───────────────────────────────────────────────────
  delete(id: number): Observable<void> {
    console.log(`[GLORY-API] NewsDataService.delete(${id})`);
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`).pipe(
      map(() => void 0),
      tap(() => console.log(`[GLORY-SERVICE] News deleted: id=${id}`)),
      catchError(apiError('delete'))
    );
  }
}
