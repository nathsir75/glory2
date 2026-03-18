// ─────────────────────────────────────────────────────────────
// News Model
// Represents a news article, press release, or company update
// published on the Glory Enterprises website.
//
// Backend mapping: SQLite table `news`
// id            → INTEGER PRIMARY KEY AUTOINCREMENT
// slug          → TEXT UNIQUE (URL-safe identifier)
// createdAt     → TEXT (ISO 8601, set by backend on insert)
// updatedAt     → TEXT (ISO 8601, set by backend on update)
// publishedAt   → TEXT | null (ISO 8601, set when isPublished → true)
// isPublished   → INTEGER (0 | 1)
// displayOrder  → INTEGER (manual sort, lower = first)
// ─────────────────────────────────────────────────────────────

export type NewsCategory =
  | 'Company News'
  | 'Industry Update'
  | 'Press Release'
  | 'Event Announcement'
  | 'Partnership'
  | 'Other';

export interface News {
  id:           number;
  title:        string;
  slug:         string;           // URL-safe, unique — e.g. 'glory-wins-ev-award-2025'
  summary:      string;           // short teaser shown on listing page
  body:         string;           // full article content (plain text or HTML)
  imageUrl:     string | null;    // cover image
  category:     NewsCategory;
  publishedAt:  string | null;    // null until published
  isPublished:  boolean;
  displayOrder: number;
  createdAt:    string;           // ISO 8601 — set by backend
  updatedAt:    string;           // ISO 8601 — set by backend
  // Future: authorId, tags[], readTimeMinutes
}

// ── Payload type for create / update API calls ───────────────
export type NewsPayload = Omit<News, 'id' | 'createdAt' | 'updatedAt'>;
