// ─────────────────────────────────────────────────────────────
// Award Model
// Represents a recognition, certification, or achievement
// received by Glory Enterprises.
//
// Backend mapping: SQLite table `awards`
// id            → INTEGER PRIMARY KEY AUTOINCREMENT
// year          → INTEGER (4-digit year — e.g. 2025)
// createdAt     → TEXT (ISO 8601, set by backend on insert)
// updatedAt     → TEXT (ISO 8601, set by backend on update)
// isPublished   → INTEGER (0 | 1)
// displayOrder  → INTEGER (manual sort, lower = first)
// ─────────────────────────────────────────────────────────────

export type AwardCategory =
  | 'Industry Recognition'
  | 'Certification'
  | 'Partnership Badge'
  | 'Government / Regulatory'
  | 'Academic'
  | 'Other';

export interface Award {
  id:           number;
  title:        string;
  description:  string;
  imageUrl:     string | null;    // award badge / certificate image
  issuer:       string;           // e.g. 'Amazon Web Services', 'NSDC'
  year:         number;           // 4-digit year
  category:     AwardCategory;
  isPublished:  boolean;
  displayOrder: number;
  createdAt:    string;           // ISO 8601 — set by backend
  updatedAt:    string;           // ISO 8601 — set by backend
  // Future: certificateUrl, expiryDate, credentialId
}

// ── Payload type for create / update API calls ───────────────
export type AwardPayload = Omit<Award, 'id' | 'createdAt' | 'updatedAt'>;
