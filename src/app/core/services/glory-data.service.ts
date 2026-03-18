import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

import { AppSetting }          from '../models/app-setting.model';
import { Service, ServiceDomain }           from '../models/service.model';
import { Project, ProjectCategory, ProjectStatus } from '../models/project.model';
import { Client, Association, Testimonial } from '../models/client.model';

import { ServicesDataService }  from './services-data.service';
import { ProjectsDataService }  from './projects-data.service';
import { ClientsDataService }   from './clients-data.service';
import { DEFAULT_API_CONFIG }   from './api.config';

// ─────────────────────────────────────────────────────────────
// GloryDataService  — Facade
// Single injection point for components that need cross-domain
// data. Delegates to focused domain services internally.
// Also owns AppSettings (no dedicated service needed).
// ─────────────────────────────────────────────────────────────

const APP_SETTINGS: AppSetting = {
  companyName: 'Glory Enterprises',
  tagline:     'Engineering Skills. Powering the Future of India.',
  domain:      'gloryent.in',
  logoText:    'Glory Enterprises',
  contact: {
    email:   'info@gloryent.in',
    address: 'Delhi | Navi Mumbai',
    city:    'Delhi | Navi Mumbai',
    state:   'India',
    country: 'India',
    website: 'https://gloryent.in'
  },
  social: { linkedin: '', twitter: '', youtube: '' },
  businessHours: {
    weekdays: '9:00 AM – 6:00 PM',
    saturday: '10:00 AM – 2:00 PM',
    sunday:   'Closed'
  },
  features: {
    showProjects:       true,
    showClients:        true,
    showAdminLink:      true,
    enableContactForm:  true,
    enableEVSection:    true,
    enableSolarSection: false
  }
};

@Injectable({ providedIn: 'root' })
export class GloryDataService {

  private cfg = DEFAULT_API_CONFIG;

  constructor(
    private svcData:     ServicesDataService,
    private projectData: ProjectsDataService,
    private clientData:  ClientsDataService
  ) {
    console.log('[GLORY-SERVICE] GloryDataService (facade) initialised. mock:', this.cfg.useMock);
  }

  // ── App Settings ────────────────────────────────────────────
  getAppSettings(): Observable<AppSetting> {
    console.log('[GLORY-API] GloryDataService.getAppSettings()');
    return of(APP_SETTINGS).pipe(
      delay(this.cfg.simulatedDelayMs),
      tap(s => console.log(`[GLORY-SERVICE] AppSettings: ${s.companyName} | ${s.domain}`))
    );
  }

  updateSettings(changes: Partial<AppSetting>): Observable<AppSetting> {
    console.log('[GLORY-API] GloryDataService.updateSettings()');
    Object.assign(APP_SETTINGS, changes);
    return of({ ...APP_SETTINGS }).pipe(
      delay(this.cfg.simulatedDelayMs),
      tap(s => console.log('[GLORY-SERVICE] AppSettings saved:', s.companyName))
    );
  }

  // ── Services (delegates) ────────────────────────────────────
  getServices():                              Observable<Service[]>            { return this.svcData.getAll(); }
  getServicesByDomain(d: ServiceDomain):      Observable<Service[]>            { return this.svcData.getByDomain(d); }
  getFeaturedServices():                      Observable<Service[]>            { return this.svcData.getFeatured(); }

  // ── Projects (delegates) ────────────────────────────────────
  getProjects():                              Observable<Project[]>            { return this.projectData.getAll(); }
  getProjectsByCategory(c: ProjectCategory): Observable<Project[]>            { return this.projectData.getByCategory(c); }
  getProjectsByStatus(s: ProjectStatus):     Observable<Project[]>            { return this.projectData.getByStatus(s); }
  getFeaturedProjects():                      Observable<Project[]>            { return this.projectData.getFeatured(); }

  // ── Clients & Associations (delegates) ──────────────────────
  getClients():                               Observable<Client[]>             { return this.clientData.getAllClients(); }
  getFeaturedClients():                       Observable<Client[]>             { return this.clientData.getFeaturedClients(); }
  getAssociations():                          Observable<Association[]>        { return this.clientData.getAllAssociations(); }
  getTestimonials():                          Observable<Testimonial[]>        { return this.clientData.getTestimonials(); }
}
