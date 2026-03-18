import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Award } from '../../core/models';
import { AwardDataService } from '../../core/services';
import { SeoService } from '../../core/seo/seo.service';

interface AwardYear {
  year: number;
  items: Award[];
}

const CATEGORY_ICON: Record<string, string> = {
  'Certification':           '🏅',
  'Partnership Badge':       '🤝',
  'Industry Recognition':    '🏆',
  'Government / Regulatory': '🏛️',
  'Academic':                '🎓',
  'Other':                   '⭐'
};

@Component({
  selector: 'app-awards',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Page Header -->
    <section class="page-header">
      <div class="max-w-3xl mx-auto">
        <p class="section-eyebrow text-glory-gold">Recognition &amp; Credentials</p>
        <h1 class="text-4xl font-bold mt-1">Awards &amp; Certifications</h1>
        <p class="text-white/60 mt-4 text-sm leading-relaxed">
          Industry recognitions, vendor certifications, and partnership badges
          earned by Glory Enterprises.
        </p>
      </div>
    </section>

    @if (loading) {
      <div class="py-24 text-center text-gray-400 text-sm">Loading awards...</div>
    } @else {

      <section class="py-16 px-6 bg-glory-light">
        <div class="max-w-5xl mx-auto">

          @if (grouped.length === 0) {
            <div class="text-center py-16 text-gray-400 text-sm">No awards to display.</div>
          } @else {
            @for (group of grouped; track group.year) {
              <!-- Year heading -->
              <div class="flex items-center gap-4 mb-6" [class.mt-14]="!$first">
                <span class="text-glory-blue font-bold text-2xl">{{ group.year }}</span>
                <div class="flex-1 h-px bg-gray-200"></div>
              </div>

              <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-2">
                @for (award of group.items; track award.id) {
                  <div class="card-hover p-6 flex flex-col">
                    <!-- Badge image or icon -->
                    @if (award.imageUrl) {
                      <img [src]="award.imageUrl" [alt]="award.title"
                           class="w-full h-36 object-contain bg-gray-50 rounded-lg mb-4 p-2" loading="lazy" />
                    } @else {
                      <div class="w-full h-36 bg-glory-blue/5 rounded-lg flex items-center justify-center text-5xl mb-4">
                        {{ categoryIcon(award.category) }}
                      </div>
                    }
                    <!-- Category badge -->
                    <span class="badge bg-glory-gold/15 text-amber-700 text-[10px] self-start mb-3">{{ award.category }}</span>
                    <h3 class="text-glory-blue font-bold text-sm leading-snug mb-2">{{ award.title }}</h3>
                    <p class="text-gray-400 text-xs mb-3 font-medium">{{ award.issuer }}</p>
                    <p class="text-gray-500 text-xs leading-relaxed flex-1">{{ award.description }}</p>
                  </div>
                }
              </div>
            }
          }

        </div>
      </section>

    }

    <!-- Trust bar -->
    @if (!loading && grouped.length > 0) {
      <section class="bg-white py-14 px-6 border-t border-gray-100">
        <div class="max-w-5xl mx-auto text-center">
          <p class="section-eyebrow">Why It Matters</p>
          <h2 class="text-2xl font-bold text-glory-blue mb-8">Credentials You Can Trust</h2>
          <div class="grid sm:grid-cols-3 gap-5">
            @for (point of trustPoints; track point.title) {
              <div class="card p-6 text-center">
                <div class="text-3xl mb-3">{{ point.icon }}</div>
                <p class="text-glory-blue font-semibold text-sm">{{ point.title }}</p>
                <p class="text-gray-500 text-xs mt-1.5 leading-relaxed">{{ point.desc }}</p>
              </div>
            }
          </div>
        </div>
      </section>
    }

    <!-- CTA -->
    <section class="bg-glory-blue py-20 px-6 text-center text-white">
      <h2 class="text-3xl font-bold mb-4">Work with a Certified Partner</h2>
      <p class="text-white/60 text-sm mb-8 max-w-xl mx-auto">
        Our certifications and partnerships ensure you receive vendor-backed,
        industry-recognised quality in every engagement.
      </p>
      <a routerLink="/contact" class="btn-gold">Start a Conversation</a>
    </section>
  `
})
export class AwardsComponent implements OnInit, OnDestroy {

  private awardData = inject(AwardDataService);
  private seo       = inject(SeoService);
  private sub = new Subscription();

  loading = true;
  grouped: AwardYear[] = [];

  trustPoints = [
    { icon: '✅', title: 'Vendor-Authorised',   desc: 'Certified directly by technology and equipment vendors — not self-declared.' },
    { icon: '🏛️', title: 'Government-Aligned',  desc: 'Programs aligned with NSDC frameworks and national skill development initiatives.' },
    { icon: '🔄', title: 'Continuously Updated', desc: 'Certifications renewed and expanded as our service portfolio grows.' }
  ];

  ngOnInit(): void {
    this.seo.set({
      title:        'Awards & Certifications',
      description:  'Industry recognitions, vendor certifications, and partnership badges earned by Glory Enterprises in IT training and EV infrastructure.',
      keywords:     'Glory Enterprises awards, IT training certifications India, EV partner certification, NSDC aligned training',
      canonicalUrl: 'https://gloryent.in/awards'
    });
    console.log('[GLORY-HOME] AwardsComponent initialised — fetching awards data.');

    this.sub.add(
      this.awardData.getPublished().subscribe({
        next: (items) => {
          this.grouped = this.groupByYear(items);
          this.loading = false;
          console.log(`[GLORY-SERVICE] AwardsComponent — ${items.length} published awards loaded, ${this.grouped.length} year groups.`);
        },
        error: (err) => {
          console.error('[GLORY-SERVICE] AwardsComponent — fetch error:', err);
          this.loading = false;
        }
      })
    );
  }

  private groupByYear(items: Award[]): AwardYear[] {
    const map = new Map<number, Award[]>();
    for (const item of items) {
      if (!map.has(item.year)) map.set(item.year, []);
      map.get(item.year)!.push(item);
    }
    return Array.from(map.entries())
      .sort(([a], [b]) => b - a)           // newest year first
      .map(([year, awards]) => ({ year, items: awards }));
  }

  categoryIcon(cat: string): string {
    return CATEGORY_ICON[cat] ?? '⭐';
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    console.log('[GLORY-SERVICE] AwardsComponent destroyed — subscriptions cleaned up.');
  }
}
