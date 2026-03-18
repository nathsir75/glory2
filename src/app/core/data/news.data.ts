import { News } from '../models/news.model';

// ─────────────────────────────────────────────────────────────
// Mock News Data
// Represents press releases, company updates, and industry news
// published on the Glory Enterprises website.
//
// Replace with API call when backend is ready:
//   this.http.get<News[]>(`${baseUrl}/news`)
//
// id starts at 1 — matches SQLite AUTOINCREMENT from row 1.
// slug is URL-safe, lowercase, hyphenated — used in future detail routes.
// displayOrder increments by 10 — allows inserts without renumbering.
// ─────────────────────────────────────────────────────────────

export const MOCK_NEWS: News[] = [

  // ── EV & Energy ───────────────────────────────────────────
  {
    id:           1,
    title:        'Glory Enterprises Completes 10th EV Charging Installation in Maharashtra',
    slug:         'glory-completes-10th-ev-charging-installation-maharashtra',
    summary:      'Glory Enterprises has successfully commissioned its 10th EV charging station in Maharashtra, marking a significant milestone in the company\'s clean energy infrastructure portfolio.',
    body:         'Glory Enterprises is proud to announce the successful commissioning of its 10th EV charging installation across Maharashtra. The latest project — a 6-point AC and DC charging bay at a commercial complex in Pune — brings our total deployed charging capacity to over 48 charging points across residential, commercial, and fleet segments.\n\nThis milestone reflects our commitment to accelerating EV adoption in India by delivering end-to-end charging infrastructure — from site survey and load analysis to civil coordination and final commissioning.\n\n"Reaching 10 installations in under two years validates our execution model," said the Glory Enterprises team. "Each project has strengthened our processes and our partnerships with OEMs and facility managers."\n\nGlory Enterprises continues to expand its EV infrastructure portfolio across Pune, Mumbai, and Nashik, with three additional projects currently in the pipeline for 2025.',
    imageUrl:     'https://placehold.co/1200x630?text=10th+EV+Installation',
    category:     'Company News',
    publishedAt:  '2025-03-10T08:00:00.000Z',
    isPublished:  true,
    displayOrder: 10,
    createdAt:    '2025-03-08T10:00:00.000Z',
    updatedAt:    '2025-03-08T10:00:00.000Z'
  },

  // ── Partnership ───────────────────────────────────────────
  {
    id:           2,
    title:        'Glory Enterprises Becomes Authorised Training Partner for Leading Cloud Platform',
    slug:         'glory-authorised-training-partner-cloud-platform-2025',
    summary:      'Glory Enterprises has been formally recognised as an authorised training partner, enabling delivery of vendor-certified cloud programs to enterprise clients across India.',
    body:         'Glory Enterprises has achieved authorised training partner status with a leading global cloud platform provider. This recognition enables our team to deliver vendor-certified training programs, including foundational, associate, and professional-level certifications, to enterprise clients across India.\n\nThe partnership strengthens our IT training portfolio and provides our clients with the assurance of vendor-backed curriculum, certified instructors, and official exam preparation resources.\n\nAs part of the partnership, Glory Enterprises will have access to official lab environments, updated course materials, and co-marketing opportunities — ensuring our training programs remain current with the latest platform features and certification requirements.\n\nThis is the second major vendor partnership secured by Glory Enterprises in the past 12 months, following our EV charger OEM installation partnership announced in 2024.',
    imageUrl:     'https://placehold.co/1200x630?text=Cloud+Partner+Announcement',
    category:     'Partnership',
    publishedAt:  '2025-02-20T09:00:00.000Z',
    isPublished:  true,
    displayOrder: 20,
    createdAt:    '2025-02-18T11:00:00.000Z',
    updatedAt:    '2025-02-18T11:00:00.000Z'
  },

  // ── Industry Update ───────────────────────────────────────
  {
    id:           3,
    title:        'Maharashtra EV Policy 2024: What It Means for Businesses and Charging Infrastructure',
    slug:         'maharashtra-ev-policy-2024-impact-businesses-charging',
    summary:      'The Maharashtra government\'s updated EV policy introduces new incentives for commercial charging infrastructure. Here is what businesses and facility managers need to know.',
    body:         'The Maharashtra government\'s updated EV policy introduces a range of incentives and mandates that directly impact commercial property owners, fleet operators, and infrastructure developers.\n\nKey highlights relevant to businesses:\n\n1. Commercial complexes above a certain floor area will be required to provide EV charging provisions in parking areas.\n2. Subsidies are available for installation of AC charging points at residential societies and commercial establishments.\n3. Fleet operators transitioning to EVs can access state-level incentives on vehicle registration and charging infrastructure.\n\nFor Glory Enterprises clients, this policy shift creates both an obligation and an opportunity. Properties that proactively install charging infrastructure now will be ahead of compliance timelines and positioned to attract EV-driving tenants and employees.\n\nOur team is available to conduct site assessments and provide infrastructure planning support aligned with the new policy requirements. Contact us to schedule a consultation.',
    imageUrl:     'https://placehold.co/1200x630?text=Maharashtra+EV+Policy+2024',
    category:     'Industry Update',
    publishedAt:  '2025-01-15T08:30:00.000Z',
    isPublished:  true,
    displayOrder: 30,
    createdAt:    '2025-01-12T09:00:00.000Z',
    updatedAt:    '2025-01-12T09:00:00.000Z'
  },

  // ── Company News ──────────────────────────────────────────
  {
    id:           4,
    title:        'Glory Enterprises Trains 200+ IT Professionals in 2024',
    slug:         'glory-trains-200-it-professionals-2024',
    summary:      'Glory Enterprises crossed the 200-professional milestone in 2024, delivering certified IT training programs across cloud computing, cybersecurity, and full stack development.',
    body:         'Glory Enterprises is pleased to report that over 200 IT professionals completed certified training programs through our platform in 2024 — a 65% increase over the previous year.\n\nPrograms delivered in 2024 included:\n- AWS Cloud Practitioner and Solutions Architect (4 batches)\n- Cybersecurity Awareness and CEH Preparation (3 corporate engagements)\n- Full Stack Web Development — Angular and Node.js (2 cohorts)\n- Python and Data Science Fundamentals (2 batches)\n\nTraining was delivered across on-site, online, and hybrid formats, serving clients in Pune, Mumbai, and Nashik. Corporate clients included IT services firms, manufacturing companies, and financial services organisations.\n\n"Our goal has always been practical, outcome-driven training," said the Glory Enterprises team. "The 200-professional milestone is a reflection of the trust our clients place in our programs and our instructors."\n\nGlory Enterprises is targeting 350+ trained professionals in 2025, with new programs in AI fundamentals and EV technology training planned for Q2.',
    imageUrl:     'https://placehold.co/1200x630?text=200+Professionals+Trained+2024',
    category:     'Company News',
    publishedAt:  '2025-01-05T10:00:00.000Z',
    isPublished:  true,
    displayOrder: 40,
    createdAt:    '2025-01-03T08:00:00.000Z',
    updatedAt:    '2025-01-03T08:00:00.000Z'
  },

  // ── Event Announcement (draft) ────────────────────────────
  {
    id:           5,
    title:        'Upcoming: EV Technology Training Program Launch — Q2 2025',
    slug:         'ev-technology-training-program-launch-q2-2025',
    summary:      'Glory Enterprises is preparing to launch a dedicated EV Technology Training program covering EV systems, battery management, and charging protocols — targeted at engineers and technicians.',
    body:         'Glory Enterprises will launch its dedicated EV Technology Training program in Q2 2025. The program is designed for electrical engineers, automotive technicians, and energy sector professionals seeking structured knowledge of EV systems.\n\nProgram modules will include:\n- EV Architecture and Powertrain Fundamentals\n- Battery Management Systems (BMS) — Theory and Diagnostics\n- AC and DC Charging Protocols (IEC 61851, CHAdeMO, CCS)\n- EV Safety Standards and Regulatory Compliance\n- Hands-On Lab Sessions with Live Charging Equipment\n\nThe program will be available in hybrid format — classroom sessions in Pune combined with online theory modules. A certification of completion will be issued upon successful assessment.\n\nRegistrations will open in April 2025. Organisations interested in corporate batch bookings are encouraged to contact us early to secure preferred dates.',
    imageUrl:     'https://placehold.co/1200x630?text=EV+Training+Launch+Q2+2025',
    category:     'Event Announcement',
    publishedAt:  null,          // draft — not yet published
    isPublished:  false,
    displayOrder: 50,
    createdAt:    '2025-03-15T12:00:00.000Z',
    updatedAt:    '2025-03-15T12:00:00.000Z'
  }

];
