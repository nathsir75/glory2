import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-glory-blue text-white mt-auto" role="contentinfo">
      <div class="max-w-6xl mx-auto px-6 py-14">

        <!-- 4-column grid -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">

          <!-- Brand -->
          <div class="col-span-2 md:col-span-1">
            <p class="text-glory-gold font-bold text-lg mb-3">Glory Enterprises</p>
            <p class="text-sm text-white/60 leading-relaxed mb-5">
              Corporate IT training, technology consulting, and next-generation
              energy solutions — empowering businesses across India.
            </p>
            <address class="not-italic flex flex-col gap-2 text-xs text-white/50">
              <a href="mailto:info@gloryent.in"
                 class="hover:text-glory-gold transition-colors duration-150">info&#64;gloryent.in</a>
              <a href="https://gloryent.in" target="_blank" rel="noopener"
                 class="hover:text-glory-gold transition-colors duration-150">www.gloryent.in</a>
              <span>Delhi | Navi Mumbai, India</span>
            </address>
          </div>

          <!-- Company -->
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">Company</p>
            <ul class="flex flex-col gap-2.5 text-sm">
              <li><a routerLink="/"        class="text-white/70 hover:text-glory-gold transition-colors duration-150">Home</a></li>
              <li><a routerLink="/about"   class="text-white/70 hover:text-glory-gold transition-colors duration-150">About Us</a></li>
              <li><a routerLink="/clients" class="text-white/70 hover:text-glory-gold transition-colors duration-150">Clients</a></li>
              <li><a routerLink="/awards"  class="text-white/70 hover:text-glory-gold transition-colors duration-150">Awards</a></li>
              <li><a routerLink="/contact" class="text-white/70 hover:text-glory-gold transition-colors duration-150">Contact</a></li>
            </ul>
          </div>

          <!-- Services & Work -->
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">Services &amp; Work</p>
            <ul class="flex flex-col gap-2.5 text-sm">
              <li><a routerLink="/services"    class="text-white/70 hover:text-glory-gold transition-colors duration-150">Services</a></li>
              <li><a routerLink="/projects"    class="text-white/70 hover:text-glory-gold transition-colors duration-150">Projects</a></li>
              <li><a routerLink="/activities"  class="text-white/70 hover:text-glory-gold transition-colors duration-150">Activities</a></li>
              <li><a routerLink="/gallery"     class="text-white/70 hover:text-glory-gold transition-colors duration-150">Gallery</a></li>
              <li><a routerLink="/news"        class="text-white/70 hover:text-glory-gold transition-colors duration-150">News</a></li>
            </ul>
          </div>

          <!-- Sitemap -->
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">Sitemap</p>
            <ul class="flex flex-col gap-2 text-xs text-white/50">
              @for (entry of sitemap; track entry.path) {
                <li>
                  <a [routerLink]="entry.path"
                     class="hover:text-glory-gold transition-colors duration-150 flex items-center gap-1.5">
                    <span class="text-white/25">›</span>{{ entry.label }}
                  </a>
                </li>
              }
            </ul>
          </div>

        </div>

        <!-- Bottom bar -->
        <div class="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <span>&copy; {{ year }} Glory Enterprises. All rights reserved.</span>
          <span>Delhi | Navi Mumbai &middot; India</span>
        </div>

      </div>
    </footer>
  `
})
export class FooterComponent implements OnInit {
  year = new Date().getFullYear();

  sitemap = [
    { path: '/',           label: 'Home' },
    { path: '/about',      label: 'About Us' },
    { path: '/services',   label: 'Services' },
    { path: '/projects',   label: 'Projects' },
    { path: '/activities', label: 'Activities' },
    { path: '/news',       label: 'News' },
    { path: '/gallery',    label: 'Gallery' },
    { path: '/awards',     label: 'Awards' },
    { path: '/clients',    label: 'Clients' },
    { path: '/contact',    label: 'Contact' }
  ];

  ngOnInit(): void {
    console.log('[GLORY-BOOT] FooterComponent initialised.');
    console.log('[GLORY-ROUTE] Footer sitemap entries:', this.sitemap.length);
  }
}
