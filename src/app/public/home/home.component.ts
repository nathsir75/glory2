import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `

    <!-- ═══════════════════════════════════════════════
         SECTION 1 — HERO
    ═══════════════════════════════════════════════ -->
    <section class="relative text-white overflow-hidden" style="min-height: 600px;">

      <!-- Video Background -->
      <video
        class="absolute inset-0 w-full h-full object-cover"
        autoplay muted loop playsinline
        poster="https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=1260">
        <source src="https://videos.pexels.com/video-files/9588287/9588287-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        <source src="https://videos.pexels.com/video-files/7578545/7578545-uhd_2560_1440_25fps.mp4" type="video/mp4" />
      </video>

      <!-- Minimal overlay — video fully visible, left side slightly darker for text legibility -->
      <div class="absolute inset-0" style="background: linear-gradient(100deg, rgba(5,12,25,0.62) 0%, rgba(5,12,25,0.18) 55%, rgba(5,12,25,0.10) 100%);"></div>

      <div class="relative max-w-6xl mx-auto px-6 py-28 md:py-36 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span class="inline-block bg-[#f5a623] text-[#1e3a5f] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-5">
            Corporate IT Training &amp; Energy Solutions
          </span>
          <h1 class="text-4xl md:text-5xl font-bold leading-tight mb-5" style="text-shadow: 0 2px 12px rgba(0,0,0,0.6);">
            Engineering Skills.<br />
            Powering the<br />
            <span class="text-[#f5a623]">Future of India.</span>
          </h1>
          <p class="text-white text-base leading-relaxed mb-8 max-w-lg" style="text-shadow: 0 1px 6px rgba(0,0,0,0.5);">
            Glory Enterprises delivers certified IT training, technology consulting,
            and turnkey EV charging infrastructure — built for corporate India.
          </p>
          <div class="flex flex-wrap gap-4">
            <a routerLink="/services" (click)="onHeroCtaClick('Explore Services')" class="btn-gold">Explore Services</a>
            <a routerLink="/contact"  (click)="onHeroCtaClick('Get in Touch')"     class="btn-ghost">Get in Touch</a>
          </div>
        </div>

        <!-- Hero right — domain pillars -->
        <div class="hidden md:grid grid-cols-2 gap-4">
          @for (pillar of heroPillars; track pillar.label) {
            <div style="background: rgba(5,12,25,0.72); border: 1px solid rgba(245,166,35,0.35); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);" class="rounded-xl p-5 shadow-xl">
              <div class="text-2xl mb-3">{{ pillar.icon }}</div>
              <p class="text-white font-bold text-sm mb-1">{{ pillar.label }}</p>
              <p class="text-[#f5a623]/80 text-xs leading-relaxed">{{ pillar.sub }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         SECTION 2 — COMPANY HIGHLIGHTS (STATS BAR)
    ═══════════════════════════════════════════════ -->
    <section class="bg-glory-gold">
      <div class="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-glory-blue">
        @for (stat of stats; track stat.label) {
          <div class="flex flex-col items-center">
            <span class="text-3xl font-bold">{{ stat.value }}</span>
            <span class="text-xs font-semibold uppercase tracking-wider mt-1 opacity-80">{{ stat.label }}</span>
          </div>
        }
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         SECTION 3 — SERVICES SUMMARY
    ═══════════════════════════════════════════════ -->
    <section class="py-24 px-6 bg-glory-light">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-14">
          <p class="section-eyebrow">What We Deliver</p>
          <h2 class="text-3xl font-bold text-glory-blue">Our Service Domains</h2>
          <p class="text-gray-500 text-sm mt-3 max-w-xl mx-auto">Three focused domains. One trusted partner.</p>
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          @for (svc of services; track svc.title) {
            <div class="card-hover p-8 group flex flex-col">
              <div class="w-11 h-11 rounded-lg bg-glory-blue flex items-center justify-center text-lg mb-5 group-hover:bg-glory-gold transition-colors duration-200 shrink-0">
                {{ svc.icon }}
              </div>
              <h3 class="text-glory-blue font-bold text-base mb-2">{{ svc.title }}</h3>
              <p class="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{{ svc.desc }}</p>
              <ul class="flex flex-col gap-1.5 mb-5">
                @for (item of svc.items; track item) {
                  <li class="text-xs text-gray-500 flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-glory-gold shrink-0"></span>
                    {{ item }}
                  </li>
                }
              </ul>
              <a routerLink="/services" (click)="onServiceClick(svc.title)"
                 class="text-xs font-semibold text-glory-blue hover:text-glory-gold transition-colors duration-150">
                Learn more →
              </a>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         SECTION 4 — WHY CHOOSE GLORY ENTERPRISES
    ═══════════════════════════════════════════════ -->
    <section class="py-24 px-6 bg-white">
      <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <!-- Left — differentiators -->
        <div>
          <p class="section-eyebrow">Why Glory</p>
          <h2 class="text-3xl font-bold text-glory-blue mb-4">Built for Corporate India</h2>
          <p class="text-gray-500 text-sm leading-relaxed mb-8">
            We combine deep technical expertise with a practical, outcome-driven approach —
            whether you need to upskill a 500-person team or deploy EV chargers across a fleet.
          </p>
          <div class="flex flex-col gap-3">
            @for (point of whyUs; track point.title) {
              <div class="flex items-start gap-4 p-4 rounded-lg bg-glory-light border border-gray-100">
                <div class="w-8 h-8 rounded bg-glory-blue flex items-center justify-center text-glory-gold text-sm shrink-0 font-bold">
                  {{ point.icon }}
                </div>
                <div>
                  <p class="text-glory-blue font-semibold text-sm">{{ point.title }}</p>
                  <p class="text-gray-500 text-xs mt-0.5 leading-relaxed">{{ point.desc }}</p>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Right — trust panel -->
        <div class="flex flex-col gap-4">
          <div class="bg-glory-blue rounded-card p-8 text-white text-center">
            <p class="section-eyebrow text-glory-gold">Our Reach</p>
            <div class="grid grid-cols-2 gap-6 mt-2">
              @for (stat of trustStats; track stat.label) {
                <div>
                  <p class="text-3xl font-bold">{{ stat.value }}</p>
                  <p class="text-white/50 text-xs mt-1">{{ stat.label }}</p>
                </div>
              }
            </div>
          </div>
          <div class="card p-6">
            <p class="text-glory-blue font-semibold text-sm mb-3">Delivery Modes</p>
            <div class="flex flex-wrap gap-2">
              @for (mode of deliveryModes; track mode) {
                <span class="bg-glory-light border border-gray-200 text-glory-blue text-xs font-medium px-3 py-1.5 rounded-full">
                  {{ mode }}
                </span>
              }
            </div>
          </div>
          <div class="bg-glory-gold/10 border border-glory-gold/30 rounded-card p-5">
            <p class="text-glory-blue font-semibold text-sm mb-1">Vendor-Authorised Training</p>
            <p class="text-gray-600 text-xs leading-relaxed">
              Certified instructors. Authorised partner programs. Industry-recognised credentials for your team.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         SECTION 5 — FEATURED PROJECTS SNAPSHOT
    ═══════════════════════════════════════════════ -->
    <section class="py-24 px-6 bg-glory-light">
      <div class="max-w-6xl mx-auto">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p class="section-eyebrow">Our Work</p>
            <h2 class="text-3xl font-bold text-glory-blue">Featured Projects</h2>
          </div>
          <a routerLink="/projects" (click)="onViewAllProjects()"
             class="text-sm font-semibold text-glory-blue hover:text-glory-gold transition-colors shrink-0">
            View all projects →
          </a>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (project of featuredProjects; track project.title) {
            <div class="card-hover overflow-hidden flex flex-col">
              <div class="bg-glory-blue px-5 py-3.5 flex items-center justify-between shrink-0">
                <div class="flex items-center gap-2">
                  <span class="text-lg">{{ project.icon }}</span>
                  <span class="text-glory-gold text-[10px] font-semibold uppercase tracking-wider">{{ project.category }}</span>
                </div>
                <span class="badge" [class]="statusClass(project.status)">{{ project.status }}</span>
              </div>
              <div class="p-5 flex flex-col flex-1">
                <h3 class="text-glory-blue font-semibold text-sm mb-1">{{ project.title }}</h3>
                <p class="text-gray-400 text-xs mb-3 flex items-center gap-1">
                  <span class="text-[10px]">📍</span> {{ project.location }}
                </p>
                <p class="text-gray-500 text-xs leading-relaxed flex-1">{{ project.desc }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         SECTION 6 — CTA BANNER
    ═══════════════════════════════════════════════ -->
    <section class="bg-glory-blue py-24 px-6 relative overflow-hidden">
      <div class="absolute inset-0 opacity-[0.04]"
           style="background-image: linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px); background-size: 40px 40px;">
      </div>
      <div class="relative max-w-3xl mx-auto text-center text-white">
        <p class="section-eyebrow text-glory-gold">Take the Next Step</p>
        <h2 class="text-3xl md:text-4xl font-bold mt-2 mb-5 leading-tight">
          Ready to Build a Future-Ready Organisation?
        </h2>
        <p class="text-white/60 text-sm leading-relaxed mb-10 max-w-2xl mx-auto">
          Whether you need to certify your engineering team, deploy EV charging infrastructure,
          or define your digital strategy — Glory Enterprises is your execution partner.
        </p>
        <div class="flex flex-wrap gap-4 justify-center">
          <a routerLink="/contact" (click)="onCtaClick('Request a Proposal')" class="btn-gold">Request a Proposal</a>
          <a routerLink="/services" (click)="onCtaClick('Browse Services')"   class="btn-ghost">Browse Services</a>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════
         SECTION 7 — CONTACT SUMMARY
    ═══════════════════════════════════════════════ -->
    <section class="py-24 px-6 bg-white">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <p class="section-eyebrow">Reach Us</p>
          <h2 class="text-3xl font-bold text-glory-blue">Let's Start a Conversation</h2>
        </div>
        <div class="grid sm:grid-cols-3 gap-5 mb-10">
          @for (c of contactCards; track c.label) {
            <div class="card flex flex-col items-center text-center p-7">
              <div class="w-11 h-11 rounded-full bg-glory-blue flex items-center justify-center text-glory-gold text-lg mb-4">
                {{ c.icon }}
              </div>
              <p class="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1">{{ c.label }}</p>
              <p class="text-glory-blue font-semibold text-sm">{{ c.value }}</p>
            </div>
          }
        </div>
        <div class="text-center">
          <a routerLink="/contact" (click)="onCtaClick('Send Enquiry')" class="btn-primary">Send an Enquiry</a>
        </div>
      </div>
    </section>

  `
})
export class HomeComponent implements OnInit {

  private seo = inject(SeoService);
  // ── Section 1: Hero pillars ──────────────────────────────────────────
  heroPillars = [
    { icon: '🎓', label: 'IT Training',       sub: 'Certified, vendor-authorised programs' },
    { icon: '💼', label: 'Consulting',         sub: 'Technology strategy & advisory' },
    { icon: '⚡', label: 'EV Infrastructure',  sub: 'Turnkey charger installation' },
    { icon: '🔋', label: 'Energy Futures',     sub: 'Solar, battery & green skills' }
  ];

  // ── Section 2: Stats ─────────────────────────────────────────────────
  stats = [
    { value: '200+', label: 'Professionals Trained' },
    { value: '15+',  label: 'Corporate Clients' },
    { value: '10+',  label: 'EV Projects Delivered' },
    { value: '5+',   label: 'Vendor Partnerships' }
  ];

  // ── Section 3: Services ──────────────────────────────────────────────
  services = [
    {
      icon: '🎓',
      title: 'Corporate IT Training',
      desc: 'Vendor-authorised, instructor-led programs designed for enterprise engineering and IT teams.',
      items: ['Cloud (AWS / Azure / GCP)', 'Cybersecurity & Ethical Hacking', 'Full Stack Development', 'Data Science & AI Fundamentals']
    },
    {
      icon: '💼',
      title: 'Technology Consulting',
      desc: 'Strategic advisory and hands-on consulting to accelerate digital transformation and technology adoption.',
      items: ['Digital Transformation Roadmap', 'Architecture Reviews', 'IT Vendor Selection', 'Process Automation']
    },
    {
      icon: '⚡',
      title: 'EV & Energy Solutions',
      desc: 'End-to-end EV charging infrastructure projects and upcoming skill development for the clean energy sector.',
      items: ['AC / DC Charger Installation', 'Site Survey & Load Analysis', 'EV Technology Training (Soon)', 'Solar & Battery Consulting (Soon)']
    }
  ];

  // ── Section 4: Why Us ────────────────────────────────────────────────
  whyUs = [
    {
      icon: '✓',
      title: 'Certified & Vendor-Authorised',
      desc: 'Authorised training partner for leading technology vendors. Recognised certifications for your team.'
    },
    {
      icon: '⚙',
      title: 'Hands-On, Engineering-First',
      desc: 'Project-based learning with real-world labs. No theory-only programs.'
    },
    {
      icon: '🔄',
      title: 'Flexible Delivery',
      desc: 'On-site, online, or hybrid — structured around your team\'s schedule and location.'
    },
    {
      icon: '📋',
      title: 'End-to-End Project Ownership',
      desc: 'From site survey to commissioning for EV projects. From needs analysis to post-training support for learning programs.'
    }
  ];

  trustStats = [
    { value: '10+',  label: 'Years Experience' },
    { value: '200+', label: 'Trained Professionals' },
    { value: '15+',  label: 'Enterprise Clients' },
    { value: '10+',  label: 'EV Installations' }
  ];

  deliveryModes = ['On-Site Training', 'Live Online', 'Hybrid', 'Self-Paced (Soon)'];

  // ── Section 5: Featured Projects ─────────────────────────────────────
  featuredProjects = [
    {
      icon: '⚡',
      category: 'EV Infrastructure',
      title: 'Commercial EV Charging Station — Navi Mumbai',
      location: 'Navi Mumbai, Maharashtra',
      desc: '4 AC + 2 DC fast chargers at a commercial complex. Full turnkey delivery including civil coordination.',
      status: 'Completed'
    },
    {
      icon: '🎓',
      category: 'IT Training',
      title: 'Cloud Fundamentals Bootcamp',
      location: 'Delhi, India',
      desc: '5-day AWS Cloud Practitioner bootcamp for 40 engineers at a mid-size IT services firm.',
      status: 'Completed'
    },
    {
      icon: '💼',
      category: 'Consulting',
      title: 'Digital Transformation Roadmap',
      location: 'Navi Mumbai, Maharashtra',
      desc: '3-year digital strategy for a manufacturing company transitioning to cloud-first operations.',
      status: 'Completed'
    }
  ];

  // ── Section 7: Contact ───────────────────────────────────────────────
  contactCards = [
    { icon: '✉️', label: 'Email',    value: 'info@gloryent.in' },
    { icon: '🌐', label: 'Website',  value: 'www.gloryent.in' },
    { icon: '📍', label: 'Location', value: 'Delhi | Navi Mumbai, India' }
  ];

  // ── Lifecycle ────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.seo.set({
      title:       'Corporate IT Training, Consulting & EV Solutions',
      description: 'Glory Enterprises delivers certified IT training, technology consulting, and turnkey EV charger installation for corporate India. Based in Delhi | Navi Mumbai.',
      keywords:    'corporate IT training Delhi, EV charger installation Navi Mumbai, technology consulting India, AWS training, cybersecurity training',
      canonicalUrl: 'https://gloryent.in/'
    });
    console.log('[GLORY-HOME] HomeComponent loaded.');
    console.log('[GLORY-HOME] Sections: hero, highlights, services, why-us, projects, cta, contact.');
  }

  // ── CTA Handlers ─────────────────────────────────────────────────────
  onHeroCtaClick(label: string): void {
    console.log(`[GLORY-HOME] Hero CTA clicked: "${label}"`);
  }

  onServiceClick(title: string): void {
    console.log(`[GLORY-HOME] Service card clicked: "${title}"`);
  }

  onViewAllProjects(): void {
    console.log('[GLORY-HOME] "View all projects" clicked.');
  }

  onCtaClick(label: string): void {
    console.log(`[GLORY-HOME] CTA clicked: "${label}"`);
  }

  statusClass(status: string): string {
    const map: Record<string, string> = {
      'Completed': 'bg-green-400/20 text-green-300',
      'Ongoing':   'bg-blue-400/20 text-blue-300',
      'Upcoming':  'bg-yellow-400/20 text-yellow-300'
    };
    return map[status] ?? 'bg-gray-400/20 text-gray-300';
  }
}
