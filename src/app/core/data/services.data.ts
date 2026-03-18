import { Service } from '../models/service.model';

// ─────────────────────────────────────────────────────────────
// Mock Services Data
// Single source of truth for all Glory Enterprises services.
// Replace with API call in GloryDataService when backend ready.
// ─────────────────────────────────────────────────────────────

export const MOCK_SERVICES: Service[] = [

  // ── IT Training ───────────────────────────────────────────
  {
    id: 'svc-001',
    domain: 'IT Training',
    icon: '☁️',
    title: 'Cloud Computing (AWS / Azure / GCP)',
    desc: 'Foundational to advanced cloud certifications for enterprise teams.',
    deliveryModes: ['On-Site', 'Online', 'Hybrid'],
    status: 'Active',
    featured: true
  },
  {
    id: 'svc-002',
    domain: 'IT Training',
    icon: '🔐',
    title: 'Cybersecurity & Ethical Hacking',
    desc: 'Practical security training aligned with industry certifications.',
    deliveryModes: ['On-Site', 'Online', 'Hybrid'],
    status: 'Active',
    featured: true
  },
  {
    id: 'svc-003',
    domain: 'IT Training',
    icon: '🐍',
    title: 'Python & Data Science',
    desc: 'Data analytics, ML fundamentals, and Python programming.',
    deliveryModes: ['Online', 'Hybrid'],
    status: 'Active',
    featured: false
  },
  {
    id: 'svc-004',
    domain: 'IT Training',
    icon: '🌐',
    title: 'Full Stack Web Development',
    desc: 'Angular, React, Node.js, and modern web stack training.',
    deliveryModes: ['Online', 'Hybrid'],
    status: 'Active',
    featured: false
  },
  {
    id: 'svc-005',
    domain: 'IT Training',
    icon: '🗄️',
    title: 'Database & SQL',
    desc: 'MySQL, PostgreSQL, MongoDB — from basics to optimisation.',
    deliveryModes: ['On-Site', 'Online'],
    status: 'Active',
    featured: false
  },
  {
    id: 'svc-006',
    domain: 'IT Training',
    icon: '🤖',
    title: 'AI & Automation Fundamentals',
    desc: 'Introductory AI, RPA, and automation tools for business teams.',
    deliveryModes: ['Online', 'Hybrid'],
    status: 'Active',
    featured: false
  },

  // ── Consulting ────────────────────────────────────────────
  {
    id: 'svc-007',
    domain: 'Consulting',
    icon: '🏗️',
    title: 'Digital Transformation Advisory',
    desc: 'Roadmap planning and execution support for enterprise modernisation.',
    deliveryModes: ['On-Site', 'Hybrid'],
    status: 'Active',
    featured: true
  },
  {
    id: 'svc-008',
    domain: 'Consulting',
    icon: '🔍',
    title: 'Technology Architecture Review',
    desc: 'Assessment and recommendations for scalable, secure architectures.',
    deliveryModes: ['On-Site', 'Online'],
    status: 'Active',
    featured: false
  },
  {
    id: 'svc-009',
    domain: 'Consulting',
    icon: '📊',
    title: 'IT Strategy & Planning',
    desc: 'Aligning technology investments with business objectives.',
    deliveryModes: ['On-Site', 'Hybrid'],
    status: 'Active',
    featured: false
  },
  {
    id: 'svc-010',
    domain: 'Consulting',
    icon: '🔗',
    title: 'Vendor Selection & Management',
    desc: 'Neutral advisory for technology vendor evaluation and onboarding.',
    deliveryModes: ['On-Site', 'Online'],
    status: 'Active',
    featured: false
  },
  {
    id: 'svc-011',
    domain: 'Consulting',
    icon: '⚙️',
    title: 'Process Automation Consulting',
    desc: 'Identifying and implementing automation opportunities across workflows.',
    deliveryModes: ['On-Site', 'Hybrid'],
    status: 'Active',
    featured: false
  },
  {
    id: 'svc-012',
    domain: 'Consulting',
    icon: '📋',
    title: 'Project Management Support',
    desc: 'PMO setup, agile coaching, and delivery governance.',
    deliveryModes: ['On-Site', 'Online', 'Hybrid'],
    status: 'Active',
    featured: false
  },

  // ── EV & Energy ───────────────────────────────────────────
  {
    id: 'svc-013',
    domain: 'EV & Energy',
    icon: '⚡',
    title: 'EV Charger Installation',
    desc: 'End-to-end installation of AC and DC EV charging stations for commercial and residential sites.',
    deliveryModes: ['On-Site'],
    status: 'Active',
    featured: true
  },
  {
    id: 'svc-014',
    domain: 'EV & Energy',
    icon: '🔌',
    title: 'Charging Infrastructure Planning',
    desc: 'Site assessment, load analysis, and infrastructure design for EV charging networks.',
    deliveryModes: ['On-Site'],
    status: 'Active',
    featured: false
  },
  {
    id: 'svc-015',
    domain: 'EV & Energy',
    icon: '🔋',
    title: 'EV Technology Training',
    desc: 'Skill development programs covering EV systems, battery management, and charging protocols.',
    deliveryModes: ['Online', 'Hybrid'],
    status: 'Coming Soon',
    featured: false
  },
  {
    id: 'svc-016',
    domain: 'EV & Energy',
    icon: '☀️',
    title: 'Solar Energy Consulting',
    desc: 'Advisory and project support for rooftop solar and grid-tied solar installations.',
    deliveryModes: ['On-Site'],
    status: 'Coming Soon',
    featured: false
  },
  {
    id: 'svc-017',
    domain: 'EV & Energy',
    icon: '🌱',
    title: 'Battery Storage Solutions',
    desc: 'Training and consulting for battery energy storage systems (BESS) in commercial applications.',
    deliveryModes: ['Online', 'Hybrid'],
    status: 'Coming Soon',
    featured: false
  },
  {
    id: 'svc-018',
    domain: 'EV & Energy',
    icon: '💡',
    title: 'Green Energy Skill Programs',
    desc: 'Upcoming certification programs for alternate energy professionals.',
    deliveryModes: ['Online'],
    status: 'Coming Soon',
    featured: false
  }
];
