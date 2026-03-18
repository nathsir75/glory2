import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AppSetting } from '../../core/models';
import { GloryDataService } from '../../core/services';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h2 class="text-[#1e3a5f] font-bold text-xl">Settings</h2>
        <p class="text-gray-400 text-xs mt-0.5">Application configuration for Glory Enterprises.</p>
      </div>
      @if (saved) {
        <span class="text-xs font-semibold text-green-600 bg-green-50 border border-green-200 px-3 py-1.5 rounded">
          ✓ Settings saved
        </span>
      }
    </div>

    @if (loading) {
      <div class="text-gray-400 text-sm py-10 text-center">Loading settings...</div>
    } @else {
      <form [formGroup]="form" (ngSubmit)="onSave()" class="flex flex-col gap-6">

        <!-- Company Info -->
        <div class="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h3 class="text-[#1e3a5f] font-semibold text-sm mb-4 pb-2 border-b border-gray-100">Company Information</h3>
          <div class="grid md:grid-cols-2 gap-4" formGroupName="company">
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Company Name</label>
              <input formControlName="companyName" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Tagline</label>
              <input formControlName="tagline" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Domain</label>
              <input formControlName="domain" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Logo Text</label>
              <input formControlName="logoText" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
          </div>
        </div>

        <!-- Contact Details -->
        <div class="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h3 class="text-[#1e3a5f] font-semibold text-sm mb-4 pb-2 border-b border-gray-100">Contact Details</h3>
          <div class="grid md:grid-cols-2 gap-4" formGroupName="contact">
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Email</label>
              <input formControlName="email" type="email"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
              @if (cf['email'].touched && cf['email'].invalid) {
                <p class="text-red-500 text-xs mt-1">Valid email required.</p>
              }
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Phone</label>
              <input formControlName="phone" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div class="md:col-span-2">
              <label class="block text-xs font-semibold text-gray-600 mb-1">Address</label>
              <input formControlName="address" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">City</label>
              <input formControlName="city" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">State</label>
              <input formControlName="state" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
          </div>
        </div>

        <!-- Business Hours -->
        <div class="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h3 class="text-[#1e3a5f] font-semibold text-sm mb-4 pb-2 border-b border-gray-100">Business Hours</h3>
          <div class="grid md:grid-cols-3 gap-4" formGroupName="hours">
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Weekdays</label>
              <input formControlName="weekdays" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Saturday</label>
              <input formControlName="saturday" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Sunday</label>
              <input formControlName="sunday" type="text"
                class="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f]" />
            </div>
          </div>
        </div>

        <!-- Feature Flags -->
        <div class="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h3 class="text-[#1e3a5f] font-semibold text-sm mb-4 pb-2 border-b border-gray-100">Feature Flags</h3>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-3" formGroupName="features">
            @for (flag of flagDefs; track flag.key) {
              <label class="flex items-center justify-between bg-[#f0f4f8] rounded-lg px-4 py-3 cursor-pointer">
                <span class="text-xs text-gray-600">{{ flag.label }}</span>
                <input type="checkbox" [formControlName]="flag.key" class="accent-[#1e3a5f]" />
              </label>
            }
          </div>
        </div>

        <!-- Save -->
        <div class="flex justify-end">
          <button type="submit" [disabled]="saving"
            class="bg-[#1e3a5f] text-white text-xs font-semibold px-6 py-2.5 rounded hover:bg-[#162d4a] transition-colors disabled:opacity-50">
            {{ saving ? 'Saving...' : 'Save Settings' }}
          </button>
        </div>

      </form>
    }
  `
})
export class AdminSettingsComponent implements OnInit, OnDestroy {

  private dataSvc = inject(GloryDataService);
  private fb      = inject(FormBuilder);
  private sub     = new Subscription();

  loading = true;
  saving  = false;
  saved   = false;

  flagDefs = [
    { key: 'showProjects',       label: 'Show Projects' },
    { key: 'showClients',        label: 'Show Clients' },
    { key: 'showAdminLink',      label: 'Admin Link' },
    { key: 'enableContactForm',  label: 'Contact Form' },
    { key: 'enableEVSection',    label: 'EV Section' },
    { key: 'enableSolarSection', label: 'Solar Section' }
  ];

  form = this.fb.group({
    company: this.fb.group({
      companyName: ['', Validators.required],
      tagline:     [''],
      domain:      [''],
      logoText:    ['']
    }),
    contact: this.fb.group({
      email:   ['', [Validators.required, Validators.email]],
      phone:   [''],
      address: [''],
      city:    [''],
      state:   ['']
    }),
    hours: this.fb.group({
      weekdays: [''],
      saturday: [''],
      sunday:   ['']
    }),
    features: this.fb.group({
      showProjects:       [true],
      showClients:        [true],
      showAdminLink:      [true],
      enableContactForm:  [true],
      enableEVSection:    [true],
      enableSolarSection: [false]
    })
  });

  get cf() { return (this.form.get('contact') as any).controls; }

  ngOnInit(): void {
    console.log('[GLORY-ADMIN] AdminSettingsComponent init.');
    this.sub.add(
      this.dataSvc.getAppSettings().subscribe({
        next: (s) => {
          this.form.setValue({
            company: { companyName: s.companyName, tagline: s.tagline, domain: s.domain, logoText: s.logoText },
            contact: { email: s.contact.email, phone: s.contact.phone ?? '', address: s.contact.address, city: s.contact.city, state: s.contact.state },
            hours:   { weekdays: s.businessHours.weekdays, saturday: s.businessHours.saturday, sunday: s.businessHours.sunday },
            features: {
              showProjects: s.features.showProjects, showClients: s.features.showClients,
              showAdminLink: s.features.showAdminLink, enableContactForm: s.features.enableContactForm,
              enableEVSection: s.features.enableEVSection, enableSolarSection: s.features.enableSolarSection
            }
          });
          this.loading = false;
          console.log('[GLORY-SERVICE] Settings fetched:', s.companyName);
        },
        error: (err) => { console.error('[GLORY-ADMIN] Settings load error:', err); this.loading = false; }
      })
    );
  }

  onSave(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving = true;
    this.saved  = false;
    const v     = this.form.value;

    const changes: Partial<AppSetting> = {
      companyName: v.company!.companyName!,
      tagline:     v.company!.tagline!,
      domain:      v.company!.domain!,
      logoText:    v.company!.logoText!,
      contact: {
        email:   v.contact!.email!,
        phone:   v.contact!.phone ?? '',
        address: v.contact!.address!,
        city:    v.contact!.city!,
        state:   v.contact!.state!,
        country: 'India',
        website: `https://${v.company!.domain}`
      },
      businessHours: {
        weekdays: v.hours!.weekdays!,
        saturday: v.hours!.saturday!,
        sunday:   v.hours!.sunday!
      },
      features: v.features as AppSetting['features']
    };

    console.log('[GLORY-ADMIN] Saving settings...');
    this.sub.add(
      this.dataSvc.updateSettings(changes).subscribe({
        next: (s) => {
          this.saving = false;
          this.saved  = true;
          setTimeout(() => this.saved = false, 3000);
          console.log('[GLORY-SERVICE] Settings saved:', s.companyName);
          console.log('[GLORY-API] GloryDataService.updateSettings() complete.');
        },
        error: (err) => { console.error('[GLORY-ADMIN] Save error:', err); this.saving = false; }
      })
    );
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }
}
