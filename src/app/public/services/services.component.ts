import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Service } from '../../core/models';
import { ServicesDataService } from '../../core/services';
import { SeoService } from '../../core/seo/seo.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Page Header -->
    <section class="page-header">
      <div class="max-w-3xl mx-auto">
        <p class="section-eyebrow text-glory-gold">What We Offer</p>
        <h1 class="text-4xl font-bold mt-1">Our Services</h1>
        <p class="text-white/60 mt-4 text-sm leading-relaxed">
          From corporate IT training to EV infrastructure — Glory Enterprises delivers
          end-to-end solutions for modern businesses.
        </p>
      </div>
    </section>

    @if (loading) {
      <div class="py-24 text-center text-gray-400 text-sm">Loading services...</div>
    } @else {

      <!-- IT Training -->
      <section class="py-24 px-6 bg-glory-light">
        <div class="max-w-5xl mx-auto">
          <div class="mb-10">
            <p class="section-eyebrow">Domain 01</p>
            <h2 class="text-3xl font-bold text-glory-blue">Corporate IT Training</h2>
            <p class="text-gray-500 text-sm mt-2 max-w-2xl">
              Vendor-authorised, instructor-led training programs designed for enterprise teams.
              Delivered on-site, online, or hybrid.
            </p>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            @for (s of itTraining; track s.id) {
              <div class="card-hover p-6">
                <div class="text-2xl mb-3">{{ s.icon }}</div>
                <h3 class="text-glory-blue font-semibold text-sm mb-1.5">{{ s.title }}</h3>
                <p class="text-gray-500 text-xs leading-relaxed">{{ s.desc }}</p>
                <div class="flex flex-wrap gap-1 mt-3">
                  @for (mode of s.deliveryModes; track mode) {
                    <span class="text-[10px] bg-glory-light text-gray-500 px-2 py-0.5 rounded-full">{{ mode }}</span>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Consulting -->
      <section class="py-24 px-6 bg-white">
        <div class="max-w-5xl mx-auto">
          <div class="mb-10">
            <p class="section-eyebrow">Domain 02</p>
            <h2 class="text-3xl font-bold text-glory-blue">Software &amp; Technology Consulting</h2>
            <p class="text-gray-500 text-sm mt-2 max-w-2xl">
              Strategic technology advisory and hands-on consulting to accelerate your digital journey.
            </p>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            @for (s of consulting; track s.id) {
              <div class="card-hover p-6">
                <div class="text-2xl mb-3">{{ s.icon }}</div>
                <h3 class="text-glory-blue font-semibold text-sm mb-1.5">{{ s.title }}</h3>
                <p class="text-gray-500 text-xs leading-relaxed">{{ s.desc }}</p>
                <div class="flex flex-wrap gap-1 mt-3">
                  @for (mode of s.deliveryModes; track mode) {
                    <span class="text-[10px] bg-glory-light text-gray-500 px-2 py-0.5 rounded-full border border-gray-200">{{ mode }}</span>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- EV & Energy -->
      <section class="py-24 px-6 bg-glory-light">
        <div class="max-w-5xl mx-auto">
          <div class="mb-10">
            <p class="section-eyebrow">Domain 03</p>
            <h2 class="text-3xl font-bold text-glory-blue">EV &amp; Energy Solutions</h2>
            <p class="text-gray-500 text-sm mt-2 max-w-2xl">
              Turnkey EV charger installation and upcoming skill development programs
              for the clean energy sector.
            </p>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            @for (s of evEnergy; track s.id) {
              <div class="card-hover p-6">
                <div class="text-2xl mb-3">{{ s.icon }}</div>
                <h3 class="text-glory-blue font-semibold text-sm mb-1.5">{{ s.title }}</h3>
                <p class="text-gray-500 text-xs leading-relaxed">{{ s.desc }}</p>
                @if (s.status === 'Coming Soon') {
                  <span class="inline-block mt-3 badge bg-glory-gold/15 text-amber-700">Coming Soon</span>
                }
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Delivery Model -->
      <section class="py-24 px-6 bg-white">
        <div class="max-w-5xl mx-auto text-center">
          <p class="section-eyebrow">How We Deliver</p>
          <h2 class="text-3xl font-bold text-glory-blue mb-12">Flexible Delivery Models</h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            @for (model of deliveryModels; track model.title) {
              <div class="card p-7 text-center">
                <div class="text-3xl mb-3">{{ model.icon }}</div>
                <p class="text-glory-blue font-semibold text-sm">{{ model.title }}</p>
                <p class="text-gray-500 text-xs mt-1.5 leading-relaxed">{{ model.desc }}</p>
              </div>
            }
          </div>
        </div>
      </section>

    }

    <!-- CTA -->
    <section class="bg-glory-blue py-20 px-6 text-center text-white">
      <h2 class="text-3xl font-bold mb-4">Need a Custom Training Program?</h2>
      <p class="text-white/60 text-sm mb-8 max-w-xl mx-auto">
        We design bespoke programs tailored to your team's skill gaps and business goals.
      </p>
      <a routerLink="/contact" class="btn-gold">Request a Proposal</a>
    </section>
  `
})
export class ServicesComponent implements OnInit, OnDestroy {

  private svcData = inject(ServicesDataService);
  private seo     = inject(SeoService);
  private sub = new Subscription();

  loading = true;
  itTraining:  Service[] = [];
  consulting:  Service[] = [];
  evEnergy:    Service[] = [];

  deliveryModels = [
    { icon: '🏢', title: 'On-Site',  desc: 'Instructor-led training at your premises' },
    { icon: '💻', title: 'Online',   desc: 'Live virtual sessions with full interactivity' },
    { icon: '🔄', title: 'Hybrid',   desc: 'Blended model combining both formats' }
  ];

  ngOnInit(): void {
    this.seo.set({
      title:       'Services',
      description: 'Explore Glory Enterprises services: vendor-authorised IT training (AWS, Azure, Cybersecurity), technology consulting, and EV charger installation across India.',
      keywords:    'IT training services India, AWS certification training, EV charger installation Pune, technology consulting services, cybersecurity training',
      canonicalUrl: 'https://gloryent.in/services'
    });
    console.log('[GLORY-SERVICE] ServicesComponent initialised — fetching service data.');

    this.sub.add(
      this.svcData.getAll().subscribe({
        next: (services) => {
          this.itTraining = services.filter(s => s.domain === 'IT Training');
          this.consulting  = services.filter(s => s.domain === 'Consulting');
          this.evEnergy    = services.filter(s => s.domain === 'EV & Energy');
          this.loading     = false;
          console.log('[GLORY-SERVICE] ServicesComponent — data ready.',
            `IT:${this.itTraining.length} Consulting:${this.consulting.length} EV:${this.evEnergy.length}`);
        },
        error: (err) => {
          console.error('[GLORY-SERVICE] ServicesComponent — fetch error:', err);
          this.loading = false;
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    console.log('[GLORY-SERVICE] ServicesComponent destroyed — subscriptions cleaned up.');
  }
}
