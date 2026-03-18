import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Activity, ActivityCategory } from '../../core/models';
import { ActivityDataService } from '../../core/services';
import { SeoService } from '../../core/seo/seo.service';

type ActivityFilter = 'All' | ActivityCategory;

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Page Header -->
    <section class="page-header">
      <div class="max-w-3xl mx-auto">
        <p class="section-eyebrow text-glory-gold">What We Do</p>
        <h1 class="text-4xl font-bold mt-1">Activities</h1>
        <p class="text-white/60 mt-4 text-sm leading-relaxed">
          Workshops, seminars, training camps, and community outreach programs
          conducted by Glory Enterprises across Maharashtra.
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
      <div class="py-24 text-center text-gray-400 text-sm">Loading activities...</div>
    } @else {

      <section class="py-16 px-6 bg-glory-light">
        <div class="max-w-5xl mx-auto">

          @if (filtered().length === 0) {
            <div class="text-center py-16 text-gray-400 text-sm">
              No activities found for this category.
            </div>
          } @else {
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (item of filtered(); track item.id) {
                <div class="card-hover overflow-hidden flex flex-col">
                  <!-- Image -->
                  @if (item.imageUrl) {
                    <img [src]="item.imageUrl" [alt]="item.title"
                         class="w-full h-44 object-cover bg-gray-100" loading="lazy" />
                  } @else {
                    <div class="w-full h-44 bg-glory-blue/10 flex items-center justify-center text-3xl">📅</div>
                  }
                  <!-- Body -->
                  <div class="p-5 flex flex-col flex-1">
                    <div class="flex items-center justify-between mb-2">
                      <span class="badge bg-glory-gold/15 text-amber-700 text-[10px]">{{ item.category }}</span>
                      <span class="text-[10px] text-gray-400">{{ formatDate(item.activityDate) }}</span>
                    </div>
                    <h3 class="text-glory-blue font-semibold text-sm mb-2 leading-snug">{{ item.title }}</h3>
                    <p class="text-gray-400 text-xs mb-3 flex items-center gap-1">
                      <span>📍</span> {{ item.location }}
                    </p>
                    <p class="text-gray-500 text-xs leading-relaxed flex-1 line-clamp-3">{{ item.description }}</p>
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
      <h2 class="text-3xl font-bold mb-4">Want to Attend or Host an Event?</h2>
      <p class="text-white/60 text-sm mb-8 max-w-xl mx-auto">
        We regularly conduct workshops, seminars, and training programs.
        Reach out to discuss a custom event for your organisation.
      </p>
      <a routerLink="/contact" class="btn-gold">Get in Touch</a>
    </section>
  `
})
export class ActivitiesComponent implements OnInit, OnDestroy {

  private activityData = inject(ActivityDataService);
  private seo          = inject(SeoService);
  private sub = new Subscription();

  tabs: ActivityFilter[] = ['All', 'Workshop', 'Seminar', 'Training Camp', 'Corporate Event', 'Community Outreach', 'Other'];
  activeFilter = signal<ActivityFilter>('All');

  loading = true;
  private all: Activity[] = [];
  filtered = signal<Activity[]>([]);

  ngOnInit(): void {
    this.seo.set({
      title:        'Activities',
      description:  'Explore workshops, seminars, training camps, and community outreach programs conducted by Glory Enterprises across Maharashtra.',
      keywords:     'Glory Enterprises activities, EV workshops Pune, IT training events Maharashtra, corporate seminars',
      canonicalUrl: 'https://gloryent.in/activities'
    });
    console.log('[GLORY-HOME] ActivitiesComponent initialised — fetching activity data.');

    this.sub.add(
      this.activityData.getPublished().subscribe({
        next: (items) => {
          this.all = items;
          this.filtered.set(items);
          this.loading = false;
          console.log(`[GLORY-SERVICE] ActivitiesComponent — ${items.length} published activities loaded.`);
        },
        error: (err) => {
          console.error('[GLORY-SERVICE] ActivitiesComponent — fetch error:', err);
          this.loading = false;
        }
      })
    );
  }

  setFilter(tab: ActivityFilter): void {
    this.activeFilter.set(tab);
    const result = tab === 'All'
      ? this.all
      : this.all.filter(a => a.category === tab);
    this.filtered.set(result);
    console.log(`[GLORY-SERVICE] Activities filtered by "${tab}" — ${result.length} results.`);
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    console.log('[GLORY-SERVICE] ActivitiesComponent destroyed — subscriptions cleaned up.');
  }
}
