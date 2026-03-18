import { Client, Association } from '../models/client.model';

// ─────────────────────────────────────────────────────────────
// Mock Clients & Associations Data
// Single source of truth for Glory Enterprises client network.
// Replace with API call in GloryDataService when backend ready.
// ─────────────────────────────────────────────────────────────

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'cli-001',
    name: 'TechCorp India',
    sector: 'Information Technology',
    icon: '💻',
    featured: true,
    testimonial: {
      quote: 'Glory Enterprises delivered an outstanding cloud training program for our team. Practical, well-structured, and highly relevant to our work.',
      authorName: 'Rajesh Mehta',
      authorRole: 'IT Manager, TechCorp India'
    }
  },
  {
    id: 'cli-002',
    name: 'Nexus Solutions',
    sector: 'Information Technology',
    icon: '💻',
    featured: false
  },
  {
    id: 'cli-003',
    name: 'GreenFleet Pvt Ltd',
    sector: 'Automotive & EV',
    icon: '🚗',
    featured: true,
    testimonial: {
      quote: 'The EV charging installation was handled professionally from site survey to commissioning. Zero hassle for our team.',
      authorName: 'Priya Sharma',
      authorRole: 'Operations Head, GreenFleet Pvt Ltd'
    }
  },
  {
    id: 'cli-004',
    name: 'Apex Manufacturing',
    sector: 'Manufacturing',
    icon: '🏭',
    featured: true,
    testimonial: {
      quote: 'Their consulting team helped us build a clear digital roadmap. Practical advice, no jargon — exactly what we needed.',
      authorName: 'Amit Kulkarni',
      authorRole: 'Director, Apex Manufacturing'
    }
  },
  {
    id: 'cli-005',
    name: 'BrightPath Academy',
    sector: 'Education',
    icon: '🎓',
    featured: false
  },
  {
    id: 'cli-006',
    name: 'Horizon Retail',
    sector: 'Retail & Logistics',
    icon: '🛒',
    featured: false
  },
  {
    id: 'cli-007',
    name: 'SafeNet Systems',
    sector: 'Information Technology',
    icon: '🔐',
    featured: false
  },
  {
    id: 'cli-008',
    name: 'Vega Infra',
    sector: 'Infrastructure',
    icon: '🏗️',
    featured: false
  }
];

export const MOCK_ASSOCIATIONS: Association[] = [
  {
    id: 'asc-001',
    name: 'Cloud Vendor Partner',
    type: 'Authorised Training Partner',
    icon: '☁️',
    desc: 'Delivering certified cloud training programs as an authorised partner for leading cloud platforms.'
  },
  {
    id: 'asc-002',
    name: 'Security Certification Body',
    type: 'Exam Prep Partner',
    icon: '🔐',
    desc: 'Affiliated with a recognised cybersecurity certification body for exam preparation and training.'
  },
  {
    id: 'asc-003',
    name: 'EV Charger OEM',
    type: 'Installation Partner',
    icon: '⚡',
    desc: 'Authorised installation and service partner for a leading EV charging equipment manufacturer.'
  },
  {
    id: 'asc-004',
    name: 'Technology Distributor',
    type: 'Reseller & Training Partner',
    icon: '🌐',
    desc: 'Partnered with a national technology distributor for software licensing and training delivery.'
  },
  {
    id: 'asc-005',
    name: 'Solar Energy Association',
    type: 'Industry Association',
    icon: '☀️',
    desc: 'Member of a national solar energy industry body supporting skill development initiatives.'
  },
  {
    id: 'asc-006',
    name: 'NSDC Aligned Programs',
    type: 'Skill Development',
    icon: '🤝',
    desc: 'Aligning training programs with National Skill Development Corporation frameworks.'
  }
];
