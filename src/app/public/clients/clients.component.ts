import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription, forkJoin } from 'rxjs';
import { Client, Association, Testimonial } from '../../core/models';
import { ClientsDataService } from '../../core/services';
import { SeoService } from '../../core/seo/seo.service';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Page Header -->
    <section class="bg-[#1e3a5f] text-white py-16 px-6 text-center">
      <p class="text-[#f5a623] text-xs font-semibold uppercase tracking-widest mb-2">Our Network</p>
      <h1 class="text-4xl font-bold">Clients &amp; Associations</h1>
      <p class="text-gray-300 mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
        We are proud to work with leading organisations and technology partners
        across India's corporate and energy sectors.
      </p>
    </section>

    <!-- Client Sectors (static — not from service, UI-only) -->
    <section class="py-20 px-6 bg-[#f0f4f8]">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <p class="text-[#f5a623] text-xs font-semibold uppercase tracking-widest mb-2">Who We Serve</p>
          <h2 class="text-2xl font-bold text-[#1e3a5f]">Our Client Sectors</h2>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          @for (sector of sectors; track sector.label) {
            <div class="bg-white rounded-lg p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div class="text-3xl mb-3">{{ sector.icon }}</div>
              <p class="text-[#1e3a5f] font-semibold text-sm">{{ sector.label }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    @if (loading) {
      <div class="py-24 text-center text-gray-400 text-sm">Loading client data...</div>
    } @else {

      <!-- Clients Grid -->
      <section class="py-20 px-6 bg-white">
        <div class="max-w-5xl mx-auto">
          <div class="text-center mb-12">
            <p class="text-[#f5a623] text-xs font-semibold uppercase tracking-widest mb-2">Trusted By</p>
            <h2 class="text-2xl font-bold text-[#1e3a5f]">Our Clients</h2>
            <p class="text-gray-500 text-sm mt-2">
              Organisations that trust Glory Enterprises for training and consulting.
            </p>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            @for (client of clients; track client.id) {
              <div class="border border-gray-200 rounded-lg px-4 py-5 flex items-center justify-center hover:border-[#f5a623] transition-colors">
                <div class="text-center">
                  <div class="text-2xl mb-1">{{ client.icon }}</div>
                  <p class="text-[#1e3a5f] font-bold text-sm">{{ client.name }}</p>
                  <p class="text-gray-400 text-[10px] mt-0.5">{{ client.sector }}</p>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Associations -->
      <section class="py-20 px-6 bg-[#f0f4f8]">
        <div class="max-w-5xl mx-auto">
          <div class="text-center mb-12">
            <p class="text-[#f5a623] text-xs font-semibold uppercase tracking-widest mb-2">Partnerships</p>
            <h2 class="text-2xl font-bold text-[#1e3a5f]">Vendor &amp; Training Associations</h2>
            <p class="text-gray-500 text-sm mt-2">
              We operate as an authorised training partner for leading technology and energy vendors.
            </p>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (assoc of associations; track assoc.id) {
              <div class="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
                <div class="flex items-center gap-3 mb-3">
                  <span class="text-2xl">{{ assoc.icon }}</span>
                  <div>
                    <p class="text-[#1e3a5f] font-semibold text-sm">{{ assoc.name }}</p>
                    <p class="text-[#f5a623] text-[10px] font-semibold uppercase tracking-wider">
                      {{ assoc.type }}
                    </p>
                  </div>
                </div>
                <p class="text-gray-500 text-xs leading-relaxed">{{ assoc.desc }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Testimonials -->
      @if (testimonials.length > 0) {
        <section class="py-20 px-6 bg-white">
          <div class="max-w-5xl mx-auto">
            <div class="text-center mb-12">
              <p class="text-[#f5a623] text-xs font-semibold uppercase tracking-widest mb-2">What They Say</p>
              <h2 class="text-2xl font-bold text-[#1e3a5f]">Client Testimonials</h2>
            </div>
            <div class="grid md:grid-cols-3 gap-6">
              @for (t of testimonials; track t.authorName) {
                <div class="bg-[#f0f4f8] rounded-lg p-6 border border-gray-100">
                  <p class="text-gray-600 text-sm leading-relaxed mb-4">"{{ t.quote }}"</p>
                  <div class="border-t border-gray-200 pt-4">
                    <p class="text-[#1e3a5f] font-semibold text-sm">{{ t.authorName }}</p>
                    <p class="text-gray-400 text-xs">{{ t.authorRole }}</p>
                  </div>
                </div>
              }
            </div>
          </div>
        </section>
      }

    }

    <!-- CTA -->
    <section class="bg-[#1e3a5f] py-14 px-6 text-center text-white">
      <h2 class="text-2xl font-bold mb-4">Join Our Growing Client Network</h2>
      <a routerLink="/contact"
         class="bg-[#f5a623] text-[#1e3a5f] font-semibold px-8 py-3 rounded hover:bg-yellow-400 transition-colors inline-block">
        Partner With Us
      </a>
    </section>
  `
})
export class ClientsComponent implements OnInit, OnDestroy {

  private clientData = inject(ClientsDataService);
  private seo        = inject(SeoService);
  private sub = new Subscription();

  loading = true;
  clients:      Client[]      = [];
  associations: Association[] = [];
  testimonials: Testimonial[] = [];

  // Static UI-only — sector icons are display metadata, not domain data
  sectors = [
    { icon: '🏭', label: 'Manufacturing' },
    { icon: '💻', label: 'Information Technology' },
    { icon: '🏦', label: 'Banking & Finance' },
    { icon: '🏥', label: 'Healthcare' },
    { icon: '🚗', label: 'Automotive & EV' },
    { icon: '🏗️', label: 'Infrastructure' },
    { icon: '🎓', label: 'Education' },
    { icon: '🛒', label: 'Retail & Logistics' }
  ];

  ngOnInit(): void {
    this.seo.set({
      title:       'Clients & Associations',
      description: 'Glory Enterprises works with leading organisations across IT, manufacturing, banking, and energy sectors. Authorised training partner for top technology vendors.',
      keywords:    'Glory Enterprises clients, IT training partners India, vendor authorised training, technology associations',
      canonicalUrl: 'https://gloryent.in/clients'
    });
    console.log('[GLORY-SERVICE] ClientsComponent initialised — fetching client data.');

    // Load all three in parallel with forkJoin
    this.sub.add(
      forkJoin({
        clients:      this.clientData.getAllClients(),
        associations: this.clientData.getAllAssociations(),
        testimonials: this.clientData.getTestimonials()
      }).subscribe({
        next: ({ clients, associations, testimonials }) => {
          this.clients      = clients;
          this.associations = associations;
          this.testimonials = testimonials;
          this.loading      = false;
          console.log(`[GLORY-SERVICE] ClientsComponent — data ready.`,
            `Clients:${clients.length} Associations:${associations.length} Testimonials:${testimonials.length}`);
        },
        error: (err) => {
          console.error('[GLORY-SERVICE] ClientsComponent — fetch error:', err);
          this.loading = false;
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    console.log('[GLORY-SERVICE] ClientsComponent destroyed — subscriptions cleaned up.');
  }
}
