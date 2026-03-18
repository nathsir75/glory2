import { Injectable, inject } from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable }         from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

import { ContactLead, LeadStatus } from '../models/contact-lead.model';
import { ApiResponse, ApiListResponse } from '../models/api-response.model';
import { DEFAULT_API_CONFIG } from './api.config';

function apiError(label: string) {
  return (err: any): never => {
    console.error(`[GLORY-SERVICE] ${label} failed:`, err?.error?.error ?? err.message);
    throw err;
  };
}

@Injectable({ providedIn: 'root' })
export class ContactService {

  private http = inject(HttpClient);
  private base = `${DEFAULT_API_CONFIG.baseUrl}/contact-leads`;

  // ── Submit enquiry (public contact form) ─────────────────────
  submitLead(lead: ContactLead): Observable<ContactLead> {
    console.log('[GLORY-API] ContactService.submitLead()', lead.name);
    return this.http.post<ApiResponse<ContactLead>>(this.base, lead).pipe(
      map(r => r.data),
      tap(l => console.log(`[GLORY-SERVICE] Lead submitted: id=${l.id} "${l.name}"`)),
      catchError(apiError('submitLead'))
    );
  }

  // ── All leads (admin) ────────────────────────────────────────
  getLeads(status?: LeadStatus): Observable<ContactLead[]> {
    console.log('[GLORY-API] ContactService.getLeads()', status ?? 'all');
    const url = status ? `${this.base}?status=${status}` : this.base;
    return this.http.get<ApiListResponse<ContactLead>>(url).pipe(
      map(r => r.data),
      tap(items => console.log(`[GLORY-SERVICE] Leads loaded: ${items.length}`)),
      catchError(apiError('getLeads'))
    );
  }

  // ── Update lead status (admin) ───────────────────────────────
  updateLeadStatus(id: string | number, status: LeadStatus): Observable<ContactLead> {
    console.log(`[GLORY-API] ContactService.updateLeadStatus(${id}, "${status}")`);
    return this.http.patch<ApiResponse<ContactLead>>(`${this.base}/${id}/status`, { status }).pipe(
      map(r => r.data),
      tap(l => console.log(`[GLORY-SERVICE] Lead id=${l.id} status → ${l.status}`)),
      catchError(apiError('updateLeadStatus'))
    );
  }

  // ── Delete lead (admin) ──────────────────────────────────────
  deleteLead(id: string | number): Observable<void> {
    console.log(`[GLORY-API] ContactService.deleteLead(${id})`);
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`).pipe(
      map(() => void 0),
      tap(() => console.log(`[GLORY-SERVICE] Lead deleted: id=${id}`)),
      catchError(apiError('deleteLead'))
    );
  }
}
