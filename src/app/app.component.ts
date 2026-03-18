import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet />`
})
export class AppComponent implements OnInit {
  private router = inject(Router);

  // takeUntilDestroyed() ties the subscription lifetime to this
  // component's destroy context — no manual unsubscribe needed.
  private destroyed$ = takeUntilDestroyed();

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter(e => e instanceof NavigationEnd),
        this.destroyed$
      )
      .subscribe((e) => {
        console.log(`[GLORY-ROUTE] Navigated to: ${(e as NavigationEnd).urlAfterRedirects}`);
      });
  }
}
