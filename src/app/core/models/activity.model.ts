// ─────────────────────────────────────────────────────────────
// Activity Model
// Represents a corporate event, workshop, seminar, or community
// activity conducted by Glory Enterprises.
//
// Backend mapping: SQLite table `activities`
// id            → INTEGER PRIMARY KEY AUTOINCREMENT
// createdAt     → TEXT (ISO 8601, set by backend on insert)
// updatedAt     → TEXT (ISO 8601, set by backend on update)
// isPublished   → INTEGER (0 | 1)
// displayOrder  → INTEGER (manual sort, lower = first)
// ─────────────────────────────────────────────────────────────

export type ActivityCategory =
  | 'Workshop'
  | 'Seminar'
  | 'Corporate Event'
  | 'Community Outreach'
  | 'Training Camp'
  | 'Other';

export interface Activity {
  id:           number;
  title:        string;
  description:  string;
  imageUrl:     string | null;
  category:     ActivityCategory;
  location:     string;
  activityDate: string;           // ISO date string — e.g. '2025-03-15'
  isPublished:  boolean;
  displayOrder: number;
  createdAt:    string;           // ISO 8601 — set by backend
  updatedAt:    string;           // ISO 8601 — set by backend
  // Future: attendeeCount, tags, galleryIds[]
}

// ── Payload type for create / update API calls ───────────────
// Omits server-assigned fields. Used in admin forms and service calls.
export type ActivityPayload = Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>;
