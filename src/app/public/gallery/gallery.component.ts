import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { GalleryItem, GalleryCategory } from '../../core/models';
import { GalleryDataService } from '../../core/services';
import { SeoService } from '../../core/seo/seo.service';

type GalleryFilter = 'All' | GalleryCategory;

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Page Header -->
    <section class="page-header">
      <div class="max-w-3xl mx-auto">
        <p class="section-eyebrow text-glory-gold">Our Work in Pictures</p>
        <h1 class="text-4xl font-bold mt-1">Gallery</h1>
        <p class="text-white/60 mt-4 text-sm leading-relaxed">
          A visual record of our EV projects, training sessions, corporate events,
          and team milestones.
        </p>
      </div>
    </section>

    <!-- Filter Tabs -->
    <section class="bg-white border-b border-gray-200 px-6 py-4 sticky top-16 z-40">
      <div class="max-w-5xl mx-auto flex gap-3 flex-wrap">
        @for (tab of tabs; track tab) {
          <button
            (click)="setFilter(tab)"
            class="px-4 py-1.5 rounded-full text-sm font-medium border transition-colors"
            [class]="activeFilter() === tab
              ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
              : 'bg-white text-gray-600 border-gray-300 hover:border-[#1e3a5f]'">
            {{ tab }}
          </button>
        }
      </div>
    </section>

    @if (loading) {
      <div class="py-24 text-center text-gray-400 text-sm">Loading gallery...</div>
    } @else {

      <section class="py-16 px-6 bg-glory-light">
        <div class="max-w-5xl mx-auto">

          @if (filtered().length === 0) {
            <div class="text-center py-16 text-gray-400 text-sm">
              No images found for this category.
            </div>
          } @else {
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              @for (item of filtered(); track item.id) {
                <div class="group relative overflow-hidden rounded-lg bg-gray-100 aspect-[4/3] cursor-pointer shadow-sm hover:shadow-md transition-shadow duration-200">
                  <img
                    [src]="item.thumbUrl ?? item.imageUrl"
                    [alt]="item.altText"
                    class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy" />
                  <!-- Hover overlay -->
                  <div class="absolute inset-0 bg-glory-blue/0 group-hover:bg-glory-blue/70 transition-all duration-300 flex flex-col items-center justify-center p-3 opacity-0 group-hover:opacity-100">
                    <span class="badge bg-glory-gold/90 text-glory-blue text-[10px] mb-2">{{ item.category }}</span>
                    <p class="text-white font-semibold text-xs text-center leading-snug">{{ item.title }}</p>
                  </div>
                </div>
              }
            </div>
          }

        </div>
      </section>

    }

    <!-- CTA -->
    <section class="bg-glory-blue py-20 px-6 text-center text-white">
      <h2 class="text-3xl font-bold mb-4">Want to See More?</h2>
      <p class="text-white/60 text-sm mb-8 max-w-xl mx-auto">
        Explore our full project portfolio or get in touch to discuss your requirements.
      </p>
      <div class="flex flex-wrap gap-4 justify-center">
        <a routerLink="/projects" class="btn-gold">View Projects</a>
        <a routerLink="/contact"  class="btn-ghost">Contact Us</a>
      </div>
    </section>
  `
})
export class GalleryComponent implements OnInit, OnDestroy {

  private galleryData = inject(GalleryDataService);
  private seo         = inject(SeoService);
  private sub = new Subscription();

  tabs: GalleryFilter[] = ['All', 'EV Projects', 'Training Sessions', 'Corporate Events', 'Office & Team', 'Awards & Recognition', 'Other'];
  activeFilter = signal<GalleryFilter>('All');

  loading = true;
  private all: GalleryItem[] = [];
  filtered = signal<GalleryItem[]>([]);

  ngOnInit(): void {
    this.seo.set({
      title:        'Gallery',
      description:  'Photo gallery of Glory Enterprises EV projects, training sessions, corporate events, and team milestones.',
      keywords:     'Glory Enterprises gallery, EV project photos, IT training photos, corporate events Maharashtra',
      canonicalUrl: 'https://gloryent.in/gallery'
    });
    console.log('[GLORY-HOME] GalleryComponent initialised — fetching gallery data.');

    this.sub.add(
      this.galleryData.getPublished().subscribe({
        next: (items) => {
          this.all = items;
          this.filtered.set(items);
          this.loading = false;
          console.log(`[GLORY-SERVICE] GalleryComponent — ${items.length} published items loaded.`);
        },
        error: (err) => {
          console.error('[GLORY-SERVICE] GalleryComponent — fetch error:', err);
          this.loading = false;
        }
      })
    );
  }

  setFilter(tab: GalleryFilter): void {
    this.activeFilter.set(tab);
    const result = tab === 'All'
      ? this.all
      : this.all.filter(g => g.category === tab);
    this.filtered.set(result);
    console.log(`[GLORY-SERVICE] Gallery filtered by "${tab}" — ${result.length} results.`);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    console.log('[GLORY-SERVICE] GalleryComponent destroyed — subscriptions cleaned up.');
  }
}
