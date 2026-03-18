import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { GalleryItem, GalleryCategory } from '../../core/models';
import { GalleryDataService } from '../../core/services';

@Component({
  selector: 'app-admin-gallery',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h2 class="text-[#1e3a5f] font-bold text-xl">Manage Gallery</h2>
        <p class="text-gray-400 text-xs mt-0.5">{{ items.length }} images on record.</p>
      </div>
      <button (click)="openAdd()"
        class="bg-[#1e3a5f] text-white text-xs font-semibold px-4 py-2 rounded hover:bg-[#162d4a] transition-colors">
        + Add Image
      </button>
    </div>

    @if (loading) {
      <div class="text-gray-400 text-sm py-10 text-center">Loading gallery...</div>
    } @else {
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-[#f0f4f8] text-[#1e3a5f]">
            <tr>
              <th class="text-left px-5 py-3 text-xs font-semibold">Image</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden md:table-cell">Category</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden lg:table-cell">Alt Text</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden lg:table-cell">Order</th>
              <th class="text-left px-5 py-3 text-xs font-semibold">Published</th>
              <th class="text-left px-5 py-3 text-xs font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            @for (item of items; track item.id) {
              <tr class="hover:bg-[#f0f4f8]/50 transition-colors">
                <td class="px-5 py-3">
                  <div class="flex items-center gap-3">
                    @if (item.thumbUrl ?? item.imageUrl) {
                      <img [src]="item.thumbUrl ?? item.imageUrl" [alt]="item.altText"
                        class="w-12 h-9 object-cover rounded bg-gray-100 shrink-0" />
                    } @else {
                      <div class="w-12 h-9 bg-gray-100 rounded flex items-center justify-center text-lg shrink-0">🖼️</div>
                    }
                    <span class="text-[#1e3a5f] font-medium text-xs">{{ item.title }}</span>
                  </div>
                </td>
                <td class="px-5 py-3 hidden md:table-cell">
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700">
                    {{ item.category }}
                  </span>
                </td>
                <td class="px-5 py-3 hidden lg:table-cell">
                  <span class="text-xs text-gray-400 truncate max-w-[180px] block">{{ item.altText }}</span>
                </td>
                <td class="px-5 py-3 hidden lg:table-cell">
                  <span class="text-xs text-gray-500">{{ item.displayOrder }}</span>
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
            <h3 class="text-[#1e3a5f] font-bold text-sm">{{ editTarget ? 'Edit Image' : 'Add Image' }}</h3>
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
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Category</label>
              <select formControlName="category"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white">
                @for (c of categories; track c) { <option [value]="c">{{ c }}</option> }
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Description</label>
              <textarea formControlName="description" rows="3"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] resize-none"></textarea>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Image URL (full size)</label>
              <input formControlName="imageUrl" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Thumbnail URL (optional)</label>
              <input formControlName="thumbUrl" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Alt Text</label>
              <input formControlName="altText" type="text"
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
          <p class="text-[#1e3a5f] font-semibold text-sm mb-1">Delete Image?</p>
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
export class AdminGalleryComponent implements OnInit, OnDestroy {

  private galleryData = inject(GalleryDataService);
  private fb          = inject(FormBuilder);
  private sub         = new Subscription();

  loading     = true;
  saving      = false;
  panelOpen   = false;
  saveError   = '';
  items: GalleryItem[]             = [];
  editTarget:   GalleryItem | null = null;
  deleteTarget: GalleryItem | null = null;

  categories: GalleryCategory[] = ['EV Projects', 'Training Sessions', 'Corporate Events', 'Office & Team', 'Awards & Recognition', 'Other'];

  form = this.fb.group({
    title:        ['', Validators.required],
    category:     ['EV Projects' as GalleryCategory, Validators.required],
    description:  [''],
    imageUrl:     [''],
    thumbUrl:     [''],
    altText:      ['', Validators.required],
    displayOrder: [10],
    isPublished:  [false]
  });

  get f() { return this.form.controls; }

  ngOnInit(): void {
    console.log('[GLORY-ADMIN] AdminGalleryComponent init.');
    this.sub.add(
      this.galleryData.getAll().subscribe({
        next: (data) => { this.items = data; this.loading = false; console.log('[GLORY-ADMIN] Gallery fetched:', data.length); },
        error: (err) => { console.error('[GLORY-ADMIN] Load error:', err); this.loading = false; }
      })
    );
  }

  openAdd(): void {
    this.editTarget = null;
    this.form.reset({ title: '', category: 'EV Projects', description: '', imageUrl: '', thumbUrl: '', altText: '', displayOrder: 10, isPublished: false });
    this.saveError = '';
    this.panelOpen = true;
    console.log('[GLORY-ADMIN] Add Gallery item panel opened.');
  }

  openEdit(item: GalleryItem): void {
    this.editTarget = item;
    this.form.setValue({ title: item.title, category: item.category, description: item.description, imageUrl: item.imageUrl ?? '', thumbUrl: item.thumbUrl ?? '', altText: item.altText, displayOrder: item.displayOrder, isPublished: item.isPublished });
    this.saveError = '';
    this.panelOpen = true;
    console.log('[GLORY-ADMIN] Edit Gallery item panel opened:', item.id, item.title);
  }

  closePanel(): void { this.panelOpen = false; this.editTarget = null; }

  togglePublish(item: GalleryItem): void {
    const next = !item.isPublished;
    console.log(`[GLORY-CMS] Toggle publish gallery ${item.id} → ${next}`);
    this.sub.add(
      this.galleryData.update(item.id, { isPublished: next }).subscribe({
        next: (updated) => {
          const idx = this.items.findIndex(g => g.id === updated.id);
          if (idx !== -1) this.items[idx] = updated;
          console.log(`[GLORY-CMS] Gallery ${updated.id} isPublished → ${updated.isPublished}`);
        },
        error: (err) => console.error('[GLORY-CMS] Toggle error:', err)
      })
    );
  }

  onSave(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving = true; this.saveError = '';
    const v = this.form.value;
    const payload = { title: v.title!, category: v.category as GalleryCategory, description: v.description ?? '', imageUrl: v.imageUrl || null, thumbUrl: v.thumbUrl || null, altText: v.altText!, displayOrder: Number(v.displayOrder), isPublished: !!v.isPublished };
    const op$ = this.editTarget ? this.galleryData.update(this.editTarget.id, payload) : this.galleryData.add(payload);
    this.sub.add(op$.subscribe({
      next: (saved) => {
        if (this.editTarget) { const idx = this.items.findIndex(g => g.id === saved.id); if (idx !== -1) this.items[idx] = saved; console.log('[GLORY-CMS] Gallery item updated:', saved.id); }
        else { this.items = [...this.items, saved]; console.log('[GLORY-CMS] Gallery item created:', saved.id); }
        this.saving = false; this.closePanel();
      },
      error: (err) => { this.saveError = err.message; this.saving = false; }
    }));
  }

  confirmDelete(item: GalleryItem): void { this.deleteTarget = item; console.log('[GLORY-ADMIN] Delete confirm gallery:', item.id); }

  onDelete(): void {
    if (!this.deleteTarget) return;
    this.saving = true;
    const id = this.deleteTarget.id;
    this.sub.add(
      this.galleryData.delete(id).subscribe({
        next: () => { this.items = this.items.filter(g => g.id !== id); this.deleteTarget = null; this.saving = false; console.log('[GLORY-CMS] Gallery item deleted:', id); },
        error: (err) => { console.error('[GLORY-ADMIN] Delete error:', err); this.saving = false; }
      })
    );
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }
}
