import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { NgClass } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass],
  template: `
    <header class="bg-glory-blue text-white shadow-md sticky top-0 z-50">
      <div class="max-w-6xl mx-auto px-6">
        <div class="flex items-center justify-between h-16">

          <!-- Logo -->
          <a routerLink="/" class="flex items-center gap-1.5 shrink-0 select-none">
            <span class="text-glory-gold font-bold text-xl tracking-wide">Glory</span>
            <span class="font-semibold text-white text-xl tracking-wide">Enterprises</span>
          </a>

          <!-- Desktop Nav -->
          <nav aria-label="Main navigation" class="hidden md:flex items-center gap-1 text-sm font-medium">
            <a routerLink="/" routerLinkActive="text-glory-gold"
               [routerLinkActiveOptions]="{exact:true}"
               class="text-white/80 hover:text-white px-3 py-2 rounded transition-colors duration-150">Home</a>
            <a routerLink="/about" routerLinkActive="text-glory-gold"
               class="text-white/80 hover:text-white px-3 py-2 rounded transition-colors duration-150">About</a>
            <a routerLink="/services" routerLinkActive="text-glory-gold"
               class="text-white/80 hover:text-white px-3 py-2 rounded transition-colors duration-150">Services</a>
            <a routerLink="/projects" routerLinkActive="text-glory-gold"
               class="text-white/80 hover:text-white px-3 py-2 rounded transition-colors duration-150">Projects</a>
            <a routerLink="/activities" routerLinkActive="text-glory-gold"
               class="text-white/80 hover:text-white px-3 py-2 rounded transition-colors duration-150">Activities</a>
            <a routerLink="/news" routerLinkActive="text-glory-gold"
               class="text-white/80 hover:text-white px-3 py-2 rounded transition-colors duration-150">News</a>
            <a routerLink="/gallery" routerLinkActive="text-glory-gold"
               class="text-white/80 hover:text-white px-3 py-2 rounded transition-colors duration-150">Gallery</a>
            <a routerLink="/awards" routerLinkActive="text-glory-gold"
               class="text-white/80 hover:text-white px-3 py-2 rounded transition-colors duration-150">Awards</a>
            <a routerLink="/clients" routerLinkActive="text-glory-gold"
               class="text-white/80 hover:text-white px-3 py-2 rounded transition-colors duration-150">Clients</a>
            <a routerLink="/contact"
               class="ml-2 bg-glory-gold text-glory-blue font-semibold px-4 py-2 rounded hover:bg-yellow-400 transition-colors duration-150">
              Contact
            </a>
          </nav>

          <!-- Mobile Hamburger -->
          <button class="md:hidden flex flex-col justify-center gap-[5px] w-9 h-9 p-1.5"
            (click)="toggleMenu()" aria-label="Toggle menu">
            <span class="block w-full h-0.5 bg-white rounded-full transition-all duration-200"
              [ngClass]="{'rotate-45 translate-y-[7px]': menuOpen()}"></span>
            <span class="block w-full h-0.5 bg-white rounded-full transition-all duration-200"
              [ngClass]="{'opacity-0 scale-x-0': menuOpen()}"></span>
            <span class="block w-full h-0.5 bg-white rounded-full transition-all duration-200"
              [ngClass]="{'-rotate-45 -translate-y-[7px]': menuOpen()}"></span>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      @if (menuOpen()) {
        <nav aria-label="Mobile navigation" class="md:hidden bg-glory-navy border-t border-white/10 px-6 py-3 flex flex-col gap-0.5 text-sm font-medium">
          <a routerLink="/" routerLinkActive="text-glory-gold bg-white/5"
             [routerLinkActiveOptions]="{exact:true}"
             (click)="closeMenu()"
             class="text-white/80 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded transition-colors">Home</a>
          <a routerLink="/about" routerLinkActive="text-glory-gold bg-white/5"
             (click)="closeMenu()"
             class="text-white/80 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded transition-colors">About</a>
          <a routerLink="/services" routerLinkActive="text-glory-gold bg-white/5"
             (click)="closeMenu()"
             class="text-white/80 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded transition-colors">Services</a>
          <a routerLink="/projects" routerLinkActive="text-glory-gold bg-white/5"
             (click)="closeMenu()"
             class="text-white/80 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded transition-colors">Projects</a>
          <a routerLink="/activities" routerLinkActive="text-glory-gold bg-white/5"
             (click)="closeMenu()"
             class="text-white/80 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded transition-colors">Activities</a>
          <a routerLink="/news" routerLinkActive="text-glory-gold bg-white/5"
             (click)="closeMenu()"
             class="text-white/80 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded transition-colors">News</a>
          <a routerLink="/gallery" routerLinkActive="text-glory-gold bg-white/5"
             (click)="closeMenu()"
             class="text-white/80 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded transition-colors">Gallery</a>
          <a routerLink="/awards" routerLinkActive="text-glory-gold bg-white/5"
             (click)="closeMenu()"
             class="text-white/80 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded transition-colors">Awards</a>
          <a routerLink="/clients" routerLinkActive="text-glory-gold bg-white/5"
             (click)="closeMenu()"
             class="text-white/80 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded transition-colors">Clients</a>
          <div class="pt-2 pb-1">
            <a routerLink="/contact" (click)="closeMenu()"
               class="block text-center bg-glory-gold text-glory-blue font-semibold px-4 py-2.5 rounded hover:bg-yellow-400 transition-colors">
              Contact Us
            </a>
          </div>
        </nav>
      }
    </header>
  `
})
export class NavbarComponent implements OnInit {
  private router   = inject(Router);
  private destroyed$ = takeUntilDestroyed();

  menuOpen = signal(false);

  ngOnInit(): void {
    console.log('[GLORY-BOOT] NavbarComponent initialised.');
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd), this.destroyed$)
      .subscribe(e => console.log(`[GLORY-ROUTE] Navigated to: ${(e as NavigationEnd).urlAfterRedirects}`));
  }

  toggleMenu(): void { this.menuOpen.update(v => !v); }
  closeMenu(): void  { this.menuOpen.set(false); }
}
