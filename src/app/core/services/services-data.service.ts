import { Injectable, inject } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable }         from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

import { Service, ServiceDomain } from '../models/service.model';
import { ApiResponse, ApiListResponse } from '../models/api-response.model';
import { DEFAULT_API_CONFIG } from './api.config';

function apiError(label: string) {
  return (err: any): never => {
    console.error(`[GLORY-SERVICE] ${label} failed:`, err?.error?.error ?? err.message);
    throw err;
  };
}

@Injectable({ providedIn: 'root' })
export class ServicesDataService {

  private http = inject(HttpClient);
  private base = `${DEFAULT_API_CONFIG.baseUrl}/services`;

  // ── All (admin) ──────────────────────────────────────────────
  getAll(): Observable<Service[]> {
    console.log('[GLORY-API] ServicesDataService.getAll()');
    return this.http.get<ApiListResponse<Service>>(this.base).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Services loaded: ${items.length}`)),
      catchError(apiError('getAll'))
    );
  }

  // ── Published (public) ───────────────────────────────────────
  getPublished(): Observable<Service[]> {
    console.log('[GLORY-API] ServicesDataService.getPublished()');
    return this.http.get<ApiListResponse<Service>>(`${this.base}/published`).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Published services: ${items.length}`)),
      catchError(apiError('getPublished'))
    );
  }

  // ── Filter by domain (client-side from published) ────────────
  getByDomain(domain: ServiceDomain): Observable<Service[]> {
    console.log(`[GLORY-API] ServicesDataService.getByDomain("${domain}")`);
    return this.getPublished().pipe(
      map(items => items.filter(s => s.domain === domain)),
      tap(items => console.log(`[GLORY-SERVICE] Services [${domain}]: ${items.length}`))
    );
  }

  // ── Featured (client-side from published) ───────────────────
  getFeatured(): Observable<Service[]> {
    console.log('[GLORY-API] ServicesDataService.getFeatured()');
    return this.getPublished().pipe(
      map(items => items.filter((s: any) => s.featured)),
      tap(items => console.log(`[GLORY-SERVICE] Featured services: ${items.length}`))
    );
  }

  // ── Active (client-side from published) ─────────────────────
  getActive(): Observable<Service[]> {
    console.log('[GLORY-API] ServicesDataService.getActive()');
    return this.getPublished().pipe(
      map(items => items.filter(s => s.status === 'Active')),
      tap(items => console.log(`[GLORY-SERVICE] Active services: ${items.length}`))
    );
  }

  // ── Single by ID ─────────────────────────────────────────────
  getById(id: string | number): Observable<Service> {
    console.log(`[GLORY-API] ServicesDataService.getById(${id})`);
    return this.http.get<ApiResponse<Service>>(`${this.base}/${id}`).pipe(
      map(r => r.data),
      tap(s => console.log(`[GLORY-SERVICE] Service: "${s.title}"`)),
      catchError(apiError('getById'))
    );
  }

  // ── Create ───────────────────────────────────────────────────
  add(payload: Partial<Service>): Observable<Service> {
    console.log('[GLORY-API] ServicesDataService.add()', payload.title);
    return this.http.post<ApiResponse<Service>>(this.base, payload).pipe(
      map(r => r.data),
      tap(s => console.log(`[GLORY-SERVICE] Service created: id=${s.id} "${s.title}"`)),
      catchError(apiError('add'))
    );
  }

  // ── Update ───────────────────────────────────────────────────
  update(id: string | number, changes: Partial<Service>): Observable<Service> {
    console.log(`[GLORY-API] ServicesDataService.update(${id})`);
    return this.http.patch<ApiResponse<Service>>(`${this.base}/${id}`, changes).pipe(
      map(r => r.data),
      tap(s => console.log(`[GLORY-SERVICE] Service updated: id=${s.id}`)),
      catchError(apiError('update'))
    );
  }

  // ── Publish toggle ───────────────────────────────────────────
  togglePublish(id: string | number): Observable<Service> {
    console.log(`[GLORY-API] ServicesDataService.togglePublish(${id})`);
    return this.http.patch<ApiResponse<Service>>(`${this.base}/${id}/publish`, {}).pipe(
      map(r => r.data),
      tap(s => console.log(`[GLORY-SERVICE] Service id=${s.id} isPublished=${(s as any).isPublished}`)),
      catchError(apiError('togglePublish'))
    );
  }

  // ── Delete ───────────────────────────────────────────────────
  delete(id: string | number): Observable<void> {
    console.log(`[GLORY-API] ServicesDataService.delete(${id})`);
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`).pipe(
      map(() => void 0),
      tap(() => console.log(`[GLORY-SERVICE] Service deleted: id=${id}`)),
      catchError(apiError('delete'))
    );
  }
}
