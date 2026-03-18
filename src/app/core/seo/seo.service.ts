import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

// ─────────────────────────────────────────────────────────────
// SeoService
// Sets per-page <title> and <meta> tags using Angular's built-in
// Title and Meta services from @angular/platform-browser.
//
// No external packages. Works with Angular's SSR if added later.
//
// Usage in any component ngOnInit():
//   this.seo.set({ title: 'Services', description: '...' });
// ─────────────────────────────────────────────────────────────

export interface SeoConfig {
  title:        string;   // page-level title (brand suffix added by TitleStrategy)
  description:  string;   // 150–160 chars for search snippets
  keywords?:    string;   // comma-separated, secondary signal
  ogImage?:     string;   // absolute URL — defaults to site OG image
  canonicalUrl?: string;  // absolute URL for this page
}

const SITE_NAME    = 'Glory Enterprises';
const SITE_URL     = 'https://gloryent.in';
const DEFAULT_OG   = `${SITE_URL}/assets/og-image.jpg`;

@Injectable({ providedIn: 'root' })
export class SeoService {

  private titleSvc = inject(Title);
  private meta     = inject(Meta);

  set(config: SeoConfig): void {
    const fullTitle = `${config.title} | ${SITE_NAME}`;

    // ── <title> ──────────────────────────────────────────────
    this.titleSvc.setTitle(fullTitle);

    // ── Standard meta ────────────────────────────────────────
    this.meta.updateTag({ name: 'description',  content: config.description });
    if (config.keywords) {
      this.meta.updateTag({ name: 'keywords', content: config.keywords });
    }

    // ── Open Graph ───────────────────────────────────────────
    this.meta.updateTag({ property: 'og:title',       content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:image',       content: config.ogImage ?? DEFAULT_OG });
    this.meta.updateTag({ property: 'og:url',         content: config.canonicalUrl ?? SITE_URL });
    this.meta.updateTag({ property: 'og:site_name',   content: SITE_NAME });
    this.meta.updateTag({ property: 'og:type',        content: 'website' });

    // ── Twitter Card ─────────────────────────────────────────
    this.meta.updateTag({ name: 'twitter:title',       content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: config.description });
    this.meta.updateTag({ name: 'twitter:image',       content: config.ogImage ?? DEFAULT_OG });

    // ── Canonical link ───────────────────────────────────────
    if (config.canonicalUrl) {
      this.setCanonical(config.canonicalUrl);
    }

    console.log(`[GLORY-SEO] Meta set → "${fullTitle}"`);
  }

  // ── Canonical <link> helper ──────────────────────────────────
  // Angular Meta service doesn't manage <link> tags, so we do it
  // directly via DOM — safe because this only runs in the browser.
  private setCanonical(url: string): void {
    const doc  = document;
    let link   = doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link      = doc.createElement('link');
      link.rel  = 'canonical';
      doc.head.appendChild(link);
    }
    link.href = url;
  }
}
