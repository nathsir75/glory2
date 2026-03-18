import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <div class="min-h-screen flex flex-col bg-[#f0f4f8]">
      <app-navbar />
      <main id="main-content" class="flex-1 w-full" role="main">
        <router-outlet />
      </main>
      <app-footer />
    </div>
  `
})
export class PublicLayoutComponent implements OnInit {
  ngOnInit(): void {
    console.log('[GLORY-BOOT] PublicLayoutComponent initialised.');
  }
}
