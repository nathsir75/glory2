// ─────────────────────────────────────────────────────────────
// Project Model
// Represents a delivered, ongoing, or upcoming project.
// ─────────────────────────────────────────────────────────────

export type ProjectCategory = 'EV Infrastructure' | 'IT Training' | 'Consulting';
export type ProjectStatus   = 'Completed' | 'Ongoing' | 'Upcoming';

export interface Project {
  id: string;
  category: ProjectCategory;
  icon: string;
  title: string;
  location: string;
  desc: string;
  status: ProjectStatus;
  featured: boolean;
  year: number;
  // Future: clientId, imageUrl, caseStudyUrl, tags
}
