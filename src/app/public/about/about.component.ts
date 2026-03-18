import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo/seo.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Page Header -->
    <section class="page-header">
      <div class="max-w-3xl mx-auto">
        <p class="section-eyebrow text-glory-gold">Who We Are</p>
        <h1 class="text-4xl font-bold mt-1">About Glory Enterprises</h1>
        <p class="text-white/60 mt-4 text-sm leading-relaxed">
          A trusted corporate training and technology consulting firm, committed to building
          future-ready professionals and organisations across India.
        </p>
      </div>
    </section>

    <!-- Story -->
    <section class="py-24 px-6 bg-white">
      <div class="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p class="section-eyebrow">Our Story</p>
          <h2 class="text-3xl font-bold text-glory-blue mb-4">Built on Expertise. Driven by Purpose.</h2>
          <p class="text-gray-500 text-sm leading-relaxed mb-4">
            Glory Enterprises was founded with a clear mission — to bridge the gap between
            industry demand and workforce capability. Starting with corporate IT training,
            we have grown into a multi-domain organisation serving clients across technology,
            consulting, and emerging energy sectors.
          </p>
          <p class="text-gray-500 text-sm leading-relaxed">
            Today, we operate as an authorised training partner for leading technology vendors,
            deliver EV charger installation projects, and are actively building skill development
            programs for the next generation of energy professionals.
          </p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          @for (stat of stats; track stat.label) {
            <div class="card p-6 text-center">
              <p class="text-3xl font-bold text-glory-blue">{{ stat.value }}</p>
              <p class="text-xs text-gray-500 mt-1.5">{{ stat.label }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="py-24 px-6 bg-glory-light">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <p class="section-eyebrow">Our Direction</p>
          <h2 class="text-3xl font-bold text-glory-blue">Mission &amp; Vision</h2>
        </div>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="card p-8">
            <div class="text-3xl mb-4">🎯</div>
            <h3 class="text-glory-blue font-bold text-base mb-3">Our Mission</h3>
            <p class="text-gray-500 text-sm leading-relaxed">
              To empower individuals and organisations with the skills, knowledge, and
              infrastructure needed to thrive in a technology-driven and sustainable future.
            </p>
          </div>
          <div class="card p-8">
            <div class="text-3xl mb-4">🔭</div>
            <h3 class="text-glory-blue font-bold text-base mb-3">Our Vision</h3>
            <p class="text-gray-500 text-sm leading-relaxed">
              To be India's most trusted partner for corporate technology training and
              next-generation energy solutions — from IT classrooms to EV charging stations.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values -->
    <section class="py-24 px-6 bg-white">
      <div class="max-w-5xl mx-auto">
        <div class="text-center mb-12">
          <p class="section-eyebrow">What Drives Us</p>
          <h2 class="text-3xl font-bold text-glory-blue">Our Core Values</h2>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-5">
          @for (value of values; track value.title) {
            <div class="card text-center p-6">
              <div class="text-3xl mb-3">{{ value.icon }}</div>
              <p class="text-glory-blue font-semibold text-sm">{{ value.title }}</p>
              <p class="text-gray-500 text-xs mt-1.5 leading-relaxed">{{ value.desc }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-glory-blue py-20 px-6 text-center text-white">
      <h2 class="text-3xl font-bold mb-5">Let's Build Something Together</h2>
      <a routerLink="/contact" class="btn-gold">Talk to Us</a>
    </section>
  `
})
export class AboutComponent implements OnInit {

  private seo = inject(SeoService);
  stats = [
    { value: '10+',  label: 'Years of Experience' },
    { value: '200+', label: 'Professionals Trained' },
    { value: '15+',  label: 'Corporate Clients' },
    { value: '10+',  label: 'EV Projects' }
  ];

  values = [
    { icon: '🏆', title: 'Excellence',   desc: 'Highest standards in every engagement' },
    { icon: '🤝', title: 'Partnership',  desc: 'Long-term relationships over transactions' },
    { icon: '💡', title: 'Innovation',   desc: 'Embracing new technologies proactively' },
    { icon: '🌱', title: 'Sustainability', desc: 'Building a greener, smarter future' }
  ];

  ngOnInit(): void {
    this.seo.set({
      title:       'About Us',
      description: 'Learn about Glory Enterprises — a trusted corporate IT training and technology consulting firm based in Pune, India. Our mission, values, and story.',
      keywords:    'about Glory Enterprises, corporate training company Pune, IT consulting firm India',
      canonicalUrl: 'https://gloryent.in/about'
    });
    console.log('[GLORY-HOME] AboutComponent loaded.');
  }
}
