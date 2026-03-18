// ─────────────────────────────────────────────────────────────
// AppSetting Model
// Centralised configuration for the Glory Enterprises app.
// Future: load from backend CMS or environment config API.
// ─────────────────────────────────────────────────────────────

export interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  youtube?: string;
  instagram?: string;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  address: string;
  city: string;
  state: string;
  country: string;
  website: string;
}

export interface BusinessHours {
  weekdays: string;   // e.g. '9:00 AM – 6:00 PM'
  saturday: string;
  sunday: string;
}

export interface FeatureFlags {
  showProjects: boolean;
  showClients: boolean;
  showAdminLink: boolean;
  enableContactForm: boolean;
  enableEVSection: boolean;
  enableSolarSection: boolean;  // Coming Soon gate
}

export interface AppSetting {
  companyName: string;
  tagline: string;
  domain: string;
  logoText: string;
  contact: ContactInfo;
  social: SocialLinks;
  businessHours: BusinessHours;
  features: FeatureFlags;
  // Future: themeColor, metaTags, analyticsId
}
