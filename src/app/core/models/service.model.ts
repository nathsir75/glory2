// ─────────────────────────────────────────────────────────────
// Service Model
// Represents a single service offering by Glory Enterprises.
// Domain: IT Training | Consulting | EV & Energy
// ─────────────────────────────────────────────────────────────

export type ServiceDomain = 'IT Training' | 'Consulting' | 'EV & Energy';
export type ServiceStatus = 'Active' | 'Coming Soon';
export type DeliveryMode  = 'On-Site' | 'Online' | 'Hybrid';

export interface Service {
  id: string;
  domain: ServiceDomain;
  icon: string;
  title: string;
  desc: string;
  deliveryModes: DeliveryMode[];
  status: ServiceStatus;
  featured: boolean;
  // Future: slug, detailPageRoute, brochureUrl
}
