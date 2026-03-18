import { Project } from '../models/project.model';

// ─────────────────────────────────────────────────────────────
// Mock Projects Data
// Single source of truth for all Glory Enterprises projects.
// Replace with API call in GloryDataService when backend ready.
// ─────────────────────────────────────────────────────────────

export const MOCK_PROJECTS: Project[] = [

  // ── EV Infrastructure ─────────────────────────────────────
  {
    id: 'prj-001',
    category: 'EV Infrastructure',
    icon: '⚡',
    title: 'Commercial EV Charging Station — Pune',
    location: 'Pune, Maharashtra',
    desc: 'Installed 4 AC and 2 DC fast chargers at a commercial complex. Included load analysis, civil work coordination, and commissioning.',
    status: 'Completed',
    featured: true,
    year: 2024
  },
  {
    id: 'prj-002',
    category: 'EV Infrastructure',
    icon: '⚡',
    title: 'Fleet Charging Setup — Logistics Company',
    location: 'Mumbai, Maharashtra',
    desc: 'Designed and deployed a 10-point EV charging bay for a last-mile logistics fleet operator.',
    status: 'Completed',
    featured: false,
    year: 2024
  },
  {
    id: 'prj-003',
    category: 'EV Infrastructure',
    icon: '⚡',
    title: 'Residential Society EV Charging',
    location: 'Nashik, Maharashtra',
    desc: 'Multi-unit residential EV charging infrastructure with smart metering and billing integration.',
    status: 'Ongoing',
    featured: false,
    year: 2025
  },
  {
    id: 'prj-004',
    category: 'EV Infrastructure',
    icon: '⚡',
    title: 'Highway Charging Corridor Study',
    location: 'Pune–Nashik Highway',
    desc: 'Feasibility study and site identification for a 5-point EV charging corridor along a state highway.',
    status: 'Upcoming',
    featured: false,
    year: 2025
  },

  // ── IT Training ───────────────────────────────────────────
  {
    id: 'prj-005',
    category: 'IT Training',
    icon: '🎓',
    title: 'Cloud Fundamentals Bootcamp',
    location: 'Pune, Maharashtra',
    desc: 'Delivered a 5-day AWS Cloud Practitioner bootcamp for 40 engineers at a mid-size IT firm.',
    status: 'Completed',
    featured: true,
    year: 2024
  },
  {
    id: 'prj-006',
    category: 'IT Training',
    icon: '🎓',
    title: 'Cybersecurity Awareness Program',
    location: 'Mumbai, Maharashtra',
    desc: 'Organisation-wide cybersecurity awareness training for 120 employees across departments.',
    status: 'Completed',
    featured: false,
    year: 2024
  },
  {
    id: 'prj-007',
    category: 'IT Training',
    icon: '🎓',
    title: 'Full Stack Development Program',
    location: 'Online',
    desc: 'Ongoing 12-week full stack training cohort covering Angular, Node.js, and cloud deployment.',
    status: 'Ongoing',
    featured: false,
    year: 2025
  },

  // ── Consulting ────────────────────────────────────────────
  {
    id: 'prj-008',
    category: 'Consulting',
    icon: '💼',
    title: 'Digital Transformation Roadmap',
    location: 'Pune, Maharashtra',
    desc: 'Developed a 3-year digital transformation strategy for a manufacturing company moving to cloud-first operations.',
    status: 'Completed',
    featured: true,
    year: 2023
  },
  {
    id: 'prj-009',
    category: 'Consulting',
    icon: '💼',
    title: 'IT Vendor Evaluation & Selection',
    location: 'Nashik, Maharashtra',
    desc: 'Neutral advisory engagement to evaluate and shortlist ERP and cloud vendors for a retail chain.',
    status: 'Completed',
    featured: false,
    year: 2023
  }
];
