import { Injectable, inject } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable }         from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

import { Project, ProjectCategory, ProjectStatus } from '../models/project.model';
import { ApiResponse, ApiListResponse } from '../models/api-response.model';
import { DEFAULT_API_CONFIG } from './api.config';

function apiError(label: string) {
  return (err: any): never => {
    console.error(`[GLORY-SERVICE] ${label} failed:`, err?.error?.error ?? err.message);
    throw err;
  };
}

@Injectable({ providedIn: 'root' })
export class ProjectsDataService {

  private http = inject(HttpClient);
  private base = `${DEFAULT_API_CONFIG.baseUrl}/projects`;

  // ── All (admin) ──────────────────────────────────────────────
  getAll(): Observable<Project[]> {
    console.log('[GLORY-API] ProjectsDataService.getAll()');
    return this.http.get<ApiListResponse<Project>>(this.base).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Projects loaded: ${items.length}`)),
      catchError(apiError('getAll'))
    );
  }

  // ── Published (public) ───────────────────────────────────────
  getPublished(): Observable<Project[]> {
    console.log('[GLORY-API] ProjectsDataService.getPublished()');
    return this.http.get<ApiListResponse<Project>>(`${this.base}/published`).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Published projects: ${items.length}`)),
      catchError(apiError('getPublished'))
    );
  }

  // ── Filter by category (client-side) ────────────────────────
  getByCategory(category: ProjectCategory): Observable<Project[]> {
    console.log(`[GLORY-API] ProjectsDataService.getByCategory("${category}")`);
    return this.getPublished().pipe(
      map(items => items.filter(p => p.category === category)),
      tap(items => console.log(`[GLORY-SERVICE] Projects [${category}]: ${items.length}`))
    );
  }

  // ── Filter by status (client-side) ──────────────────────────
  getByStatus(status: ProjectStatus): Observable<Project[]> {
    console.log(`[GLORY-API] ProjectsDataService.getByStatus("${status}")`);
    return this.getPublished().pipe(
      map(items => items.filter(p => p.status === status)),
      tap(items => console.log(`[GLORY-SERVICE] Projects [${status}]: ${items.length}`))
    );
  }

  // ── Featured (client-side) ───────────────────────────────────
  getFeatured(): Observable<Project[]> {
    console.log('[GLORY-API] ProjectsDataService.getFeatured()');
    return this.getPublished().pipe(
      map(items => items.filter((p: any) => p.featured)),
      tap(items => console.log(`[GLORY-SERVICE] Featured projects: ${items.length}`))
    );
  }

  // ── Single by ID ─────────────────────────────────────────────
  getById(id: string | number): Observable<Project> {
    console.log(`[GLORY-API] ProjectsDataService.getById(${id})`);
    return this.http.get<ApiResponse<Project>>(`${this.base}/${id}`).pipe(
      map(r => r.data),
      tap(p => console.log(`[GLORY-SERVICE] Project: "${p.title}"`)),
      catchError(apiError('getById'))
    );
  }

  // ── Create ───────────────────────────────────────────────────
  add(payload: Partial<Project>): Observable<Project> {
    console.log('[GLORY-API] ProjectsDataService.add()', payload.title);
    return this.http.post<ApiResponse<Project>>(this.base, payload).pipe(
      map(r => r.data),
      tap(p => console.log(`[GLORY-SERVICE] Project created: id=${p.id} "${p.title}"`)),
      catchError(apiError('add'))
    );
  }

  // ── Update ───────────────────────────────────────────────────
  update(id: string | number, changes: Partial<Project>): Observable<Project> {
    console.log(`[GLORY-API] ProjectsDataService.update(${id})`);
    return this.http.patch<ApiResponse<Project>>(`${this.base}/${id}`, changes).pipe(
      map(r => r.data),
      tap(p => console.log(`[GLORY-SERVICE] Project updated: id=${p.id}`)),
      catchError(apiError('update'))
    );
  }

  // ── Publish toggle ───────────────────────────────────────────
  togglePublish(id: string | number): Observable<Project> {
    console.log(`[GLORY-API] ProjectsDataService.togglePublish(${id})`);
    return this.http.patch<ApiResponse<Project>>(`${this.base}/${id}/publish`, {}).pipe(
      map(r => r.data),
      tap(p => console.log(`[GLORY-SERVICE] Project id=${p.id} isPublished=${(p as any).isPublished}`)),
      catchError(apiError('togglePublish'))
    );
  }

  // ── Delete ───────────────────────────────────────────────────
  delete(id: string | number): Observable<void> {
    console.log(`[GLORY-API] ProjectsDataService.delete(${id})`);
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`).pipe(
      map(() => void 0),
      tap(() => console.log(`[GLORY-SERVICE] Project deleted: id=${id}`)),
      catchError(apiError('delete'))
    );
  }
}
