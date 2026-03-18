import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Award, AwardCategory } from '../../core/models';
import { AwardDataService } from '../../core/services';

@Component({
  selector: 'app-admin-awards',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h2 class="text-[#1e3a5f] font-bold text-xl">Manage Awards</h2>
        <p class="text-gray-400 text-xs mt-0.5">{{ items.length }} awards on record.</p>
      </div>
      <button (click)="openAdd()"
        class="bg-[#1e3a5f] text-white text-xs font-semibold px-4 py-2 rounded hover:bg-[#162d4a] transition-colors">
        + Add Award
      </button>
    </div>

    @if (loading) {
      <div class="text-gray-400 text-sm py-10 text-center">Loading awards...</div>
    } @else {
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-[#f0f4f8] text-[#1e3a5f]">
            <tr>
              <th class="text-left px-5 py-3 text-xs font-semibold">Award</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden md:table-cell">Category</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden lg:table-cell">Issuer</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden lg:table-cell">Year</th>
              <th class="text-left px-5 py-3 text-xs font-semibold">Published</th>
              <th class="text-left px-5 py-3 text-xs font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            @for (item of items; track item.id) {
              <tr class="hover:bg-[#f0f4f8]/50 transition-colors">
                <td class="px-5 py-3">
                  <p class="text-[#1e3a5f] font-medium text-xs">{{ item.title }}</p>
                </td>
                <td class="px-5 py-3 hidden md:table-cell">
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">
                    {{ item.category }}
                  </span>
                </td>
                <td class="px-5 py-3 hidden lg:table-cell">
                  <span class="text-xs text-gray-500">{{ item.issuer }}</span>
                </td>
                <td class="px-5 py-3 hidden lg:table-cell">
                  <span class="text-xs text-gray-500 font-semibold">{{ item.year }}</span>
                </td>
                <td class="px-5 py-3">
                  <button (click)="togglePublish(item)"
                    class="text-[10px] font-semibold px-2 py-0.5 rounded-full transition-colors"
                    [class]="item.isPublished ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'">
                    {{ item.isPublished ? 'Published' : 'Draft' }}
                  </button>
                </td>
                <td class="px-5 py-3">
                  <div class="flex gap-3">
                    <button (click)="openEdit(item)"
                      class="text-[10px] font-semibold text-[#1e3a5f] hover:text-[#f5a623] transition-colors">Edit</button>
                    <button (click)="confirmDelete(item)"
                      class="text-[10px] font-semibold text-red-400 hover:text-red-600 transition-colors">Delete</button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }

    @if (panelOpen) {
      <div class="fixed inset-0 z-40 flex">
        <div class="flex-1 bg-black/30" (click)="closePanel()"></div>
        <div class="w-full max-w-md bg-white shadow-xl flex flex-col">
          <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 class="text-[#1e3a5f] font-bold text-sm">{{ editTarget ? 'Edit Award' : 'Add Award' }}</h3>
            <button (click)="closePanel()" class="text-gray-400 hover:text-gray-600 text-lg leading-none">&times;</button>
          </div>
          <form [formGroup]="form" (ngSubmit)="onSave()" class="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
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
                <label class="block text-xs font-semibold text-gray-600 mb-1">Category</label>
                <select formControlName="category"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white">
                  @for (c of categories; track c) { <option [value]="c">{{ c }}</option> }
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Year</label>
                <input formControlName="year" type="number" min="2000" max="2099"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Issuer</label>
              <input formControlName="issuer" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Description</label>
              <textarea formControlName="description" rows="4"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] resize-none"></textarea>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Image URL</label>
              <input formControlName="imageUrl" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Display Order</label>
                <input formControlName="displayOrder" type="number" min="0"
                  class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div class="flex items-end pb-2">
                <label class="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                  <input formControlName="isPublished" type="checkbox" class="accent-[#1e3a5f]" />
                  Published
                </label>
              </div>
            </div>
            @if (saveError) { <p class="text-red-500 text-xs">{{ saveError }}</p> }
          </form>
          <div class="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
            <button (click)="closePanel()"
              class="text-xs font-semibold text-gray-500 hover:text-gray-700 px-4 py-2 rounded border border-gray-200 transition-colors">Cancel</button>
            <button (click)="onSave()" [disabled]="saving"
              class="text-xs font-semibold bg-[#1e3a5f] text-white px-5 py-2 rounded hover:bg-[#162d4a] transition-colors disabled:opacity-50">
              {{ saving ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </div>
      </div>
    }

    @if (deleteTarget) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
        <div class="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm mx-4">
          <p class="text-[#1e3a5f] font-semibold text-sm mb-1">Delete Award?</p>
          <p class="text-gray-500 text-xs mb-5">"<span class="font-medium">{{ deleteTarget.title }}</span>" will be permanently removed.</p>
          <div class="flex justify-end gap-3">
            <button (click)="deleteTarget = null"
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
export class AdminAwardsComponent implements OnInit, OnDestroy {

  private awardData = inject(AwardDataService);
  private fb        = inject(FormBuilder);
  private sub       = new Subscription();

  loading     = true;
  saving      = false;
  panelOpen   = false;
  saveError   = '';
  items: Award[]             = [];
  editTarget:   Award | null = null;
  deleteTarget: Award | null = null;

  categories: AwardCategory[] = ['Industry Recognition', 'Certification', 'Partnership Badge', 'Government / Regulatory', 'Academic', 'Other'];

  form = this.fb.group({
    title:        ['', Validators.required],
    category:     ['Certification' as AwardCategory, Validators.required],
    issuer:       ['', Validators.required],
    year:         [new Date().getFullYear(), Validators.required],
    description:  [''],
    imageUrl:     [''],
    displayOrder: [10],
    isPublished:  [false]
  });

  get f() { return this.form.controls; }

  ngOnInit(): void {
    console.log('[GLORY-ADMIN] AdminAwardsComponent init.');
    this.sub.add(
      this.awardData.getAll().subscribe({
        next: (data) => { this.items = data; this.loading = false; console.log('[GLORY-ADMIN] Awards fetched:', data.length); },
        error: (err) => { console.error('[GLORY-ADMIN] Load error:', err); this.loading = false; }
      })
    );
  }

  openAdd(): void {
    this.editTarget = null;
    this.form.reset({ title: '', category: 'Certification', issuer: '', year: new Date().getFullYear(), description: '', imageUrl: '', displayOrder: 10, isPublished: false });
    this.saveError = '';
    this.panelOpen = true;
    console.log('[GLORY-ADMIN] Add Award panel opened.');
  }

  openEdit(item: Award): void {
    this.editTarget = item;
    this.form.setValue({ title: item.title, category: item.category, issuer: item.issuer, year: item.year, description: item.description, imageUrl: item.imageUrl ?? '', displayOrder: item.displayOrder, isPublished: item.isPublished });
    this.saveError = '';
    this.panelOpen = true;
    console.log('[GLORY-ADMIN] Edit Award panel opened:', item.id, item.title);
  }

  closePanel(): void { this.panelOpen = false; this.editTarget = null; }

  togglePublish(item: Award): void {
    const next = !item.isPublished;
    console.log(`[GLORY-CMS] Toggle publish award ${item.id} → ${next}`);
    this.sub.add(
      this.awardData.update(item.id, { isPublished: next }).subscribe({
        next: (updated) => {
          const idx = this.items.findIndex(a => a.id === updated.id);
          if (idx !== -1) this.items[idx] = updated;
          console.log(`[GLORY-CMS] Award ${updated.id} isPublished → ${updated.isPublished}`);
        },
        error: (err) => console.error('[GLORY-CMS] Toggle error:', err)
      })
    );
  }

  onSave(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving = true; this.saveError = '';
    const v = this.form.value;
    const payload = { title: v.title!, category: v.category as AwardCategory, issuer: v.issuer!, year: Number(v.year), description: v.description ?? '', imageUrl: v.imageUrl || null, displayOrder: Number(v.displayOrder), isPublished: !!v.isPublished };
    const op$ = this.editTarget ? this.awardData.update(this.editTarget.id, payload) : this.awardData.add(payload);
    this.sub.add(op$.subscribe({
      next: (saved) => {
        if (this.editTarget) { const idx = this.items.findIndex(a => a.id === saved.id); if (idx !== -1) this.items[idx] = saved; console.log('[GLORY-CMS] Award updated:', saved.id); }
        else { this.items = [...this.items, saved]; console.log('[GLORY-CMS] Award created:', saved.id); }
        this.saving = false; this.closePanel();
      },
      error: (err) => { this.saveError = err.message; this.saving = false; }
    }));
  }

  confirmDelete(item: Award): void { this.deleteTarget = item; console.log('[GLORY-ADMIN] Delete confirm award:', item.id); }

  onDelete(): void {
    if (!this.deleteTarget) return;
    this.saving = true;
    const id = this.deleteTarget.id;
    this.sub.add(
      this.awardData.delete(id).subscribe({
        next: () => { this.items = this.items.filter(a => a.id !== id); this.deleteTarget = null; this.saving = false; console.log('[GLORY-CMS] Award deleted:', id); },
        error: (err) => { console.error('[GLORY-ADMIN] Delete error:', err); this.saving = false; }
      })
    );
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }
}
