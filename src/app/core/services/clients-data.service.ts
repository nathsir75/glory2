import { Injectable, inject } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable }         from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

import { Client, Association, Testimonial, ClientSector } from '../models/client.model';
import { ApiResponse, ApiListResponse } from '../models/api-response.model';
import { DEFAULT_API_CONFIG } from './api.config';

function apiError(label: string) {
  return (err: any): never => {
    console.error(`[GLORY-SERVICE] ${label} failed:`, err?.error?.error ?? err.message);
    throw err;
  };
}

@Injectable({ providedIn: 'root' })
export class ClientsDataService {

  private http      = inject(HttpClient);
  private baseUrl   = DEFAULT_API_CONFIG.baseUrl;
  private clientBase = `${this.baseUrl}/clients`;
  private assocBase  = `${this.baseUrl}/associations`;

  // ── All clients (admin) ──────────────────────────────────────
  getAllClients(): Observable<Client[]> {
    console.log('[GLORY-API] ClientsDataService.getAllClients()');
    return this.http.get<ApiListResponse<Client>>(this.clientBase).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Clients loaded: ${items.length}`)),
      catchError(apiError('getAllClients'))
    );
  }

  // ── Published clients (public) ───────────────────────────────
  getPublishedClients(): Observable<Client[]> {
    console.log('[GLORY-API] ClientsDataService.getPublishedClients()');
    return this.http.get<ApiListResponse<Client>>(`${this.clientBase}/published`).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Published clients: ${items.length}`)),
      catchError(apiError('getPublishedClients'))
    );
  }

  // ── Featured clients (client-side) ──────────────────────────
  getFeaturedClients(): Observable<Client[]> {
    console.log('[GLORY-API] ClientsDataService.getFeaturedClients()');
    return this.getPublishedClients().pipe(
      map(items => items.filter((c: any) => c.featured)),
      tap(items => console.log(`[GLORY-SERVICE] Featured clients: ${items.length}`))
    );
  }

  // ── Filter by sector (client-side) ──────────────────────────
  getClientsBySector(sector: ClientSector): Observable<Client[]> {
    console.log(`[GLORY-API] ClientsDataService.getClientsBySector("${sector}")`);
    return this.getPublishedClients().pipe(
      map(items => items.filter(c => c.sector === sector)),
      tap(items => console.log(`[GLORY-SERVICE] Clients [${sector}]: ${items.length}`))
    );
  }

  // ── Testimonials (client-side from featured) ─────────────────
  getTestimonials(): Observable<Testimonial[]> {
    console.log('[GLORY-API] ClientsDataService.getTestimonials()');
    return this.getFeaturedClients().pipe(
      map(items => items
        .filter((c: any) => c.testimonial)
        .map((c: any) => c.testimonial as Testimonial)
      ),
      tap(items => console.log(`[GLORY-SERVICE] Testimonials: ${items.length}`))
    );
  }

  // ── Create client ────────────────────────────────────────────
  addClient(payload: Partial<Client>): Observable<Client> {
    console.log('[GLORY-API] ClientsDataService.addClient()', payload.name);
    return this.http.post<ApiResponse<Client>>(this.clientBase, payload).pipe(
      map(r => r.data),
      tap(c => console.log(`[GLORY-SERVICE] Client created: id=${c.id} "${c.name}"`)),
      catchError(apiError('addClient'))
    );
  }

  // ── Update client ────────────────────────────────────────────
  updateClient(id: string | number, changes: Partial<Client>): Observable<Client> {
    console.log(`[GLORY-API] ClientsDataService.updateClient(${id})`);
    return this.http.patch<ApiResponse<Client>>(`${this.clientBase}/${id}`, changes).pipe(
      map(r => r.data),
      tap(c => console.log(`[GLORY-SERVICE] Client updated: id=${c.id}`)),
      catchError(apiError('updateClient'))
    );
  }

  // ── Toggle publish client ────────────────────────────────────
  togglePublishClient(id: string | number): Observable<Client> {
    console.log(`[GLORY-API] ClientsDataService.togglePublishClient(${id})`);
    return this.http.patch<ApiResponse<Client>>(`${this.clientBase}/${id}/publish`, {}).pipe(
      map(r => r.data),
      tap(c => console.log(`[GLORY-SERVICE] Client id=${c.id} isPublished=${(c as any).isPublished}`)),
      catchError(apiError('togglePublishClient'))
    );
  }

  // ── Delete client ────────────────────────────────────────────
  deleteClient(id: string | number): Observable<void> {
    console.log(`[GLORY-API] ClientsDataService.deleteClient(${id})`);
    return this.http.delete<ApiResponse<null>>(`${this.clientBase}/${id}`).pipe(
      map(() => void 0),
      tap(() => console.log(`[GLORY-SERVICE] Client deleted: id=${id}`)),
      catchError(apiError('deleteClient'))
    );
  }

  // ── All associations (admin) ─────────────────────────────────
  getAllAssociations(): Observable<Association[]> {
    console.log('[GLORY-API] ClientsDataService.getAllAssociations()');
    return this.http.get<ApiListResponse<Association>>(this.assocBase).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Associations loaded: ${items.length}`)),
      catchError(apiError('getAllAssociations'))
    );
  }

  // ── Published associations (public) ─────────────────────────
  getPublishedAssociations(): Observable<Association[]> {
    console.log('[GLORY-API] ClientsDataService.getPublishedAssociations()');
    return this.http.get<ApiListResponse<Association>>(`${this.assocBase}/published`).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Published associations: ${items.length}`)),
      catchError(apiError('getPublishedAssociations'))
    );
  }

  // ── Create association ───────────────────────────────────────
  addAssociation(payload: Partial<Association>): Observable<Association> {
    console.log('[GLORY-API] ClientsDataService.addAssociation()', payload.name);
    return this.http.post<ApiResponse<Association>>(this.assocBase, payload).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Association created: id=${a.id} "${a.name}"`)),
      catchError(apiError('addAssociation'))
    );
  }

  // ── Update association ───────────────────────────────────────
  updateAssociation(id: string | number, changes: Partial<Association>): Observable<Association> {
    console.log(`[GLORY-API] ClientsDataService.updateAssociation(${id})`);
    return this.http.patch<ApiResponse<Association>>(`${this.assocBase}/${id}`, changes).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Association updated: id=${a.id}`)),
      catchError(apiError('updateAssociation'))
    );
  }

  // ── Toggle publish association ───────────────────────────────
  togglePublishAssociation(id: string | number): Observable<Association> {
    console.log(`[GLORY-API] ClientsDataService.togglePublishAssociation(${id})`);
    return this.http.patch<ApiResponse<Association>>(`${this.assocBase}/${id}/publish`, {}).pipe(
      map(r => r.data),
      tap(a => console.log(`[GLORY-SERVICE] Association id=${a.id} isPublished=${(a as any).isPublished}`)),
      catchError(apiError('togglePublishAssociation'))
    );
  }

  // ── Delete association ───────────────────────────────────────
  deleteAssociation(id: string | number): Observable<void> {
    console.log(`[GLORY-API] ClientsDataService.deleteAssociation(${id})`);
    return this.http.delete<ApiResponse<null>>(`${this.assocBase}/${id}`).pipe(
      map(() => void 0),
      tap(() => console.log(`[GLORY-SERVICE] Association deleted: id=${id}`)),
      catchError(apiError('deleteAssociation'))
    );
  }
}
