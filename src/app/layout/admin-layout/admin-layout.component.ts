import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { NgClass } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../core/services';

interface NavItem {
  label: string;
  route: string;
  icon:  string;
}

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgClass],
  template: `
    <div class="min-h-screen flex bg-gray-100">

      <!-- ── Sidebar ─────────────────────────────────────────── -->
      <aside class="bg-[#1e3a5f] text-white flex flex-col shrink-0 transition-all duration-300"
        [ngClass]="sidebarOpen() ? 'w-56' : 'w-16'">

        <!-- Sidebar header -->
        <div class="flex items-center h-16 border-b border-white/10 shrink-0 px-3 gap-2">
          @if (sidebarOpen()) {
            <span class="text-[#f5a623] font-bold text-sm tracking-wide whitespace-nowrap flex-1">
              Glory Admin
            </span>
          }
          <button (click)="toggleSidebar()"
            class="text-white hover:text-[#f5a623] transition-colors ml-auto shrink-0"
            aria-label="Toggle sidebar">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>

        <!-- Nav items -->
        <nav class="flex flex-col gap-0.5 mt-3 px-2 flex-1">
          @for (item of navItems; track item.route) {
            <a [routerLink]="item.route"
               routerLinkActive="bg-[#f5a623] !text-[#1e3a5f]"
               class="flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium hover:bg-white/10 transition-colors text-white"
               [title]="!sidebarOpen() ? item.label : ''">
              <span class="text-base shrink-0">{{ item.icon }}</span>
              @if (sidebarOpen()) {
                <span class="whitespace-nowrap">{{ item.label }}</span>
              }
            </a>
          }
        </nav>

        <!-- Logout -->
        <div class="px-2 pb-4 border-t border-white/10 pt-3">
          <button (click)="logout()"
            class="w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium text-red-300 hover:bg-red-500/20 transition-colors"
            [title]="!sidebarOpen() ? 'Logout' : ''">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            @if (sidebarOpen()) { <span>Logout</span> }
          </button>
        </div>
      </aside>

      <!-- ── Main area ───────────────────────────────────────── -->
      <div class="flex-1 flex flex-col min-w-0">

        <!-- Topbar -->
        <header class="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shrink-0 shadow-sm">
          <span class="text-[#1e3a5f] font-semibold text-sm">{{ currentPageLabel() }}</span>
          <div class="flex items-center gap-3">
            <a routerLink="/" target="_blank"
               class="text-xs text-gray-400 hover:text-[#1e3a5f] transition-colors">
              ↗ View Site
            </a>
            <div class="flex items-center gap-2">
              @if (auth.currentUser()) {
                <span class="text-xs text-gray-400 hidden sm:block">{{ auth.currentUser()!.email }}</span>
              }
              <div class="w-8 h-8 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white text-xs font-bold">
                {{ userInitial() }}
              </div>
            </div>
          </div>
        </header>

        <!-- Page content -->
        <main class="flex-1 p-6 overflow-auto">
          <router-outlet />
        </main>
      </div>
    </div>
  `
})
export class AdminLayoutComponent implements OnInit {

  auth   = inject(AuthService);
  private router = inject(Router);

  sidebarOpen      = signal(true);
  currentPageLabel = signal('Dashboard');

  userInitial(): string {
    const user = this.auth.currentUser();
    if (!user) return 'A';
    return user.name?.charAt(0).toUpperCase() ?? user.email.charAt(0).toUpperCase();
  }

  // Subscription tied to component lifetime — no manual unsubscribe
  private destroyed$ = takeUntilDestroyed();

  navItems: NavItem[] = [
    { label: 'Dashboard',   route: '/admin/dashboard',   icon: '🏠' },
    { label: 'Services',    route: '/admin/services',    icon: '🎓' },
    { label: 'Projects',    route: '/admin/projects',    icon: '⚡' },
    { label: 'Activities',  route: '/admin/activities',  icon: '📅' },
    { label: 'News',        route: '/admin/news',        icon: '📰' },
    { label: 'Gallery',     route: '/admin/gallery',     icon: '🖼️' },
    { label: 'Awards',      route: '/admin/awards',      icon: '🏆' },
    { label: 'Clients',     route: '/admin/clients',     icon: '🏢' },
    { label: 'Leads',       route: '/admin/leads',       icon: '📬' },
    { label: 'Settings',    route: '/admin/settings',    icon: '⚙️' }
  ];

  ngOnInit(): void {
    console.log('[GLORY-ADMIN] AdminLayoutComponent initialised.');

    // Set initial topbar label from current URL
    const initial = this.navItems.find(n => this.router.url.startsWith(n.route));
    if (initial) this.currentPageLabel.set(initial.label);

    // Update topbar label on every admin navigation
    this.router.events
      .pipe(
        filter(e => e instanceof NavigationEnd),
        this.destroyed$
      )
      .subscribe((e) => {
        const url   = (e as NavigationEnd).urlAfterRedirects;
        const match = this.navItems.find(n => url.startsWith(n.route));
        if (match) this.currentPageLabel.set(match.label);
        console.log(`[GLORY-ROUTE] Admin navigated to: ${url}`);
      });
  }

  toggleSidebar(): void {
    this.sidebarOpen.update(v => !v);
    console.log(`[GLORY-ADMIN] Sidebar ${this.sidebarOpen() ? 'expanded' : 'collapsed'}.`);
  }

  logout(): void {
    console.log('[GLORY-ADMIN] Logout triggered from layout.');
    this.auth.logout();
    // Layout owns the post-logout navigation — service does not.
    this.router.navigate(['/admin/login']);
  }
}
