import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ContactLead, EnquiryType, AppSetting } from '../../core/models';
import { ContactService, GloryDataService } from '../../core/services';
import { signal } from '@angular/core';
import { SeoService } from '../../core/seo/seo.service';

// ─────────────────────────────────────────────────────────────
// ContactComponent
// Reactive form with per-field validation, service submission,
// submitting/success states, and AppSettings-driven info panel.
// ─────────────────────────────────────────────────────────────

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <!-- Page Header -->
    <section class="bg-[#1e3a5f] text-white py-16 px-6 text-center">
      <p class="text-[#f5a623] text-xs font-semibold uppercase tracking-widest mb-2">Reach Out</p>
      <h1 class="text-4xl font-bold">Contact Us</h1>
      <p class="text-gray-300 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
        Have a training requirement, project enquiry, or partnership proposal?
        We'd love to hear from you.
      </p>
    </section>

    <!-- Body -->
    <section class="py-20 px-6 bg-[#f0f4f8]">
      <div class="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">

        <!-- ── Form Panel ─────────────────────────────────── -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <h2 class="text-[#1e3a5f] font-bold text-lg mb-1">Send an Enquiry</h2>
          <p class="text-gray-400 text-xs mb-6">Fields marked * are required.</p>

          <!-- Success State -->
          @if (submitted()) {
            <div class="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
              <div class="text-4xl mb-3">✅</div>
              <p class="text-green-700 font-bold text-base mb-1">Enquiry Received!</p>
              <p class="text-green-600 text-sm mb-1">
                Thank you, <strong>{{ submittedName() }}</strong>.
              </p>
              <p class="text-green-600 text-xs">
                We'll respond to <strong>{{ submittedEmail() }}</strong> within 1 business day.
              </p>
              <button (click)="resetForm()"
                class="mt-6 text-xs font-semibold text-[#1e3a5f] border border-[#1e3a5f] px-4 py-1.5 rounded hover:bg-[#1e3a5f] hover:text-white transition-colors">
                Send Another Enquiry
              </button>
            </div>
          } @else {

            <!-- Reactive Form -->
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" novalidate class="flex flex-col gap-5">

              <!-- Name -->
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">
                  Full Name *
                </label>
                <input formControlName="name" type="text"
                  placeholder="Your full name"
                  class="w-full border rounded px-3 py-2 text-sm focus:outline-none transition-colors"
                  [class]="fieldClass('name')" />
                @if (showError('name', 'required')) {
                  <p class="text-red-500 text-xs mt-1">Name is required.</p>
                }
                @if (showError('name', 'minlength')) {
                  <p class="text-red-500 text-xs mt-1">Name must be at least 2 characters.</p>
                }
              </div>

              <!-- Company -->
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">
                  Company / Organisation
                </label>
                <input formControlName="company" type="text"
                  placeholder="Your company name"
                  class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#1e3a5f] transition-colors" />
              </div>

              <!-- Email -->
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">
                  Email Address *
                </label>
                <input formControlName="email" type="email"
                  placeholder="you&#64;company.com"
                  class="w-full border rounded px-3 py-2 text-sm focus:outline-none transition-colors"
                  [class]="fieldClass('email')" />
                @if (showError('email', 'required')) {
                  <p class="text-red-500 text-xs mt-1">Email address is required.</p>
                }
                @if (showError('email', 'email')) {
                  <p class="text-red-500 text-xs mt-1">Please enter a valid email address.</p>
                }
              </div>

              <!-- Phone -->
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">
                  Phone Number
                </label>
                <input formControlName="phone" type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  class="w-full border rounded px-3 py-2 text-sm focus:outline-none transition-colors"
                  [class]="fieldClass('phone')" />
                @if (showError('phone', 'pattern')) {
                  <p class="text-red-500 text-xs mt-1">Enter a valid 10-digit phone number.</p>
                }
              </div>

              <!-- Service Interest -->
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">
                  Service Interest *
                </label>
                <select formControlName="enquiryType"
                  class="w-full border rounded px-3 py-2 text-sm focus:outline-none transition-colors bg-white"
                  [class]="fieldClass('enquiryType')">
                  <option value="">Select a service area</option>
                  @for (opt of enquiryTypes; track opt) {
                    <option [value]="opt">{{ opt }}</option>
                  }
                </select>
                @if (showError('enquiryType', 'required')) {
                  <p class="text-red-500 text-xs mt-1">Please select a service area.</p>
                }
              </div>

              <!-- Message -->
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">
                  Message *
                </label>
                <textarea formControlName="message" rows="4"
                  placeholder="Describe your requirement, team size, location, or any relevant details..."
                  class="w-full border rounded px-3 py-2 text-sm focus:outline-none transition-colors resize-none"
                  [class]="fieldClass('message')">
                </textarea>
                @if (showError('message', 'required')) {
                  <p class="text-red-500 text-xs mt-1">Message is required.</p>
                }
                @if (showError('message', 'minlength')) {
                  <p class="text-red-500 text-xs mt-1">Please provide at least 20 characters.</p>
                }
                <!-- Character count -->
                <p class="text-right text-[10px] text-gray-400 mt-1">
                  {{ contactForm.get('message')?.value?.length || 0 }} / 20 min
                </p>
              </div>

              <!-- Submit -->
              <button type="submit"
                [disabled]="submitting()"
                class="w-full font-semibold py-3 rounded text-sm transition-colors"
                [class]="submitting()
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-[#1e3a5f] text-white hover:bg-[#162d4a]'">
                @if (submitting()) {
                  <span class="flex items-center justify-center gap-2">
                    <span class="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                    Sending...
                  </span>
                } @else {
                  Submit Enquiry
                }
              </button>

              <!-- Form-level validation hint -->
              @if (formSubmitAttempted() && contactForm.invalid) {
                <p class="text-red-500 text-xs text-center -mt-2">
                  Please fix the errors above before submitting.
                </p>
              }

            </form>
          }
        </div>

        <!-- ── Info Panel ──────────────────────────────────── -->
        <div class="flex flex-col gap-6">

          <!-- Contact Cards -->
          <div>
            <h2 class="text-[#1e3a5f] font-bold text-lg mb-6">Get in Touch</h2>
            <address class="not-italic flex flex-col gap-4">
              @for (card of contactCards; track card.label) {
                <div class="flex items-start gap-4">
                  <div class="w-10 h-10 rounded-lg bg-[#1e3a5f] flex items-center justify-center text-[#f5a623] text-lg shrink-0">
                    {{ card.icon }}
                  </div>
                  <div>
                    <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider">{{ card.label }}</p>
                    <p class="text-[#1e3a5f] text-sm font-medium mt-0.5">{{ card.value }}</p>
                  </div>
                </div>
              }
            </address>
          </div>

          <!-- Business Hours -->
          @if (settings) {
            <div class="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
              <h3 class="text-[#1e3a5f] font-semibold text-sm mb-4">Business Hours</h3>
              <ul class="flex flex-col gap-2.5 text-xs text-gray-600">
                <li class="flex justify-between items-center">
                  <span>Monday – Friday</span>
                  <span class="font-semibold text-[#1e3a5f]">{{ settings.businessHours.weekdays }}</span>
                </li>
                <li class="flex justify-between items-center border-t border-gray-100 pt-2.5">
                  <span>Saturday</span>
                  <span class="font-semibold text-[#1e3a5f]">{{ settings.businessHours.saturday }}</span>
                </li>
                <li class="flex justify-between items-center border-t border-gray-100 pt-2.5">
                  <span>Sunday</span>
                  <span class="text-gray-400">{{ settings.businessHours.sunday }}</span>
                </li>
              </ul>
            </div>
          }

          <!-- Enquiry Tips -->
          <div class="bg-[#1e3a5f] rounded-xl p-6 text-white">
            <p class="font-semibold text-sm mb-3">Tips for a faster response</p>
            <ul class="flex flex-col gap-2.5 text-xs text-gray-300">
              <li class="flex gap-2">
                <span class="text-[#f5a623] shrink-0">→</span>
                Training: mention your team size, topic, and preferred dates
              </li>
              <li class="flex gap-2">
                <span class="text-[#f5a623] shrink-0">→</span>
                EV projects: include site location and number of chargers needed
              </li>
              <li class="flex gap-2">
                <span class="text-[#f5a623] shrink-0">→</span>
                Consulting: briefly describe your current challenge
              </li>
              <li class="flex gap-2">
                <span class="text-[#f5a623] shrink-0">→</span>
                Partnerships: tell us about your organisation and goals
              </li>
            </ul>
          </div>

          <!-- Response SLA -->
          <div class="bg-[#f5a623]/10 border border-[#f5a623]/30 rounded-xl p-5 flex items-center gap-4">
            <div class="text-2xl shrink-0">⏱️</div>
            <div>
              <p class="text-[#1e3a5f] font-semibold text-sm">Response within 1 business day</p>
              <p class="text-gray-500 text-xs mt-0.5">
                All enquiries are reviewed by our team and responded to promptly.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class ContactComponent implements OnInit, OnDestroy {

  private fb         = inject(FormBuilder);
  private contactSvc = inject(ContactService);
  private dataSvc    = inject(GloryDataService);
  private seo        = inject(SeoService);
  private sub        = new Subscription();

  // ── State signals ────────────────────────────────────────────
  submitted            = signal(false);
  submitting           = signal(false);
  formSubmitAttempted  = signal(false);
  submittedName        = signal('');
  submittedEmail       = signal('');

  // ── App settings ─────────────────────────────────────────────
  settings: AppSetting | null = null;
  contactCards: { icon: string; label: string; value: string }[] = [];

  // ── Enquiry type options ─────────────────────────────────────
  enquiryTypes: EnquiryType[] = [
    'Corporate IT Training',
    'Software Consulting',
    'EV Charger Installation',
    'Vendor / Training Partnership',
    'Energy Solutions',
    'General Enquiry'
  ];

  // ── Reactive form ────────────────────────────────────────────
  contactForm!: FormGroup;

  ngOnInit(): void {
    this.seo.set({
      title:        'Contact Us',
      description:  'Get in touch with Glory Enterprises for IT training, technology consulting, or EV charger installation enquiries. Based in Delhi | Navi Mumbai. Response within 1 business day.',
      keywords:     'contact Glory Enterprises, IT training enquiry Delhi, EV charger installation quote, consulting enquiry India',
      canonicalUrl: 'https://gloryent.in/contact'
    });
    console.log('[GLORY-CONTACT] ContactComponent initialised.');
    this.buildForm();
    this.loadSettings();
  }

  // ── Build form with validators ───────────────────────────────
  private buildForm(): void {
    this.contactForm = this.fb.group({
      name:        ['', [Validators.required, Validators.minLength(2)]],
      company:     [''],
      email:       ['', [Validators.required, Validators.email]],
      phone:       ['', [Validators.pattern(/^[6-9]\d{9}$/)]],
      enquiryType: ['', Validators.required],
      message:     ['', [Validators.required, Validators.minLength(20)]]
    });
    console.log('[GLORY-CONTACT] Reactive form built — controls:', Object.keys(this.contactForm.controls));
  }

  // ── Load app settings for info panel ────────────────────────
  private loadSettings(): void {
    this.sub.add(
      this.dataSvc.getAppSettings().subscribe({
        next: (s) => {
          this.settings = s;
          this.contactCards = [
            { icon: '✉️', label: 'Email',    value: s.contact.email },
            { icon: '🌐', label: 'Website',  value: s.domain },
            { icon: '📍', label: 'Location', value: `${s.contact.city}, ${s.contact.state}, ${s.contact.country}` }
          ];
          console.log('[GLORY-CONTACT] AppSettings loaded — contact info ready.');
        },
        error: (err) => console.error('[GLORY-CONTACT] AppSettings load error:', err)
      })
    );
  }

  // ── Submit handler ───────────────────────────────────────────
  onSubmit(): void {
    this.formSubmitAttempted.set(true);

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      console.warn('[GLORY-CONTACT] Validation failed — form is invalid.', this.getValidationErrors());
      return;
    }

    const payload: ContactLead = {
      name:        this.contactForm.value.name.trim(),
      company:     this.contactForm.value.company?.trim() || '',
      email:       this.contactForm.value.email.trim(),
      phone:       this.contactForm.value.phone?.trim() || '',
      enquiryType: this.contactForm.value.enquiryType,
      message:     this.contactForm.value.message.trim()
    };

    console.log('[GLORY-CONTACT] Submitting lead payload:', payload);
    this.submitting.set(true);

    this.sub.add(
      this.contactSvc.submitLead(payload).subscribe({
        next: (saved) => {
          console.log('[GLORY-API] Lead submission successful — id:', saved.id, '| status:', saved.status);
          this.submittedName.set(payload.name);
          this.submittedEmail.set(payload.email);
          this.submitting.set(false);
          this.submitted.set(true);
        },
        error: (err) => {
          console.error('[GLORY-API] Lead submission error:', err.message);
          this.submitting.set(false);
        }
      })
    );
  }

  // ── Reset form ───────────────────────────────────────────────
  resetForm(): void {
    this.contactForm.reset();
    this.submitted.set(false);
    this.formSubmitAttempted.set(false);
    console.log('[GLORY-CONTACT] Form reset — ready for new enquiry.');
  }

  // ── Template helpers ─────────────────────────────────────────

  // Returns true when a field should show a specific error
  showError(field: string, error: string): boolean {
    const ctrl = this.contactForm.get(field);
    return !!(ctrl && ctrl.touched && ctrl.errors?.[error]);
  }

  // Returns border colour class based on field state
  fieldClass(field: string): string {
    const ctrl = this.contactForm.get(field);
    if (!ctrl || !ctrl.touched) return 'border-gray-300 focus:border-[#1e3a5f]';
    return ctrl.invalid
      ? 'border-red-400 focus:border-red-500 bg-red-50'
      : 'border-green-400 focus:border-green-500';
  }

  // Collects all current validation errors for console logging
  private getValidationErrors(): Record<string, unknown> {
    const errors: Record<string, unknown> = {};
    Object.keys(this.contactForm.controls).forEach(key => {
      const ctrl = this.contactForm.get(key);
      if (ctrl?.errors) errors[key] = ctrl.errors;
    });
    return errors;
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    console.log('[GLORY-CONTACT] ContactComponent destroyed — subscriptions cleaned up.');
  }
}
