import { GalleryItem } from '../models/gallery.model';

// ─────────────────────────────────────────────────────────────
// Mock Gallery Data
// Represents the Glory Enterprises media gallery — project photos,
// training sessions, events, and team moments.
//
// Replace with API call when backend is ready:
//   this.http.get<GalleryItem[]>(`${baseUrl}/gallery`)
//
// id starts at 1 — matches SQLite AUTOINCREMENT from row 1.
// imageUrl  → full-size placeholder (800x600)
// thumbUrl  → thumbnail placeholder (400x300) — same aspect ratio
// displayOrder increments by 10 — allows inserts without renumbering.
// ─────────────────────────────────────────────────────────────

export const MOCK_GALLERY: GalleryItem[] = [

  // ── EV Projects ───────────────────────────────────────────
  {
    id:           1,
    title:        'Commercial EV Charging Bay — Pune',
    description:  'Commissioned 4 AC and 2 DC fast chargers at a commercial complex in Pune. Full turnkey delivery including civil coordination and smart metering.',
    imageUrl:     'https://placehold.co/800x600?text=EV+Charging+Bay+Pune',
    thumbUrl:     'https://placehold.co/400x300?text=EV+Charging+Bay+Pune',
    altText:      'EV charging bay with AC and DC chargers installed at a commercial complex in Pune',
    category:     'EV Projects',
    isPublished:  true,
    displayOrder: 10,
    createdAt:    '2024-12-20T09:00:00.000Z',
    updatedAt:    '2024-12-20T09:00:00.000Z'
  },
  {
    id:           2,
    title:        'Fleet Charging Setup — Logistics Operator, Mumbai',
    description:  '10-point EV charging bay deployed for a last-mile logistics fleet operator in Mumbai. Includes load balancing and fleet management integration.',
    imageUrl:     'https://placehold.co/800x600?text=Fleet+Charging+Mumbai',
    thumbUrl:     'https://placehold.co/400x300?text=Fleet+Charging+Mumbai',
    altText:      'Fleet EV charging bay with 10 charging points for a logistics company in Mumbai',
    category:     'EV Projects',
    isPublished:  true,
    displayOrder: 20,
    createdAt:    '2024-11-15T10:00:00.000Z',
    updatedAt:    '2024-11-15T10:00:00.000Z'
  },
  {
    id:           3,
    title:        'Residential Society EV Infrastructure — Nashik',
    description:  'Multi-unit EV charging infrastructure with smart metering and resident billing integration at a residential society in Nashik.',
    imageUrl:     'https://placehold.co/800x600?text=Residential+EV+Nashik',
    thumbUrl:     'https://placehold.co/400x300?text=Residential+EV+Nashik',
    altText:      'EV charging points installed at a residential society in Nashik with smart metering',
    category:     'EV Projects',
    isPublished:  true,
    displayOrder: 30,
    createdAt:    '2025-01-10T08:30:00.000Z',
    updatedAt:    '2025-01-10T08:30:00.000Z'
  },

  // ── Training Sessions ─────────────────────────────────────
  {
    id:           4,
    title:        'AWS Cloud Practitioner Bootcamp — Batch 4',
    description:  '5-day AWS Cloud Practitioner bootcamp for 40 engineers. Hands-on labs, exam prep, and live Q&A sessions with certified instructors.',
    imageUrl:     'https://placehold.co/800x600?text=AWS+Bootcamp+Session',
    thumbUrl:     'https://placehold.co/400x300?text=AWS+Bootcamp+Session',
    altText:      'Engineers attending AWS Cloud Practitioner bootcamp training session in a classroom',
    category:     'Training Sessions',
    isPublished:  true,
    displayOrder: 40,
    createdAt:    '2024-11-20T09:00:00.000Z',
    updatedAt:    '2024-11-20T09:00:00.000Z'
  },
  {
    id:           5,
    title:        'Cybersecurity Awareness Workshop — Corporate Client',
    description:  'Interactive cybersecurity awareness session covering phishing simulation, endpoint security, and incident response for 120 employees.',
    imageUrl:     'https://placehold.co/800x600?text=Cybersecurity+Workshop',
    thumbUrl:     'https://placehold.co/400x300?text=Cybersecurity+Workshop',
    altText:      'Cybersecurity awareness workshop session with employees at a corporate client office',
    category:     'Training Sessions',
    isPublished:  true,
    displayOrder: 50,
    createdAt:    '2024-10-08T10:00:00.000Z',
    updatedAt:    '2024-10-08T10:00:00.000Z'
  },

  // ── Corporate Events ──────────────────────────────────────
  {
    id:           6,
    title:        'Green Energy Seminar 2025 — Panel Discussion',
    description:  'Panel discussion at the Green Energy Seminar featuring EV OEM representatives, MSEDCL officials, and infrastructure consultants. 80+ attendees.',
    imageUrl:     'https://placehold.co/800x600?text=Green+Energy+Seminar+Panel',
    thumbUrl:     'https://placehold.co/400x300?text=Green+Energy+Seminar+Panel',
    altText:      'Panel discussion at Green Energy Seminar 2025 with industry experts on stage',
    category:     'Corporate Events',
    isPublished:  true,
    displayOrder: 60,
    createdAt:    '2025-01-25T11:00:00.000Z',
    updatedAt:    '2025-01-25T11:00:00.000Z'
  },
  {
    id:           7,
    title:        'Digital Transformation Roundtable — SME Forum',
    description:  'Closed-door roundtable for 20 SME founders and IT heads. Structured breakout sessions on cloud adoption, vendor selection, and digital strategy.',
    imageUrl:     'https://placehold.co/800x600?text=Digital+Transformation+Roundtable',
    thumbUrl:     'https://placehold.co/400x300?text=Digital+Transformation+Roundtable',
    altText:      'SME founders and IT heads at a digital transformation roundtable hosted by Glory Enterprises',
    category:     'Corporate Events',
    isPublished:  true,
    displayOrder: 70,
    createdAt:    '2024-09-02T09:30:00.000Z',
    updatedAt:    '2024-09-02T09:30:00.000Z'
  },

  // ── Awards & Recognition ──────────────────────────────────
  {
    id:           8,
    title:        'Authorised Training Partner Certificate — Cloud Platform',
    description:  'Official authorised training partner certificate received from a leading global cloud platform provider, enabling delivery of vendor-certified programs.',
    imageUrl:     'https://placehold.co/800x600?text=Cloud+Partner+Certificate',
    thumbUrl:     'https://placehold.co/400x300?text=Cloud+Partner+Certificate',
    altText:      'Glory Enterprises authorised training partner certificate from a leading cloud platform provider',
    category:     'Awards & Recognition',
    isPublished:  true,
    displayOrder: 80,
    createdAt:    '2025-02-22T10:00:00.000Z',
    updatedAt:    '2025-02-22T10:00:00.000Z'
  },

  // ── Office & Team (draft) ─────────────────────────────────
  {
    id:           9,
    title:        'Glory Enterprises Team — Pune Office',
    description:  'The Glory Enterprises core team at our Pune office. A cross-functional team of trainers, consultants, and EV infrastructure specialists.',
    imageUrl:     'https://placehold.co/800x600?text=Glory+Team+Pune+Office',
    thumbUrl:     'https://placehold.co/400x300?text=Glory+Team+Pune+Office',
    altText:      'Glory Enterprises team photo at the Pune office',
    category:     'Office & Team',
    isPublished:  false,   // draft — not yet published
    displayOrder: 90,
    createdAt:    '2025-03-01T08:00:00.000Z',
    updatedAt:    '2025-03-01T08:00:00.000Z'
  }

];
