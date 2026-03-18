import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Service, ServiceDomain, ServiceStatus, DeliveryMode } from '../../core/models';
import { ServicesDataService } from '../../core/services';

@Component({
  selector: 'app-admin-services',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <!-- Header -->
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h2 class="text-[#1e3a5f] font-bold text-xl">Manage Services</h2>
        <p class="text-gray-400 text-xs mt-0.5">{{ services.length }} services across 3 domains.</p>
      </div>
      <button (click)="openAdd()"
        class="bg-[#1e3a5f] text-white text-xs font-semibold px-4 py-2 rounded hover:bg-[#162d4a] transition-colors">
        + Add Service
      </button>
    </div>

    @if (loading) {
      <div class="text-gray-400 text-sm py-10 text-center">Loading services...</div>
    } @else {
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-[#f0f4f8] text-[#1e3a5f]">
            <tr>
              <th class="text-left px-5 py-3 text-xs font-semibold">Service</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden md:table-cell">Domain</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden lg:table-cell">Delivery</th>
              <th class="text-left px-5 py-3 text-xs font-semibold">Status</th>
              <th class="text-left px-5 py-3 text-xs font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            @for (svc of services; track svc.id) {
              <tr class="hover:bg-[#f0f4f8]/50 transition-colors">
                <td class="px-5 py-3">
                  <div class="flex items-center gap-2">
                    <span class="text-base">{{ svc.icon }}</span>
                    <span class="text-[#1e3a5f] font-medium text-xs">{{ svc.title }}</span>
                  </div>
                </td>
                <td class="px-5 py-3 hidden md:table-cell">
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full" [class]="domainClass(svc.domain)">
                    {{ svc.domain }}
                  </span>
                </td>
                <td class="px-5 py-3 hidden lg:table-cell">
                  <span class="text-xs text-gray-500">{{ svc.deliveryModes.join(', ') }}</span>
                </td>
                <td class="px-5 py-3">
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    [class]="svc.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'">
                    {{ svc.status }}
                  </span>
                </td>
                <td class="px-5 py-3">
                  <div class="flex gap-3">
                    <button (click)="openEdit(svc)"
                      class="text-[10px] font-semibold text-[#1e3a5f] hover:text-[#f5a623] transition-colors">Edit</button>
                    <button (click)="confirmDelete(svc)"
                      class="text-[10px] font-semibold text-red-400 hover:text-red-600 transition-colors">Delete</button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }

    <!-- Slide-over panel -->
    @if (panelOpen) {
      <div class="fixed inset-0 z-40 flex">
        <div class="flex-1 bg-black/30" (click)="closePanel()"></div>
        <div class="w-full max-w-md bg-white shadow-xl flex flex-col">

          <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 class="text-[#1e3a5f] font-bold text-sm">{{ editTarget ? 'Edit Service' : 'Add Service' }}</h3>
            <button (click)="closePanel()" class="text-gray-400 hover:text-gray-600 text-lg leading-none">&times;</button>
          </div>

          <form [formGroup]="form" (ngSubmit)="onSave()" class="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Icon (emoji)</label>
                <input formControlName="icon" type="text" maxlength="4"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Domain</label>
                <select formControlName="domain"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white">
                  @for (d of domains; track d) { <option [value]="d">{{ d }}</option> }
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Title</label>
              <input formControlName="title" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              @if (f['title'].touched && f['title'].invalid) {
                <p class="text-red-500 text-xs mt-1">Title is required.</p>
              }
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Description</label>
              <textarea formControlName="desc" rows="3"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] resize-none"></textarea>
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-2">Delivery Modes</label>
              <div class="flex gap-3">
                @for (mode of allModes; track mode) {
                  <label class="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer">
                    <input type="checkbox" [checked]="hasMode(mode)" (change)="toggleMode(mode)"
                      class="accent-[#1e3a5f]" />
                    {{ mode }}
                  </label>
                }
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Status</label>
                <select formControlName="status"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white">
                  <option value="Active">Active</option>
                  <option value="Coming Soon">Coming Soon</option>
                </select>
              </div>
              <div class="flex items-end pb-2">
                <label class="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                  <input formControlName="featured" type="checkbox" class="accent-[#1e3a5f]" />
                  Featured
                </label>
              </div>
            </div>

            @if (saveError) {
              <p class="text-red-500 text-xs">{{ saveError }}</p>
            }

          </form>

          <div class="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
            <button (click)="closePanel()"
              class="text-xs font-semibold text-gray-500 hover:text-gray-700 px-4 py-2 rounded border border-gray-200 transition-colors">
              Cancel
            </button>
            <button (click)="onSave()" [disabled]="saving"
              class="text-xs font-semibold bg-[#1e3a5f] text-white px-5 py-2 rounded hover:bg-[#162d4a] transition-colors disabled:opacity-50">
              {{ saving ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </div>
      </div>
    }

    <!-- Delete confirm -->
    @if (deleteTarget) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
        <div class="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm mx-4">
          <p class="text-[#1e3a5f] font-semibold text-sm mb-1">Delete Service?</p>
          <p class="text-gray-500 text-xs mb-5">
            "<span class="font-medium">{{ deleteTarget.title }}</span>" will be permanently removed.
          </p>
          <div class="flex justify-end gap-3">
            <button (click)="deleteTarget = null"
              class="text-xs font-semibold text-gray-500 px-4 py-2 rounded border border-gray-200 hover:text-gray-700 transition-colors">
              Cancel
            </button>
            <button (click)="onDelete()" [disabled]="saving"
              class="text-xs font-semibold bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors disabled:opacity-50">
              {{ saving ? 'Deleting...' : 'Delete' }}
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class AdminServicesComponent implements OnInit, OnDestroy {

  private svcData = inject(ServicesDataService);
  private fb      = inject(FormBuilder);
  private sub     = new Subscription();

  loading     = true;
  saving      = false;
  panelOpen   = false;
  saveError   = '';
  services: Service[]  = [];
  editTarget: Service | null = null;
  deleteTarget: Service | null = null;

  selectedModes: DeliveryMode[] = [];
  domains: ServiceDomain[]  = ['IT Training', 'Consulting', 'EV & Energy'];
  allModes: DeliveryMode[]  = ['On-Site', 'Online', 'Hybrid'];

  form = this.fb.group({
    icon:     ['⚙️'],
    domain:   ['IT Training' as ServiceDomain, Validators.required],
    title:    ['', Validators.required],
    desc:     [''],
    status:   ['Active' as ServiceStatus],
    featured: [false]
  });

  get f() { return this.form.controls; }

  ngOnInit(): void {
    console.log('[GLORY-ADMIN] AdminServicesComponent init.');
    this.load();
  }

  private load(): void {
    this.sub.add(
      this.svcData.getAll().subscribe({
        next: (data) => {
          this.services = data;
          this.loading  = false;
          console.log('[GLORY-SERVICE] Services fetched:', data.length);
        },
        error: (err) => { console.error('[GLORY-ADMIN] Load error:', err); this.loading = false; }
      })
    );
  }

  openAdd(): void {
    this.editTarget = null;
    this.selectedModes = ['On-Site'];
    this.form.reset({ icon: '⚙️', domain: 'IT Training', title: '', desc: '', status: 'Active', featured: false });
    this.saveError = '';
    this.panelOpen = true;
    console.log('[GLORY-ADMIN] Add Service panel opened.');
  }

  openEdit(svc: Service): void {
    this.editTarget    = svc;
    this.selectedModes = [...svc.deliveryModes];
    this.form.setValue({ icon: svc.icon, domain: svc.domain, title: svc.title, desc: svc.desc, status: svc.status, featured: svc.featured });
    this.saveError = '';
    this.panelOpen = true;
    console.log('[GLORY-ADMIN] Edit Service panel opened:', svc.id, svc.title);
  }

  closePanel(): void { this.panelOpen = false; this.editTarget = null; }

  hasMode(mode: DeliveryMode): boolean { return this.selectedModes.includes(mode); }

  toggleMode(mode: DeliveryMode): void {
    this.selectedModes = this.hasMode(mode)
      ? this.selectedModes.filter(m => m !== mode)
      : [...this.selectedModes, mode];
  }

  onSave(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    if (this.selectedModes.length === 0) { this.saveError = 'Select at least one delivery mode.'; return; }

    this.saving    = true;
    this.saveError = '';
    const val      = this.form.value;
    const payload  = {
      icon: val.icon!, domain: val.domain as ServiceDomain, title: val.title!,
      desc: val.desc ?? '', deliveryModes: this.selectedModes,
      status: val.status as ServiceStatus, featured: !!val.featured
    };

    const op$ = this.editTarget
      ? this.svcData.update(this.editTarget.id, payload)
      : this.svcData.add(payload);

    this.sub.add(op$.subscribe({
      next: (saved) => {
        if (this.editTarget) {
          const idx = this.services.findIndex(s => s.id === saved.id);
          if (idx !== -1) this.services[idx] = saved;
          console.log('[GLORY-ADMIN] Service edited:', saved.id);
        } else {
          this.services = [...this.services, saved];
          console.log('[GLORY-ADMIN] Service added:', saved.id);
        }
        this.saving = false;
        this.closePanel();
      },
      error: (err) => { this.saveError = err.message; this.saving = false; }
    }));
  }

  confirmDelete(svc: Service): void {
    this.deleteTarget = svc;
    console.log('[GLORY-ADMIN] Delete confirm for service:', svc.id, svc.title);
  }

  onDelete(): void {
    if (!this.deleteTarget) return;
    this.saving = true;
    const id    = this.deleteTarget.id;
    this.sub.add(
      this.svcData.delete(id).subscribe({
        next: () => {
          this.services    = this.services.filter(s => s.id !== id);
          this.deleteTarget = null;
          this.saving       = false;
          console.log('[GLORY-ADMIN] Service deleted:', id);
        },
        error: (err) => { console.error('[GLORY-ADMIN] Delete error:', err); this.saving = false; }
      })
    );
  }

  domainClass(domain: string): string {
    const map: Record<string, string> = {
      'IT Training': 'bg-blue-100 text-blue-600',
      'Consulting':  'bg-purple-100 text-purple-600',
      'EV & Energy': 'bg-green-100 text-green-600'
    };
    return map[domain] ?? 'bg-gray-100 text-gray-500';
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }
}
