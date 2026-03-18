// ─────────────────────────────────────────────────────────────
// Client & Association Models
// Client     — organisations served by Glory Enterprises
// Association — vendor partners, training bodies, industry orgs
// ─────────────────────────────────────────────────────────────

export type ClientSector =
  | 'Information Technology'
  | 'Manufacturing'
  | 'Banking & Finance'
  | 'Healthcare'
  | 'Automotive & EV'
  | 'Infrastructure'
  | 'Education'
  | 'Retail & Logistics';

export type AssociationType =
  | 'Authorised Training Partner'
  | 'Installation Partner'
  | 'Exam Prep Partner'
  | 'Reseller & Training Partner'
  | 'Industry Association'
  | 'Skill Development';

export interface Client {
  id: string;
  name: string;
  sector: ClientSector;
  icon: string;
  featured: boolean;
  testimonial?: Testimonial;
  // Future: logoUrl, websiteUrl, since (year)
}

export interface Association {
  id: string;
  name: string;
  type: AssociationType;
  icon: string;
  desc: string;
  // Future: logoUrl, certificationUrl, partnerSince
}

export interface Testimonial {
  quote: string;
  authorName: string;
  authorRole: string;
}
