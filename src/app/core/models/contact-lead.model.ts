// ─────────────────────────────────────────────────────────────
// ContactLead Model
// Represents an enquiry submitted via the public contact form.
// Future: POST to backend API or CRM webhook.
// ─────────────────────────────────────────────────────────────

export type EnquiryType =
  | 'Corporate IT Training'
  | 'Software Consulting'
  | 'EV Charger Installation'
  | 'Vendor / Training Partnership'
  | 'Energy Solutions'
  | 'General Enquiry';

export type LeadStatus = 'New' | 'Contacted' | 'In Progress' | 'Closed';

export interface ContactLead {
  id?: string;                  // assigned by backend on save
  name: string;
  company?: string;
  email: string;
  phone?: string;
  enquiryType: EnquiryType | '';
  message: string;
  submittedAt?: Date;           // set at submission time
  status?: LeadStatus;          // used in admin dashboard
  // Future: assignedTo, notes, followUpDate
}
