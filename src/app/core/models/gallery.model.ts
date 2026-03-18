// ─────────────────────────────────────────────────────────────
// Gallery Model
// Represents a single image in the Glory Enterprises media gallery.
// Gallery items are grouped by category and sorted by displayOrder.
//
// Backend mapping: SQLite table `gallery`
// id            → INTEGER PRIMARY KEY AUTOINCREMENT
// imageUrl      → TEXT (full-size image path, served by Nginx)
// thumbUrl      → TEXT | null (thumbnail path — optional optimisation)
// createdAt     → TEXT (ISO 8601, set by backend on insert)
// updatedAt     → TEXT (ISO 8601, set by backend on update)
// isPublished   → INTEGER (0 | 1)
// displayOrder  → INTEGER (manual sort, lower = first)
// ─────────────────────────────────────────────────────────────

export type GalleryCategory =
  | 'EV Projects'
  | 'Training Sessions'
  | 'Corporate Events'
  | 'Office & Team'
  | 'Awards & Recognition'
  | 'Other';

export interface GalleryItem {
  id:           number;
  title:        string;
  description:  string;
  imageUrl:     string | null;    // full-size — /uploads/gallery/{filename}
  thumbUrl:     string | null;    // thumbnail — optional, falls back to imageUrl
  altText:      string;           // accessibility + SEO alt attribute
  category:     GalleryCategory;
  isPublished:  boolean;
  displayOrder: number;
  createdAt:    string;           // ISO 8601 — set by backend
  updatedAt:    string;           // ISO 8601 — set by backend
  // Future: tags[], linkedProjectId, linkedActivityId
}

// ── Payload type for create / update API calls ───────────────
export type GalleryItemPayload = Omit<GalleryItem, 'id' | 'createdAt' | 'updatedAt'>;
