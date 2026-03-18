import { Award } from '../models/award.model';

// ─────────────────────────────────────────────────────────────
// Mock Awards Data
// Represents certifications, recognitions, and partnership badges
// received by Glory Enterprises.
//
// Replace with API call when backend is ready:
//   this.http.get<Award[]>(`${baseUrl}/awards`)
//
// id starts at 1 — matches SQLite AUTOINCREMENT from row 1.
// displayOrder increments by 10 — allows inserts without renumbering.
// ─────────────────────────────────────────────────────────────

export const MOCK_AWARDS: Award[] = [

  // ── Certification ─────────────────────────────────────────
  {
    id:           1,
    title:        'Authorised Cloud Training Partner',
    description:  'Recognised as an authorised training partner by a leading global cloud platform provider. Enables delivery of vendor-certified cloud programs including foundational, associate, and professional-level certifications to enterprise clients across India.',
    imageUrl:     'https://placehold.co/600x400?text=Cloud+Training+Partner+Badge',
    issuer:       'Global Cloud Platform Provider',
    year:         2025,
    category:     'Certification',
    isPublished:  true,
    displayOrder: 10,
    createdAt:    '2025-02-20T09:00:00.000Z',
    updatedAt:    '2025-02-20T09:00:00.000Z'
  },
  {
    id:           2,
    title:        'Authorised EV Charger Installation Partner',
    description:  'Certified as an authorised installation and service partner for a leading EV charging equipment manufacturer. Covers AC and DC charger installation, commissioning, and post-installation support for commercial and residential projects.',
    imageUrl:     'https://placehold.co/600x400?text=EV+Installation+Partner+Badge',
    issuer:       'EV Charger OEM — India',
    year:         2024,
    category:     'Partnership Badge',
    isPublished:  true,
    displayOrder: 20,
    createdAt:    '2024-06-15T10:00:00.000Z',
    updatedAt:    '2024-06-15T10:00:00.000Z'
  },

  // ── Industry Recognition ──────────────────────────────────
  {
    id:           3,
    title:        'Emerging EV Infrastructure Company — Maharashtra',
    description:  'Recognised as an emerging EV infrastructure company in Maharashtra by a state-level clean energy industry body. Awarded in recognition of successful delivery of 10+ EV charging installations across commercial, residential, and fleet segments within two years of operations.',
    imageUrl:     'https://placehold.co/600x400?text=EV+Infrastructure+Award+2024',
    issuer:       'Maharashtra Clean Energy Industry Forum',
    year:         2024,
    category:     'Industry Recognition',
    isPublished:  true,
    displayOrder: 30,
    createdAt:    '2024-12-10T11:00:00.000Z',
    updatedAt:    '2024-12-10T11:00:00.000Z'
  },

  // ── Skill Development ─────────────────────────────────────
  {
    id:           4,
    title:        'NSDC-Aligned Training Program Recognition',
    description:  'Glory Enterprises training programs have been recognised as aligned with National Skill Development Corporation (NSDC) frameworks for IT and clean energy skill development. This recognition supports our community outreach programs and government-linked training initiatives.',
    imageUrl:     'https://placehold.co/600x400?text=NSDC+Aligned+Recognition',
    issuer:       'National Skill Development Corporation (NSDC)',
    year:         2024,
    category:     'Government / Regulatory',
    isPublished:  true,
    displayOrder: 40,
    createdAt:    '2024-09-05T09:00:00.000Z',
    updatedAt:    '2024-09-05T09:00:00.000Z'
  },

  // ── Cybersecurity (draft) ─────────────────────────────────
  {
    id:           5,
    title:        'Exam Preparation Partner — Cybersecurity Certification Body',
    description:  'Affiliated as an official exam preparation partner with a recognised international cybersecurity certification body. Enables delivery of structured CEH and security fundamentals preparation programs with access to official practice materials and exam vouchers.',
    imageUrl:     'https://placehold.co/600x400?text=Cybersecurity+Exam+Partner+Badge',
    issuer:       'International Cybersecurity Certification Body',
    year:         2023,
    category:     'Certification',
    isPublished:  false,   // draft — not yet published
    displayOrder: 50,
    createdAt:    '2023-11-20T10:00:00.000Z',
    updatedAt:    '2023-11-20T10:00:00.000Z'
  }

];
