import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

console.log('[GLORY-BOOT] Bootstrapping Glory Enterprises application...');

bootstrapApplication(AppComponent, appConfig)
  .then(() => console.log('[GLORY-BOOT] Application bootstrapped successfully.'))
  .catch(err => console.error('[GLORY-BOOT] Bootstrap failed:', err));
