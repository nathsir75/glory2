import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Project, ProjectCategory, ProjectStatus } from '../../core/models';
import { ProjectsDataService } from '../../core/services';

@Component({
  selector: 'app-admin-projects',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <!-- Header -->
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h2 class="text-[#1e3a5f] font-bold text-xl">Manage Projects</h2>
        <p class="text-gray-400 text-xs mt-0.5">{{ projects.length }} projects on record.</p>
      </div>
      <button (click)="openAdd()"
        class="bg-[#1e3a5f] text-white text-xs font-semibold px-4 py-2 rounded hover:bg-[#162d4a] transition-colors">
        + Add Project
      </button>
    </div>

    @if (loading) {
      <div class="text-gray-400 text-sm py-10 text-center">Loading projects...</div>
    } @else {
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-[#f0f4f8] text-[#1e3a5f]">
            <tr>
              <th class="text-left px-5 py-3 text-xs font-semibold">Project</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden md:table-cell">Category</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden lg:table-cell">Location</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden lg:table-cell">Year</th>
              <th class="text-left px-5 py-3 text-xs font-semibold">Status</th>
              <th class="text-left px-5 py-3 text-xs font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            @for (prj of projects; track prj.id) {
              <tr class="hover:bg-[#f0f4f8]/50 transition-colors">
                <td class="px-5 py-3">
                  <div class="flex items-center gap-2">
                    <span class="text-base">{{ prj.icon }}</span>
                    <span class="text-[#1e3a5f] font-medium text-xs">{{ prj.title }}</span>
                  </div>
                </td>
                <td class="px-5 py-3 hidden md:table-cell">
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full" [class]="categoryClass(prj.category)">
                    {{ prj.category }}
                  </span>
                </td>
                <td class="px-5 py-3 hidden lg:table-cell">
                  <span class="text-xs text-gray-500">{{ prj.location }}</span>
                </td>
                <td class="px-5 py-3 hidden lg:table-cell">
                  <span class="text-xs text-gray-500">{{ prj.year }}</span>
                </td>
                <td class="px-5 py-3">
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full" [class]="statusClass(prj.status)">
                    {{ prj.status }}
                  </span>
                </td>
                <td class="px-5 py-3">
                  <div class="flex gap-3">
                    <button (click)="openEdit(prj)"
                      class="text-[10px] font-semibold text-[#1e3a5f] hover:text-[#f5a623] transition-colors">Edit</button>
                    <button (click)="confirmDelete(prj)"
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
            <h3 class="text-[#1e3a5f] font-bold text-sm">{{ editTarget ? 'Edit Project' : 'Add Project' }}</h3>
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
                <label class="block text-xs font-semibold text-gray-600 mb-1">Category</label>
                <select formControlName="category"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white">
                  @for (c of categories; track c) { <option [value]="c">{{ c }}</option> }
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

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Location</label>
                <input formControlName="location" type="text"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Year</label>
                <input formControlName="year" type="number" min="2020" max="2030"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Description</label>
              <textarea formControlName="desc" rows="3"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] resize-none"></textarea>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Status</label>
                <select formControlName="status"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white">
                  @for (s of statuses; track s) { <option [value]="s">{{ s }}</option> }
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
          <p class="text-[#1e3a5f] font-semibold text-sm mb-1">Delete Project?</p>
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
export class AdminProjectsComponent implements OnInit, OnDestroy {

  private projectData = inject(ProjectsDataService);
  private fb          = inject(FormBuilder);
  private sub         = new Subscription();

  loading     = true;
  saving      = false;
  panelOpen   = false;
  saveError   = '';
  projects: Project[]      = [];
  editTarget: Project | null   = null;
  deleteTarget: Project | null = null;

  categories: ProjectCategory[] = ['EV Infrastructure', 'IT Training', 'Consulting'];
  statuses: ProjectStatus[]     = ['Completed', 'Ongoing', 'Upcoming'];

  form = this.fb.group({
    icon:     ['💼'],
    category: ['IT Training' as ProjectCategory, Validators.required],
    title:    ['', Validators.required],
    location: [''],
    year:     [new Date().getFullYear(), Validators.required],
    desc:     [''],
    status:   ['Upcoming' as ProjectStatus],
    featured: [false]
  });

  get f() { return this.form.controls; }

  ngOnInit(): void {
    console.log('[GLORY-ADMIN] AdminProjectsComponent init.');
    this.load();
  }

  private load(): void {
    this.sub.add(
      this.projectData.getAll().subscribe({
        next: (data) => {
          this.projects = data;
          this.loading  = false;
          console.log('[GLORY-SERVICE] Projects fetched:', data.length);
        },
        error: (err) => { console.error('[GLORY-ADMIN] Load error:', err); this.loading = false; }
      })
    );
  }

  openAdd(): void {
    this.editTarget = null;
    this.form.reset({ icon: '💼', category: 'IT Training', title: '', location: '', year: new Date().getFullYear(), desc: '', status: 'Upcoming', featured: false });
    this.saveError = '';
    this.panelOpen = true;
    console.log('[GLORY-ADMIN] Add Project panel opened.');
  }

  openEdit(prj: Project): void {
    this.editTarget = prj;
    this.form.setValue({ icon: prj.icon, category: prj.category, title: prj.title, location: prj.location, year: prj.year, desc: prj.desc, status: prj.status, featured: prj.featured });
    this.saveError = '';
    this.panelOpen = true;
    console.log('[GLORY-ADMIN] Edit Project panel opened:', prj.id, prj.title);
  }

  closePanel(): void { this.panelOpen = false; this.editTarget = null; }

  onSave(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving    = true;
    this.saveError = '';
    const val      = this.form.value;
    const payload  = {
      icon: val.icon!, category: val.category as ProjectCategory, title: val.title!,
      location: val.location ?? '', year: Number(val.year), desc: val.desc ?? '',
      status: val.status as ProjectStatus, featured: !!val.featured
    };

    const op$ = this.editTarget
      ? this.projectData.update(this.editTarget.id, payload)
      : this.projectData.add(payload);

    this.sub.add(op$.subscribe({
      next: (saved) => {
        if (this.editTarget) {
          const idx = this.projects.findIndex(p => p.id === saved.id);
          if (idx !== -1) this.projects[idx] = saved;
          console.log('[GLORY-ADMIN] Project edited:', saved.id);
        } else {
          this.projects = [...this.projects, saved];
          console.log('[GLORY-ADMIN] Project added:', saved.id);
        }
        this.saving = false;
        this.closePanel();
      },
      error: (err) => { this.saveError = err.message; this.saving = false; }
    }));
  }

  confirmDelete(prj: Project): void {
    this.deleteTarget = prj;
    console.log('[GLORY-ADMIN] Delete confirm for project:', prj.id, prj.title);
  }

  onDelete(): void {
    if (!this.deleteTarget) return;
    this.saving = true;
    const id    = this.deleteTarget.id;
    this.sub.add(
      this.projectData.delete(id).subscribe({
        next: () => {
          this.projects     = this.projects.filter(p => p.id !== id);
          this.deleteTarget = null;
          this.saving       = false;
          console.log('[GLORY-ADMIN] Project deleted:', id);
        },
        error: (err) => { console.error('[GLORY-ADMIN] Delete error:', err); this.saving = false; }
      })
    );
  }

  categoryClass(cat: string): string {
    const map: Record<string, string> = {
      'EV Infrastructure': 'bg-green-100 text-green-600',
      'IT Training':        'bg-blue-100 text-blue-600',
      'Consulting':         'bg-purple-100 text-purple-600'
    };
    return map[cat] ?? 'bg-gray-100 text-gray-500';
  }

  statusClass(status: string): string {
    const map: Record<string, string> = {
      'Completed': 'bg-green-100 text-green-600',
      'Ongoing':   'bg-blue-100 text-blue-600',
      'Upcoming':  'bg-yellow-100 text-yellow-600'
    };
    return map[status] ?? 'bg-gray-100 text-gray-500';
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }
}
