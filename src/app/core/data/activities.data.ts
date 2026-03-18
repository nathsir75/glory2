import { Activity } from '../models/activity.model';

// ─────────────────────────────────────────────────────────────
// Mock Activities Data
// Represents corporate events, workshops, and outreach programs
// conducted by Glory Enterprises.
//
// Replace with API call when backend is ready:
//   this.http.get<Activity[]>(`${baseUrl}/activities`)
//
// id starts at 1 — matches SQLite AUTOINCREMENT from row 1.
// displayOrder increments by 10 — allows inserts without renumbering.
// ─────────────────────────────────────────────────────────────

export const MOCK_ACTIVITIES: Activity[] = [

  // ── EV & Energy ───────────────────────────────────────────
  {
    id:           1,
    title:        'EV Charging Infrastructure Workshop — Pune',
    description:  'A full-day hands-on workshop covering AC and DC charging standards, load calculation, site survey methodology, and commissioning procedures. Attended by 35 electrical engineers and facility managers from commercial real estate firms across Pune.',
    imageUrl:     'https://placehold.co/800x500?text=EV+Workshop+Pune',
    category:     'Workshop',
    location:     'Pune, Maharashtra',
    activityDate: '2025-02-14',
    isPublished:  true,
    displayOrder: 10,
    createdAt:    '2025-02-01T09:00:00.000Z',
    updatedAt:    '2025-02-01T09:00:00.000Z'
  },
  {
    id:           2,
    title:        'Green Energy Seminar — EV & Solar Outlook 2025',
    description:  'An industry seminar exploring the intersection of EV infrastructure and rooftop solar adoption in Maharashtra. Featured panel discussions with EV OEM representatives, MSEDCL officials, and infrastructure consultants. Over 80 attendees from the energy and automotive sectors.',
    imageUrl:     'https://placehold.co/800x500?text=Green+Energy+Seminar',
    category:     'Seminar',
    location:     'Hotel Marriott, Pune',
    activityDate: '2025-01-22',
    isPublished:  true,
    displayOrder: 20,
    createdAt:    '2025-01-10T10:30:00.000Z',
    updatedAt:    '2025-01-10T10:30:00.000Z'
  },

  // ── IT Training ───────────────────────────────────────────
  {
    id:           3,
    title:        'AWS Cloud Practitioner Bootcamp — Batch 4',
    description:  'A 5-day intensive AWS Cloud Practitioner certification bootcamp delivered on-site for 40 engineers at a mid-size IT services firm in Pune. Covered core AWS services, cloud economics, security fundamentals, and exam preparation strategies. Batch achieved 92% first-attempt pass rate.',
    imageUrl:     'https://placehold.co/800x500?text=AWS+Bootcamp+Batch4',
    category:     'Training Camp',
    location:     'Client Premises, Pune',
    activityDate: '2024-11-18',
    isPublished:  true,
    displayOrder: 30,
    createdAt:    '2024-11-05T08:00:00.000Z',
    updatedAt:    '2024-11-05T08:00:00.000Z'
  },
  {
    id:           4,
    title:        'Cybersecurity Awareness Drive — Corporate India',
    description:  'A multi-session cybersecurity awareness program delivered across three corporate clients in Mumbai and Pune. Covered phishing simulation, password hygiene, endpoint security, and incident response basics. Total reach: 120 employees across finance, HR, and operations departments.',
    imageUrl:     'https://placehold.co/800x500?text=Cybersecurity+Awareness',
    category:     'Corporate Event',
    location:     'Mumbai & Pune, Maharashtra',
    activityDate: '2024-10-05',
    isPublished:  true,
    displayOrder: 40,
    createdAt:    '2024-09-20T11:00:00.000Z',
    updatedAt:    '2024-09-20T11:00:00.000Z'
  },

  // ── Consulting & Community ────────────────────────────────
  {
    id:           5,
    title:        'Digital Transformation Roundtable — SME Forum',
    description:  'Glory Enterprises hosted a closed-door roundtable for 20 SME founders and IT heads to discuss digital transformation priorities, cloud adoption barriers, and vendor selection challenges. Facilitated by our consulting team with structured breakout sessions and a shared action framework.',
    imageUrl:     'https://placehold.co/800x500?text=Digital+Transformation+Roundtable',
    category:     'Corporate Event',
    location:     'Glory Enterprises Office, Pune',
    activityDate: '2024-08-30',
    isPublished:  true,
    displayOrder: 50,
    createdAt:    '2024-08-15T09:30:00.000Z',
    updatedAt:    '2024-08-15T09:30:00.000Z'
  },
  {
    id:           6,
    title:        'NSDC Skill Development Outreach — Nashik',
    description:  'Community outreach program in partnership with NSDC-aligned institutions in Nashik. Conducted free IT literacy sessions for 60 students from government polytechnic colleges, covering cloud basics, cybersecurity awareness, and career pathways in the technology sector.',
    imageUrl:     'https://placehold.co/800x500?text=NSDC+Outreach+Nashik',
    category:     'Community Outreach',
    location:     'Nashik, Maharashtra',
    activityDate: '2024-07-12',
    isPublished:  false,   // draft — not yet published
    displayOrder: 60,
    createdAt:    '2024-07-01T07:00:00.000Z',
    updatedAt:    '2024-07-01T07:00:00.000Z'
  }

];
