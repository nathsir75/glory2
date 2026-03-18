import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { News, NewsCategory } from '../../core/models';
import { NewsDataService } from '../../core/services';
import { SeoService } from '../../core/seo/seo.service';

type NewsFilter = 'All' | NewsCategory;

const CATEGORY_COLOURS: Record<NewsCategory, string> = {
  'Company News':        'bg-blue-50 text-blue-700',
  'Industry Update':     'bg-green-50 text-green-700',
  'Press Release':       'bg-purple-50 text-purple-700',
  'Event Announcement':  'bg-amber-50 text-amber-700',
  'Partnership':         'bg-teal-50 text-teal-700',
  'Other':               'bg-gray-100 text-gray-600'
};

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Page Header -->
    <section class="page-header">
      <div class="max-w-3xl mx-auto">
        <p class="section-eyebrow text-glory-gold">Latest Updates</p>
        <h1 class="text-4xl font-bold mt-1">News &amp; Announcements</h1>
        <p class="text-white/60 mt-4 text-sm leading-relaxed">
          Company news, industry updates, partnership announcements, and
          upcoming events from Glory Enterprises.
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
      <div class="py-24 text-center text-gray-400 text-sm">Loading news...</div>
    } @else {

      <section class="py-16 px-6 bg-glory-light">
        <div class="max-w-5xl mx-auto">

          @if (filtered().length === 0) {
            <div class="text-center py-16 text-gray-400 text-sm">
              No articles found for this category.
            </div>
          } @else {
            <div class="flex flex-col gap-6">
              @for (item of filtered(); track item.id) {
                <article class="card-hover overflow-hidden flex flex-col sm:flex-row">
                  <!-- Cover image -->
                  @if (item.imageUrl) {
                    <img [src]="item.imageUrl" [alt]="item.title"
                         class="w-full sm:w-56 h-44 sm:h-auto object-cover bg-gray-100 shrink-0" loading="lazy" />
                  } @else {
                    <div class="w-full sm:w-56 h-44 sm:h-auto bg-glory-blue/10 flex items-center justify-center text-4xl shrink-0">📰</div>
                  }
                  <!-- Content -->
                  <div class="p-6 flex flex-col flex-1">
                    <div class="flex items-center gap-3 mb-3 flex-wrap">
                      <span class="badge text-[10px] {{ categoryColour(item.category) }}">{{ item.category }}</span>
                      @if (item.publishedAt) {
                        <span class="text-[10px] text-gray-400">{{ formatDate(item.publishedAt) }}</span>
                      }
                    </div>
                    <h2 class="text-glory-blue font-bold text-base leading-snug mb-2">{{ item.title }}</h2>
                    <p class="text-gray-500 text-sm leading-relaxed flex-1">{{ item.summary }}</p>
                  </div>
                </article>
              }
            </div>
          }

        </div>
      </section>

    }

    <!-- CTA -->
    <section class="bg-glory-blue py-20 px-6 text-center text-white">
      <h2 class="text-3xl font-bold mb-4">Stay Updated</h2>
      <p class="text-white/60 text-sm mb-8 max-w-xl mx-auto">
        Have a project or partnership enquiry? We'd love to hear from you.
      </p>
      <a routerLink="/contact" class="btn-gold">Contact Us</a>
    </section>
  `
})
export class NewsComponent implements OnInit, OnDestroy {

  private newsData = inject(NewsDataService);
  private seo      = inject(SeoService);
  private sub = new Subscription();

  tabs: NewsFilter[] = ['All', 'Company News', 'Industry Update', 'Press Release', 'Event Announcement', 'Partnership', 'Other'];
  activeFilter = signal<NewsFilter>('All');

  loading = true;
  private all: News[] = [];
  filtered = signal<News[]>([]);

  ngOnInit(): void {
    this.seo.set({
      title:        'News & Announcements',
      description:  'Latest news, press releases, partnership announcements, and industry updates from Glory Enterprises.',
      keywords:     'Glory Enterprises news, EV infrastructure news India, IT training announcements, company updates',
      canonicalUrl: 'https://gloryent.in/news'
    });
    console.log('[GLORY-HOME] NewsComponent initialised — fetching news data.');

    this.sub.add(
      this.newsData.getPublished().subscribe({
        next: (items) => {
          this.all = items;
          this.filtered.set(items);
          this.loading = false;
          console.log(`[GLORY-SERVICE] NewsComponent — ${items.length} published articles loaded.`);
        },
        error: (err) => {
          console.error('[GLORY-SERVICE] NewsComponent — fetch error:', err);
          this.loading = false;
        }
      })
    );
  }

  setFilter(tab: NewsFilter): void {
    this.activeFilter.set(tab);
    const result = tab === 'All'
      ? this.all
      : this.all.filter(n => n.category === tab);
    this.filtered.set(result);
    console.log(`[GLORY-SERVICE] News filtered by "${tab}" — ${result.length} results.`);
  }

  categoryColour(cat: NewsCategory): string {
    return CATEGORY_COLOURS[cat] ?? 'bg-gray-100 text-gray-600';
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    console.log('[GLORY-SERVICE] NewsComponent destroyed — subscriptions cleaned up.');
  }
}
