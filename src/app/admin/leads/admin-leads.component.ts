import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { ContactLead, LeadStatus } from '../../core/models';
import { ContactService } from '../../core/services';

@Component({
  selector: 'app-admin-leads',
  standalone: true,
  imports: [DatePipe],
  template: `
    <!-- Header -->
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h2 class="text-[#1e3a5f] font-bold text-xl">Contact Leads</h2>
        <p class="text-gray-400 text-xs mt-0.5">{{ leads.length }} enquiries received.</p>
      </div>
    </div>

    @if (loading) {
      <div class="text-gray-400 text-sm py-10 text-center">Loading leads...</div>
    } @else if (leads.length === 0) {
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
        <div class="text-4xl mb-3">📬</div>
        <p class="text-[#1e3a5f] font-semibold text-sm">No enquiries yet</p>
        <p class="text-gray-400 text-xs mt-1">Leads submitted via the contact form will appear here.</p>
      </div>
    } @else {
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-[#f0f4f8] text-[#1e3a5f]">
            <tr>
              <th class="text-left px-5 py-3 text-xs font-semibold">Name</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden md:table-cell">Enquiry Type</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden lg:table-cell">Email</th>
              <th class="text-left px-5 py-3 text-xs font-semibold hidden lg:table-cell">Submitted</th>
              <th class="text-left px-5 py-3 text-xs font-semibold">Status</th>
              <th class="text-left px-5 py-3 text-xs font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            @for (lead of leads; track lead.id) {
              <tr class="hover:bg-[#f0f4f8]/50 transition-colors">
                <td class="px-5 py-3">
                  <p class="text-[#1e3a5f] font-semibold text-xs">{{ lead.name }}</p>
                  @if (lead.company) {
                    <p class="text-gray-400 text-[10px]">{{ lead.company }}</p>
                  }
                </td>
                <td class="px-5 py-3 hidden md:table-cell">
                  <span class="text-xs text-gray-600">{{ lead.enquiryType || '—' }}</span>
                </td>
                <td class="px-5 py-3 hidden lg:table-cell">
                  <span class="text-xs text-gray-500">{{ lead.email }}</span>
                </td>
                <td class="px-5 py-3 hidden lg:table-cell">
                  <span class="text-xs text-gray-400">{{ lead.submittedAt | date: 'dd MMM, HH:mm' }}</span>
                </td>
                <td class="px-5 py-3">
                  <select [value]="lead.status ?? 'New'"
                    (change)="onStatusChange(lead.id!, $any($event.target).value)"
                    class="text-[10px] border border-gray-200 rounded px-1.5 py-1 focus:outline-none focus:border-[#1e3a5f] bg-white">
                    @for (s of statusOptions; track s) {
                      <option [value]="s">{{ s }}</option>
                    }
                  </select>
                </td>
                <td class="px-5 py-3">
                  <div class="flex gap-3">
                    <button (click)="openView(lead)"
                      class="text-[10px] font-semibold text-[#1e3a5f] hover:text-[#f5a623] transition-colors">View</button>
                    <button (click)="confirmDelete(lead)"
                      class="text-[10px] font-semibold text-red-400 hover:text-red-600 transition-colors">Delete</button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }

    <!-- View detail panel -->
    @if (viewTarget) {
      <div class="fixed inset-0 z-40 flex">
        <div class="flex-1 bg-black/30" (click)="viewTarget = null"></div>
        <div class="w-full max-w-md bg-white shadow-xl flex flex-col">

          <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 class="text-[#1e3a5f] font-bold text-sm">Lead Detail</h3>
            <button (click)="viewTarget = null" class="text-gray-400 hover:text-gray-600 text-lg leading-none">&times;</button>
          </div>

          <div class="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
            <dl class="flex flex-col gap-3">
              @for (row of detailRows(viewTarget); track row.label) {
                <div class="flex flex-col gap-0.5">
                  <dt class="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">{{ row.label }}</dt>
                  <dd class="text-sm text-[#1e3a5f]">{{ row.value || '—' }}</dd>
                </div>
              }
            </dl>

            <div class="flex flex-col gap-0.5">
              <dt class="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Message</dt>
              <dd class="text-sm text-gray-700 bg-[#f0f4f8] rounded p-3 leading-relaxed">{{ viewTarget.message }}</dd>
            </div>
          </div>

          <div class="px-6 py-4 border-t border-gray-100 flex justify-end">
            <button (click)="viewTarget = null"
              class="text-xs font-semibold text-gray-500 hover:text-gray-700 px-4 py-2 rounded border border-gray-200 transition-colors">
              Close
            </button>
          </div>
        </div>
      </div>
    }

    <!-- Delete confirm -->
    @if (deleteTarget) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
        <div class="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm mx-4">
          <p class="text-[#1e3a5f] font-semibold text-sm mb-1">Delete Lead?</p>
          <p class="text-gray-500 text-xs mb-5">
            Enquiry from <span class="font-medium">{{ deleteTarget.name }}</span> will be permanently removed.
          </p>
          <div class="flex justify-end gap-3">
            <button (click)="deleteTarget = null"
              class="text-xs font-semibold text-gray-500 px-4 py-2 rounded border border-gray-200 hover:text-gray-700 transition-colors">
              Cancel
            </button>
            <button (click)="onDelete()" [disabled]="saving"
              class="text-xs font-semibold bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors disabled:opacity-50">
              {{ saving ? 'Deleting...' : 'Delete' }}
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class AdminLeadsComponent implements OnInit, OnDestroy {

  private contactSvc = inject(ContactService);
  private sub        = new Subscription();

  loading = true;
  saving  = false;
  leads: ContactLead[]          = [];
  viewTarget: ContactLead | null   = null;
  deleteTarget: ContactLead | null = null;
  statusOptions: LeadStatus[] = ['New', 'Contacted', 'In Progress', 'Closed'];

  ngOnInit(): void {
    console.log('[GLORY-ADMIN] AdminLeadsComponent init.');
    this.load();
  }

  private load(): void {
    this.sub.add(
      this.contactSvc.getLeads().subscribe({
        next: (data) => {
          this.leads   = [...data].reverse();
          this.loading = false;
          console.log('[GLORY-SERVICE] Leads fetched:', data.length);
        },
        error: (err) => { console.error('[GLORY-ADMIN] Load error:', err); this.loading = false; }
      })
    );
  }

  openView(lead: ContactLead): void {
    this.viewTarget = lead;
    console.log('[GLORY-ADMIN] Viewing lead:', lead.id, lead.name);
  }

  onStatusChange(id: string, status: LeadStatus): void {
    console.log('[GLORY-ADMIN] Updating lead status:', id, '→', status);
    this.sub.add(
      this.contactSvc.updateLeadStatus(id, status).subscribe({
        next: () => {
          const lead = this.leads.find(l => l.id === id);
          if (lead) lead.status = status;
          console.log('[GLORY-SERVICE] Lead status updated:', id, status);
        },
        error: (err) => console.error('[GLORY-ADMIN] Status update error:', err)
      })
    );
  }

  confirmDelete(lead: ContactLead): void {
    this.deleteTarget = lead;
    console.log('[GLORY-ADMIN] Delete confirm for lead:', lead.id, lead.name);
  }

  onDelete(): void {
    if (!this.deleteTarget) return;
    this.saving = true;
    const id    = this.deleteTarget.id!;
    this.sub.add(
      this.contactSvc.deleteLead(id).subscribe({
        next: () => {
          this.leads        = this.leads.filter(l => l.id !== id);
          this.deleteTarget = null;
          this.saving       = false;
          console.log('[GLORY-ADMIN] Lead deleted:', id);
        },
        error: (err) => { console.error('[GLORY-ADMIN] Delete error:', err); this.saving = false; }
      })
    );
  }

  detailRows(lead: ContactLead): { label: string; value: string }[] {
    return [
      { label: 'Name',         value: lead.name },
      { label: 'Company',      value: lead.company ?? '' },
      { label: 'Email',        value: lead.email },
      { label: 'Phone',        value: lead.phone ?? '' },
      { label: 'Enquiry Type', value: lead.enquiryType ?? '' },
      { label: 'Status',       value: lead.status ?? 'New' },
      { label: 'Submitted',    value: lead.submittedAt ? new Date(lead.submittedAt).toLocaleString('en-IN') : '' }
    ];
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }
}
