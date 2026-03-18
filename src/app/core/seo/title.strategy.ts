import { Injectable } from '@angular/core';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { Title } from '@angular/platform-browser';

// ─────────────────────────────────────────────────────────────
// GloryTitleStrategy
// Extends Angular's TitleStrategy to append the brand name to
// every route title automatically.
//
// Route:  title: 'Services'
// Result: 'Services | Glory Enterprises'
//
// Admin routes get a different suffix:
// Route:  title: 'Dashboard — Glory Admin'  → kept as-is (already branded)
// ─────────────────────────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class GloryTitleStrategy extends TitleStrategy {

  constructor(private readonly title: Title) {
    super();
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const routeTitle = this.buildTitle(snapshot);

    if (!routeTitle) {
      this.title.setTitle('Glory Enterprises');
      return;
    }

    // Admin routes already carry full branding — don't double-suffix
    if (routeTitle.includes('Glory Admin') || routeTitle.includes('Glory Enterprises')) {
      this.title.setTitle(routeTitle);
    } else {
      this.title.setTitle(`${routeTitle} | Glory Enterprises`);
    }
  }
}
