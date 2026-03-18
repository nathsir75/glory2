import { Injectable, inject } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable }         from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

import { GalleryItem, GalleryCategory, GalleryItemPayload } from '../models/gallery.model';
import { ApiResponse, ApiListResponse } from '../models/api-response.model';
import { DEFAULT_API_CONFIG } from './api.config';

function apiError(label: string) {
  return (err: any): never => {
    console.error(`[GLORY-SERVICE] ${label} failed:`, err?.error?.error ?? err.message);
    throw err;
  };
}

@Injectable({ providedIn: 'root' })
export class GalleryDataService {

  private http = inject(HttpClient);
  private base = `${DEFAULT_API_CONFIG.baseUrl}/gallery`;

  // ── All (admin) ──────────────────────────────────────────────
  getAll(): Observable<GalleryItem[]> {
    console.log('[GLORY-API] GalleryDataService.getAll()');
    return this.http.get<ApiListResponse<GalleryItem>>(this.base).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Gallery items loaded: ${items.length}`)),
      catchError(apiError('getAll'))
    );
  }

  // ── Published (public) ───────────────────────────────────────
  getPublished(): Observable<GalleryItem[]> {
    console.log('[GLORY-API] GalleryDataService.getPublished()');
    return this.http.get<ApiListResponse<GalleryItem>>(`${this.base}/published`).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Published gallery items: ${items.length}`)),
      catchError(apiError('getPublished'))
    );
  }

  // ── Filter by category (client-side) ────────────────────────
  getByCategory(category: GalleryCategory): Observable<GalleryItem[]> {
    console.log(`[GLORY-API] GalleryDataService.getByCategory("${category}")`);
    return this.getPublished().pipe(
      map(items => items.filter(g => g.category === category)),
      tap(items => console.log(`[GLORY-SERVICE] Gallery [${category}]: ${items.length}`))
    );
  }

  // ── Single by ID ─────────────────────────────────────────────
  getById(id: number): Observable<GalleryItem> {
    console.log(`[GLORY-API] GalleryDataService.getById(${id})`);
    return this.http.get<ApiResponse<GalleryItem>>(`${this.base}/${id}`).pipe(
      map(r => r.data),
      tap(g => console.log(`[GLORY-SERVICE] Gallery item: "${g.title}"`)),
      catchError(apiError('getById'))
    );
  }

  // ── Create ───────────────────────────────────────────────────
  add(payload: GalleryItemPayload): Observable<GalleryItem> {
    console.log('[GLORY-API] GalleryDataService.add()', payload.title);
    return this.http.post<ApiResponse<GalleryItem>>(this.base, payload).pipe(
      map(r => r.data),
      tap(g => console.log(`[GLORY-SERVICE] Gallery item created: id=${g.id} "${g.title}"`)),
      catchError(apiError('add'))
    );
  }

  // ── Update ───────────────────────────────────────────────────
  update(id: number, changes: Partial<GalleryItemPayload>): Observable<GalleryItem> {
    console.log(`[GLORY-API] GalleryDataService.update(${id})`);
    return this.http.patch<ApiResponse<GalleryItem>>(`${this.base}/${id}`, changes).pipe(
      map(r => r.data),
      tap(g => console.log(`[GLORY-SERVICE] Gallery item updated: id=${g.id}`)),
      catchError(apiError('update'))
    );
  }

  // ── Publish toggle ───────────────────────────────────────────
  togglePublish(id: number): Observable<GalleryItem> {
    console.log(`[GLORY-API] GalleryDataService.togglePublish(${id})`);
    return this.http.patch<ApiResponse<GalleryItem>>(`${this.base}/${id}/publish`, {}).pipe(
      map(r => r.data),
      tap(g => console.log(`[GLORY-SERVICE] Gallery id=${g.id} isPublished=${g.isPublished}`)),
      catchError(apiError('togglePublish'))
    );
  }

  // ── Delete ───────────────────────────────────────────────────
  delete(id: number): Observable<void> {
    console.log(`[GLORY-API] GalleryDataService.delete(${id})`);
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`).pipe(
      map(() => void 0),
      tap(() => console.log(`[GLORY-SERVICE] Gallery item deleted: id=${id}`)),
      catchError(apiError('delete'))
    );
  }
}
