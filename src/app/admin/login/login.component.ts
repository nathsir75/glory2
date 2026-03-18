import { Component, OnInit, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen bg-[#f0f4f8] flex items-center justify-center px-4">
      <div class="w-full max-w-sm">

        <!-- Logo -->
        <div class="text-center mb-8">
          <p class="text-[#1e3a5f] font-bold text-2xl">
            <span class="text-[#f5a623]">Glory</span> Enterprises
          </p>
          <p class="text-gray-400 text-xs mt-1 uppercase tracking-widest">Admin Portal</p>
        </div>

        <!-- Card -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <h1 class="text-[#1e3a5f] font-bold text-lg mb-1">Sign In</h1>
          <p class="text-gray-400 text-xs mb-6">Enter your admin credentials to continue.</p>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" novalidate class="flex flex-col gap-4">

            <!-- Email -->
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Email</label>
              <input formControlName="email" type="email"
                placeholder="admin@gloryent.in"
                class="w-full border rounded px-3 py-2 text-sm focus:outline-none transition-colors"
                [class]="fieldClass('email')" />
              @if (f['email'].touched && f['email'].hasError('required')) {
                <p class="text-red-500 text-xs mt-1">Email is required.</p>
              }
              @if (f['email'].touched && f['email'].hasError('email')) {
                <p class="text-red-500 text-xs mt-1">Enter a valid email address.</p>
              }
            </div>

            <!-- Password -->
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Password</label>
              <input formControlName="password" type="password"
                placeholder="••••••••"
                class="w-full border rounded px-3 py-2 text-sm focus:outline-none transition-colors"
                [class]="fieldClass('password')" />
              @if (f['password'].touched && f['password'].hasError('required')) {
                <p class="text-red-500 text-xs mt-1">Password is required.</p>
              }
            </div>

            <!-- Auth error -->
            @if (authError) {
              <div class="bg-red-50 border border-red-200 rounded px-3 py-2 text-xs text-red-600">
                {{ authError }}
              </div>
            }

            <!-- Submit -->
            <button type="submit"
              [disabled]="loading"
              class="w-full bg-[#1e3a5f] text-white font-semibold py-2.5 rounded text-sm hover:bg-[#162d4a] transition-colors disabled:opacity-50 mt-1">
              {{ loading ? 'Signing in…' : 'Sign In' }}
            </button>

          </form>
        </div>

        <!-- Back to site -->
        <p class="text-center text-xs text-gray-400 mt-2">
          <a routerLink="/" class="hover:text-[#1e3a5f] transition-colors">← Back to public site</a>
        </p>
      </div>
    </div>
  `
})
export class LoginComponent implements OnInit {

  private fb     = inject(FormBuilder);
  private auth   = inject(AuthService);
  private router = inject(Router);

  authError: string | null = null;
  loading = false;

  loginForm = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  get f() { return this.loginForm.controls; }

  ngOnInit(): void {
    console.log('[GLORY-ADMIN] LoginComponent loaded.');
    if (this.auth.isLoggedIn()) {
      console.log('[GLORY-ADMIN] Already authenticated — redirecting to dashboard.');
      this.router.navigate(['/admin/dashboard']);
    }
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      console.warn('[GLORY-ADMIN] Login form invalid — fields missing.');
      return;
    }

    this.loading   = true;
    this.authError = null;

    const { email, password } = this.loginForm.value;
    console.log('[GLORY-API] Login request →', email);

    this.auth.login(email!, password!).subscribe({
      next: (user) => {
        console.log(`[GLORY-ADMIN] Login OK — ${user.email} (${user.role})`);
        console.log('[GLORY-ROUTE] Redirecting to /admin/dashboard');
        this.router.navigate(['/admin/dashboard']);
      },
      error: (err) => {
        const msg = err?.error?.error ?? 'Invalid credentials. Please try again.';
        console.warn('[GLORY-ADMIN] Login failed:', msg);
        this.authError = msg;
        this.loading   = false;
      }
    });
  }

  fieldClass(field: string): string {
    const ctrl = this.loginForm.get(field);
    if (!ctrl || !ctrl.touched) return 'border-gray-300 focus:border-[#1e3a5f]';
    return ctrl.invalid ? 'border-red-400 bg-red-50' : 'border-green-400';
  }
}
