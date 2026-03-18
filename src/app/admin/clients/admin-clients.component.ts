import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Subscription, forkJoin } from 'rxjs';
import { Client, Association, ClientSector, AssociationType } from '../../core/models';
import { ClientsDataService } from '../../core/services';

type ActiveTab = 'clients' | 'associations';

@Component({
  selector: 'app-admin-clients',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h2 class="text-[#1e3a5f] font-bold text-xl">Manage Clients</h2>
        <p class="text-gray-400 text-xs mt-0.5">{{ clients.length }} clients · {{ associations.length }} associations.</p>
      </div>
      <button (click)="openAdd()"
        class="bg-[#1e3a5f] text-white text-xs font-semibold px-4 py-2 rounded hover:bg-[#162d4a] transition-colors">
        + Add {{ activeTab === 'clients' ? 'Client' : 'Association' }}
      </button>
    </div>

    <!-- Tabs -->
    <div class="flex gap-2 mb-5">
      <button (click)="activeTab = 'clients'"
        class="px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors"
        [class]="activeTab === 'clients' ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]' : 'bg-white text-gray-600 border-gray-300 hover:border-[#1e3a5f]'">
        Clients ({{ clients.length }})
      </button>
      <button (click)="activeTab = 'associations'"
        class="px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors"
        [class]="activeTab === 'associations' ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]' : 'bg-white text-gray-600 border-gray-300 hover:border-[#1e3a5f]'">
        Associations ({{ associations.length }})
      </button>
    </div>

    @if (loading) {
      <div class="text-gray-400 text-sm py-10 text-center">Loading...</div>
    } @else {

      <!-- Clients table -->
      @if (activeTab === 'clients') {
        <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table class="w-full text-sm">
            <thead class="bg-[#f0f4f8] text-[#1e3a5f]">
              <tr>
                <th class="text-left px-5 py-3 text-xs font-semibold">Client</th>
                <th class="text-left px-5 py-3 text-xs font-semibold hidden md:table-cell">Sector</th>
                <th class="text-left px-5 py-3 text-xs font-semibold">Featured</th>
                <th class="text-left px-5 py-3 text-xs font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              @for (item of clients; track item.id) {
                <tr class="hover:bg-[#f0f4f8]/50 transition-colors">
                  <td class="px-5 py-3">
                    <div class="flex items-center gap-2">
                      <span class="text-base">{{ item.icon }}</span>
                      <span class="text-[#1e3a5f] font-medium text-xs">{{ item.name }}</span>
                    </div>
                  </td>
                  <td class="px-5 py-3 hidden md:table-cell">
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                      {{ item.sector }}
                    </span>
                  </td>
                  <td class="px-5 py-3">
                    <button (click)="toggleFeatured(item)"
                      class="text-[10px] font-semibold px-2 py-0.5 rounded-full transition-colors"
                      [class]="item.featured ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'">
                      {{ item.featured ? 'Featured' : 'Standard' }}
                    </button>
                  </td>
                  <td class="px-5 py-3">
                    <div class="flex gap-3">
                      <button (click)="openEditClient(item)"
                        class="text-[10px] font-semibold text-[#1e3a5f] hover:text-[#f5a623] transition-colors">Edit</button>
                      <button (click)="confirmDeleteClient(item)"
                        class="text-[10px] font-semibold text-red-400 hover:text-red-600 transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

      <!-- Associations table -->
      @if (activeTab === 'associations') {
        <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table class="w-full text-sm">
            <thead class="bg-[#f0f4f8] text-[#1e3a5f]">
              <tr>
                <th class="text-left px-5 py-3 text-xs font-semibold">Association</th>
                <th class="text-left px-5 py-3 text-xs font-semibold hidden md:table-cell">Type</th>
                <th class="text-left px-5 py-3 text-xs font-semibold hidden lg:table-cell">Description</th>
                <th class="text-left px-5 py-3 text-xs font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              @for (item of associations; track item.id) {
                <tr class="hover:bg-[#f0f4f8]/50 transition-colors">
                  <td class="px-5 py-3">
                    <div class="flex items-center gap-2">
                      <span class="text-base">{{ item.icon }}</span>
                      <span class="text-[#1e3a5f] font-medium text-xs">{{ item.name }}</span>
                    </div>
                  </td>
                  <td class="px-5 py-3 hidden md:table-cell">
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700">
                      {{ item.type }}
                    </span>
                  </td>
                  <td class="px-5 py-3 hidden lg:table-cell">
                    <span class="text-xs text-gray-400 truncate max-w-[200px] block">{{ item.desc }}</span>
                  </td>
                  <td class="px-5 py-3">
                    <div class="flex gap-3">
                      <button (click)="openEditAssoc(item)"
                        class="text-[10px] font-semibold text-[#1e3a5f] hover:text-[#f5a623] transition-colors">Edit</button>
                      <button (click)="confirmDeleteAssoc(item)"
                        class="text-[10px] font-semibold text-red-400 hover:text-red-600 transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

    }

    <!-- Client slide-over -->
    @if (clientPanelOpen) {
      <div class="fixed inset-0 z-40 flex">
        <div class="flex-1 bg-black/30" (click)="closeClientPanel()"></div>
        <div class="w-full max-w-md bg-white shadow-xl flex flex-col">
          <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 class="text-[#1e3a5f] font-bold text-sm">{{ editClient ? 'Edit Client' : 'Add Client' }}</h3>
            <button (click)="closeClientPanel()" class="text-gray-400 hover:text-gray-600 text-lg leading-none">&times;</button>
          </div>
          <form [formGroup]="clientForm" (ngSubmit)="onSaveClient()" class="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Icon (emoji)</label>
                <input formControlName="icon" type="text" maxlength="4"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Sector</label>
                <select formControlName="sector"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white">
                  @for (s of sectors; track s) { <option [value]="s">{{ s }}</option> }
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Name</label>
              <input formControlName="name" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              @if (cf['name'].touched && cf['name'].invalid) {
                <p class="text-red-500 text-xs mt-1">Name is required.</p>
              }
            </div>
            <div class="flex items-center gap-2">
              <input formControlName="featured" type="checkbox" class="accent-[#1e3a5f]" id="cli-feat" />
              <label for="cli-feat" class="text-xs text-gray-600 cursor-pointer">Featured (show testimonial on public page)</label>
            </div>
            <!-- Testimonial fields shown only when featured -->
            @if (clientForm.get('featured')?.value) {
              <div class="border border-gray-100 rounded-lg p-4 flex flex-col gap-3 bg-[#f0f4f8]/50">
                <p class="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Testimonial</p>
                <div>
                  <label class="block text-xs font-semibold text-gray-600 mb-1">Quote</label>
                  <textarea formControlName="testimonialQuote" rows="3"
                    class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] resize-none"></textarea>
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1">Author Name</label>
                    <input formControlName="testimonialAuthorName" type="text"
                      class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1">Author Role</label>
                    <input formControlName="testimonialAuthorRole" type="text"
                      class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
                  </div>
                </div>
              </div>
            }
            @if (saveError) { <p class="text-red-500 text-xs">{{ saveError }}</p> }
          </form>
          <div class="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
            <button (click)="closeClientPanel()"
              class="text-xs font-semibold text-gray-500 hover:text-gray-700 px-4 py-2 rounded border border-gray-200 transition-colors">Cancel</button>
            <button (click)="onSaveClient()" [disabled]="saving"
              class="text-xs font-semibold bg-[#1e3a5f] text-white px-5 py-2 rounded hover:bg-[#162d4a] transition-colors disabled:opacity-50">
              {{ saving ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </div>
      </div>
    }

    <!-- Association slide-over -->
    @if (assocPanelOpen) {
      <div class="fixed inset-0 z-40 flex">
        <div class="flex-1 bg-black/30" (click)="closeAssocPanel()"></div>
        <div class="w-full max-w-md bg-white shadow-xl flex flex-col">
          <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 class="text-[#1e3a5f] font-bold text-sm">{{ editAssoc ? 'Edit Association' : 'Add Association' }}</h3>
            <button (click)="closeAssocPanel()" class="text-gray-400 hover:text-gray-600 text-lg leading-none">&times;</button>
          </div>
          <form [formGroup]="assocForm" (ngSubmit)="onSaveAssoc()" class="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Icon (emoji)</label>
                <input formControlName="icon" type="text" maxlength="4"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Type</label>
                <select formControlName="type"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white">
                  @for (t of assocTypes; track t) { <option [value]="t">{{ t }}</option> }
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Name</label>
              <input formControlName="name" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              @if (af['name'].touched && af['name'].invalid) {
                <p class="text-red-500 text-xs mt-1">Name is required.</p>
              }
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Description</label>
              <textarea formControlName="desc" rows="3"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] resize-none"></textarea>
            </div>
            @if (saveError) { <p class="text-red-500 text-xs">{{ saveError }}</p> }
          </form>
          <div class="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
            <button (click)="closeAssocPanel()"
              class="text-xs font-semibold text-gray-500 hover:text-gray-700 px-4 py-2 rounded border border-gray-200 transition-colors">Cancel</button>
            <button (click)="onSaveAssoc()" [disabled]="saving"
              class="text-xs font-semibold bg-[#1e3a5f] text-white px-5 py-2 rounded hover:bg-[#162d4a] transition-colors disabled:opacity-50">
              {{ saving ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </div>
      </div>
    }

    <!-- Delete confirm -->
    @if (deleteLabel) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
        <div class="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm mx-4">
          <p class="text-[#1e3a5f] font-semibold text-sm mb-1">Delete {{ deleteLabel.type }}?</p>
          <p class="text-gray-500 text-xs mb-5">"<span class="font-medium">{{ deleteLabel.name }}</span>" will be permanently removed.</p>
          <div class="flex justify-end gap-3">
            <button (click)="deleteLabel = null"
              class="text-xs font-semibold text-gray-500 px-4 py-2 rounded border border-gray-200 hover:text-gray-700 transition-colors">Cancel</button>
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
export class AdminClientsComponent implements OnInit, OnDestroy {

  private clientsData = inject(ClientsDataService);
  private fb          = inject(FormBuilder);
  private sub         = new Subscription();

  loading          = true;
  saving           = false;
  saveError        = '';
  activeTab: ActiveTab = 'clients';

  clients:      Client[]      = [];
  associations: Association[] = [];

  clientPanelOpen = false;
  assocPanelOpen  = false;
  editClient:  Client | null      = null;
  editAssoc:   Association | null = null;
  deleteLabel: { type: string; name: string; id: string; tab: ActiveTab } | null = null;

  sectors: ClientSector[] = ['Information Technology', 'Manufacturing', 'Banking & Finance', 'Healthcare', 'Automotive & EV', 'Infrastructure', 'Education', 'Retail & Logistics'];
  assocTypes: AssociationType[] = ['Authorised Training Partner', 'Installation Partner', 'Exam Prep Partner', 'Reseller & Training Partner', 'Industry Association', 'Skill Development'];

  clientForm = this.fb.group({
    icon:                  ['🏢'],
    name:                  ['', Validators.required],
    sector:                ['Information Technology' as ClientSector, Validators.required],
    featured:              [false],
    testimonialQuote:      [''],
    testimonialAuthorName: [''],
    testimonialAuthorRole: ['']
  });

  assocForm = this.fb.group({
    icon: ['🤝'],
    name: ['', Validators.required],
    type: ['Authorised Training Partner' as AssociationType, Validators.required],
    desc: ['']
  });

  get cf() { return this.clientForm.controls; }
  get af() { return this.assocForm.controls; }

  ngOnInit(): void {
    console.log('[GLORY-ADMIN] AdminClientsComponent init.');
    this.sub.add(
      forkJoin({
        clients:      this.clientsData.getAllClients(),
        associations: this.clientsData.getAllAssociations()
      }).subscribe({
        next: ({ clients, associations }) => {
          this.clients      = clients;
          this.associations = associations;
          this.loading      = false;
          console.log('[GLORY-ADMIN] Clients fetched:', clients.length, '| Associations:', associations.length);
        },
        error: (err) => { console.error('[GLORY-ADMIN] Load error:', err); this.loading = false; }
      })
    );
  }

  // ── Client panel ────────────────────────────────────────────

  openAdd(): void {
    if (this.activeTab === 'clients') {
      this.editClient = null;
      this.clientForm.reset({ icon: '🏢', name: '', sector: 'Information Technology', featured: false, testimonialQuote: '', testimonialAuthorName: '', testimonialAuthorRole: '' });
      this.saveError = '';
      this.clientPanelOpen = true;
      console.log('[GLORY-ADMIN] Add Client panel opened.');
    } else {
      this.editAssoc = null;
      this.assocForm.reset({ icon: '🤝', name: '', type: 'Authorised Training Partner', desc: '' });
      this.saveError = '';
      this.assocPanelOpen = true;
      console.log('[GLORY-ADMIN] Add Association panel opened.');
    }
  }

  openEditClient(item: Client): void {
    this.editClient = item;
    this.clientForm.setValue({
      icon: item.icon, name: item.name, sector: item.sector, featured: item.featured,
      testimonialQuote:      item.testimonial?.quote      ?? '',
      testimonialAuthorName: item.testimonial?.authorName ?? '',
      testimonialAuthorRole: item.testimonial?.authorRole ?? ''
    });
    this.saveError = '';
    this.clientPanelOpen = true;
    console.log('[GLORY-ADMIN] Edit Client panel opened:', item.id, item.name);
  }

  closeClientPanel(): void { this.clientPanelOpen = false; this.editClient = null; }

  toggleFeatured(item: Client): void {
    item.featured = !item.featured;
    console.log(`[GLORY-CMS] Client ${item.id} featured → ${item.featured}`);
  }

  onSaveClient(): void {
    if (this.clientForm.invalid) { this.clientForm.markAllAsTouched(); return; }
    this.saving = true; this.saveError = '';
    const v = this.clientForm.value;
    const featured = !!v.featured;
    const testimonial = featured && v.testimonialQuote
      ? { quote: v.testimonialQuote!, authorName: v.testimonialAuthorName!, authorRole: v.testimonialAuthorRole! }
      : undefined;

    if (this.editClient) {
      const idx = this.clients.findIndex(c => c.id === this.editClient!.id);
      if (idx !== -1) {
        this.clients[idx] = { ...this.clients[idx], icon: v.icon!, name: v.name!, sector: v.sector as ClientSector, featured, testimonial };
        console.log('[GLORY-CMS] Client updated:', this.clients[idx].id);
      }
    } else {
      const newId = `cli-${String(this.clients.length + 1).padStart(3, '0')}`;
      this.clients = [...this.clients, { id: newId, icon: v.icon!, name: v.name!, sector: v.sector as ClientSector, featured, testimonial }];
      console.log('[GLORY-CMS] Client created:', newId);
    }
    this.saving = false;
    this.closeClientPanel();
  }

  confirmDeleteClient(item: Client): void {
    this.deleteLabel = { type: 'Client', name: item.name, id: item.id, tab: 'clients' };
    console.log('[GLORY-ADMIN] Delete confirm client:', item.id);
  }

  // ── Association panel ────────────────────────────────────────

  openEditAssoc(item: Association): void {
    this.editAssoc = item;
    this.assocForm.setValue({ icon: item.icon, name: item.name, type: item.type, desc: item.desc });
    this.saveError = '';
    this.assocPanelOpen = true;
    console.log('[GLORY-ADMIN] Edit Association panel opened:', item.id, item.name);
  }

  closeAssocPanel(): void { this.assocPanelOpen = false; this.editAssoc = null; }

  onSaveAssoc(): void {
    if (this.assocForm.invalid) { this.assocForm.markAllAsTouched(); return; }
    this.saving = true; this.saveError = '';
    const v = this.assocForm.value;

    if (this.editAssoc) {
      const idx = this.associations.findIndex(a => a.id === this.editAssoc!.id);
      if (idx !== -1) {
        this.associations[idx] = { ...this.associations[idx], icon: v.icon!, name: v.name!, type: v.type as AssociationType, desc: v.desc ?? '' };
        console.log('[GLORY-CMS] Association updated:', this.associations[idx].id);
      }
    } else {
      const newId = `asc-${String(this.associations.length + 1).padStart(3, '0')}`;
      this.associations = [...this.associations, { id: newId, icon: v.icon!, name: v.name!, type: v.type as AssociationType, desc: v.desc ?? '' }];
      console.log('[GLORY-CMS] Association created:', newId);
    }
    this.saving = false;
    this.closeAssocPanel();
  }

  confirmDeleteAssoc(item: Association): void {
    this.deleteLabel = { type: 'Association', name: item.name, id: item.id, tab: 'associations' };
    console.log('[GLORY-ADMIN] Delete confirm association:', item.id);
  }

  // ── Shared delete ────────────────────────────────────────────

  onDelete(): void {
    if (!this.deleteLabel) return;
    this.saving = true;
    const { id, tab } = this.deleteLabel;
    if (tab === 'clients') {
      this.clients = this.clients.filter(c => c.id !== id);
      console.log('[GLORY-CMS] Client deleted:', id);
    } else {
      this.associations = this.associations.filter(a => a.id !== id);
      console.log('[GLORY-CMS] Association deleted:', id);
    }
    this.deleteLabel = null;
    this.saving = false;
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }
}
