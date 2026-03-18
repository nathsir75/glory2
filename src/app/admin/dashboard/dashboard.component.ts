import { Component, OnInit, DestroyRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { GloryDataService, ContactService } from '../../core/services';
import { ContactLead } from '../../core/models';

interface StatCard {
  label:  string;
  value:  number;
  icon:   string;
  route:  string;
  iconBg: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Page Title -->
    <div class="mb-6">
      <h2 class="text-[#1e3a5f] font-bold text-xl">Dashboard</h2>
      <p class="text-gray-400 text-xs mt-0.5">Overview of Glory Enterprises admin data.</p>
    </div>

    <!-- Stat Cards -->
    @if (loading) {
      <div class="text-gray-400 text-sm py-10 text-center">Loading dashboard data...</div>
    } @else {
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        @for (card of statCards; track card.label) {
          <a [routerLink]="card.route"
             class="bg-white rounded-card border border-gray-100 shadow-card hover:shadow-card-hover transition-shadow p-5 flex items-center gap-4 group">
            <div class="w-11 h-11 rounded-lg flex items-center justify-center text-xl shrink-0"
              [class]="card.iconBg">
              {{ card.icon }}
            </div>
            <div class="min-w-0">
              <p class="text-2xl font-bold text-glory-blue leading-none">{{ card.value }}</p>
              <p class="text-xs text-gray-400 mt-1 truncate">{{ card.label }}</p>
            </div>
          </a>
        }
      </div>

      <!-- Recent Leads + Quick Actions -->
      <div class="grid lg:grid-cols-3 gap-6">

        <!-- Recent Leads -->
        <div class="lg:col-span-2 bg-white rounded-card border border-gray-100 shadow-card overflow-hidden">
          <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 class="text-glory-blue font-semibold text-sm">Recent Enquiries</h3>
            <a routerLink="/admin/leads"
               class="text-xs text-glory-gold font-semibold hover:underline">View all →</a>
          </div>
          @if (recentLeads.length === 0) {
            <div class="px-5 py-10 text-center">
              <p class="text-gray-400 text-xs">No enquiries yet.</p>
              <p class="text-gray-300 text-[10px] mt-1">They will appear here after contact form submissions.</p>
            </div>
          } @else {
            <div class="divide-y divide-gray-50">
              @for (lead of recentLeads; track lead.id) {
                <div class="px-5 py-3 flex items-center justify-between gap-4">
                  <div class="min-w-0">
                    <p class="text-glory-blue font-semibold text-xs truncate">{{ lead.name }}</p>
                    <p class="text-gray-400 text-[10px] truncate">{{ lead.enquiryType }}</p>
                  </div>
                  <span class="badge shrink-0" [class]="leadStatusClass(lead.status ?? 'New')">
                    {{ lead.status ?? 'New' }}
                  </span>
                </div>
              }
            </div>
          }
        </div>

        <!-- Quick Actions -->
        <div class="bg-white rounded-card border border-gray-100 shadow-card overflow-hidden">
          <div class="px-5 py-4 border-b border-gray-100">
            <h3 class="text-glory-blue font-semibold text-sm">Quick Actions</h3>
          </div>
          <div class="flex flex-col divide-y divide-gray-50">
            @for (action of quickActions; track action.label) {
              <a [routerLink]="action.route"
                 class="flex items-center gap-3 px-5 py-3.5 hover:bg-glory-light transition-colors group">
                <span class="text-base w-7 text-center shrink-0">{{ action.icon }}</span>
                <div class="min-w-0">
                  <p class="text-glory-blue text-xs font-semibold group-hover:text-glory-gold transition-colors">{{ action.label }}</p>
                  <p class="text-gray-400 text-[10px] truncate">{{ action.desc }}</p>
                </div>
              </a>
            }
          </div>
        </div>

      </div>
    }
  `
})
export class DashboardComponent implements OnInit {

  private dataSvc     = inject(GloryDataService);
  private contactSvc  = inject(ContactService);
  private destroyRef  = inject(DestroyRef);

  loading    = true;
  statCards: StatCard[] = [];
  recentLeads: ContactLead[] = [];

  quickActions = [
    { icon: '🎓', label: 'Manage Services',  desc: 'View and edit service listings',  route: '/admin/services' },
    { icon: '⚡', label: 'Manage Projects',  desc: 'View and edit project entries',   route: '/admin/projects' },
    { icon: '📬', label: 'View Leads',       desc: 'Review contact enquiries',        route: '/admin/leads' },
    { icon: '⚙️', label: 'Settings',         desc: 'App configuration and info',      route: '/admin/settings' }
  ];

  ngOnInit(): void {
    console.log('[GLORY-ADMIN] DashboardComponent loaded.');

    forkJoin({
        services:     this.dataSvc.getServices(),
        projects:     this.dataSvc.getProjects(),
        clients:      this.dataSvc.getClients(),
        associations: this.dataSvc.getAssociations()
      }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: ({ services, projects, clients, associations }) => {
          this.statCards = [
            { label: 'Services',     value: services.length,     icon: '🎓', route: '/admin/services', iconBg: 'bg-blue-50' },
            { label: 'Projects',     value: projects.length,     icon: '⚡', route: '/admin/projects', iconBg: 'bg-green-50' },
            { label: 'Clients',      value: clients.length,      icon: '🏢', route: '/admin/leads',    iconBg: 'bg-purple-50' },
            { label: 'Associations', value: associations.length, icon: '🤝', route: '/admin/settings', iconBg: 'bg-amber-50' }
          ];
          this.loading = false;
          console.log('[GLORY-ADMIN] Dashboard stats loaded —',
            `Services:${services.length} Projects:${projects.length} Clients:${clients.length}`);
        },
        error: (err) => {
          console.error('[GLORY-ADMIN] Dashboard data load error:', err);
          this.loading = false;
        }
      });

    this.contactSvc.getLeads().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(leads => {
        this.recentLeads = leads.slice(-5).reverse();
        console.log('[GLORY-ADMIN] Recent leads loaded:', this.recentLeads.length);
      });
  }

  leadStatusClass(status: string): string {
    const map: Record<string, string> = {
      'New':         'bg-blue-100 text-blue-600',
      'Contacted':   'bg-yellow-100 text-yellow-600',
      'In Progress': 'bg-purple-100 text-purple-600',
      'Closed':      'bg-green-100 text-green-600'
    };
    return map[status] ?? 'bg-gray-100 text-gray-500';
  }

}
