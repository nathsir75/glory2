import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

// ─────────────────────────────────────────────────────────────
// Route structure
//
//  /                        → PublicLayoutComponent (shell)
//    ''                     → HomeComponent
//    about                  → AboutComponent
//    services               → ServicesComponent
//    projects               → ProjectsComponent
//    activities             → ActivitiesComponent
//    news                   → NewsComponent
//    gallery                → GalleryComponent
//    awards                 → AwardsComponent
//    clients                → ClientsComponent
//    contact                → ContactComponent
//
//  /admin                   → redirectTo: /admin/login  (pathMatch: full)
//  /admin/login             → LoginComponent  (no layout shell)
//
//  /admin                   → AdminLayoutComponent (shell)  ← guarded
//    ''                     → redirectTo: dashboard
//    dashboard | services | projects | activities | news |
//    gallery | awards | clients | leads | settings
//
//  **                       → redirectTo: ''
//
// Public routes and admin child routes share the same path segments
// (e.g. /activities vs /admin/activities) — no conflict because they
// live under different parent route nodes.
// ─────────────────────────────────────────────────────────────

export const routes: Routes = [

  // ── Public site (navbar + footer shell) ─────────────────────
  {
    path: '',
    loadComponent: () =>
      import('./layout/public-layout/public-layout.component').then(m => m.PublicLayoutComponent),
    children: [
      {
        path: '',
        title: 'Corporate IT Training, Consulting & EV Solutions',
        loadComponent: () =>
          import('./public/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'about',
        title: 'About Us',
        loadComponent: () =>
          import('./public/about/about.component').then(m => m.AboutComponent)
      },
      {
        path: 'services',
        title: 'Services',
        loadComponent: () =>
          import('./public/services/services.component').then(m => m.ServicesComponent)
      },
      {
        path: 'projects',
        title: 'Projects',
        loadComponent: () =>
          import('./public/projects/projects.component').then(m => m.ProjectsComponent)
      },
      {
        path: 'activities',
        title: 'Activities',
        loadComponent: () =>
          import('./public/activities/activities.component').then(m => m.ActivitiesComponent)
      },
      {
        path: 'news',
        title: 'News & Announcements',
        loadComponent: () =>
          import('./public/news/news.component').then(m => m.NewsComponent)
      },
      {
        path: 'gallery',
        title: 'Gallery',
        loadComponent: () =>
          import('./public/gallery/gallery.component').then(m => m.GalleryComponent)
      },
      {
        path: 'awards',
        title: 'Awards & Certifications',
        loadComponent: () =>
          import('./public/awards/awards.component').then(m => m.AwardsComponent)
      },
      {
        path: 'clients',
        title: 'Clients & Associations',
        loadComponent: () =>
          import('./public/clients/clients.component').then(m => m.ClientsComponent)
      },
      {
        path: 'contact',
        title: 'Contact Us',
        loadComponent: () =>
          import('./public/contact/contact.component').then(m => m.ContactComponent)
      }
    ]
  },

  // ── Admin login (no layout shell) ───────────────────────────
  // Canonical login URL is /admin/login.
  // /admin alone redirects here so old links still work.
  {
    path: 'admin',
    redirectTo: '/admin/login',
    pathMatch: 'full'
  },
  {
    path: 'admin/login',
    title: 'Admin Login',
    loadComponent: () =>
      import('./admin/login/login.component').then(m => m.LoginComponent)
  },

  // ── Admin area (sidebar layout shell) ───────────────────────
  // canActivate  — guards a direct hit to /admin/* via URL bar
  // canActivateChild — guards every child navigation within the shell
  {
    path: 'admin',
    loadComponent: () =>
      import('./layout/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    canActivate:      [authGuard],
    canActivateChild: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        title: 'Dashboard — Glory Admin',
        loadComponent: () =>
          import('./admin/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'services',
        title: 'Services — Glory Admin',
        loadComponent: () =>
          import('./admin/services/admin-services.component').then(m => m.AdminServicesComponent)
      },
      {
        path: 'projects',
        title: 'Projects — Glory Admin',
        loadComponent: () =>
          import('./admin/projects/admin-projects.component').then(m => m.AdminProjectsComponent)
      },
      {
        path: 'activities',
        title: 'Activities — Glory Admin',
        loadComponent: () =>
          import('./admin/activities/admin-activities.component').then(m => m.AdminActivitiesComponent)
      },
      {
        path: 'news',
        title: 'News — Glory Admin',
        loadComponent: () =>
          import('./admin/news/admin-news.component').then(m => m.AdminNewsComponent)
      },
      {
        path: 'gallery',
        title: 'Gallery — Glory Admin',
        loadComponent: () =>
          import('./admin/gallery/admin-gallery.component').then(m => m.AdminGalleryComponent)
      },
      {
        path: 'awards',
        title: 'Awards — Glory Admin',
        loadComponent: () =>
          import('./admin/awards/admin-awards.component').then(m => m.AdminAwardsComponent)
      },
      {
        path: 'clients',
        title: 'Clients — Glory Admin',
        loadComponent: () =>
          import('./admin/clients/admin-clients.component').then(m => m.AdminClientsComponent)
      },
      {
        path: 'leads',
        title: 'Leads — Glory Admin',
        loadComponent: () =>
          import('./admin/leads/admin-leads.component').then(m => m.AdminLeadsComponent)
      },
      {
        path: 'settings',
        title: 'Settings — Glory Admin',
        loadComponent: () =>
          import('./admin/settings/admin-settings.component').then(m => m.AdminSettingsComponent)
      }
    ]
  },

  // ── Fallback ─────────────────────────────────────────────────
  { path: '**', redirectTo: '' }
];
