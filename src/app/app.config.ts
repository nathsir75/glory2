import { ApplicationConfig } from '@angular/core';
import {
  provideRouter,
  withNavigationErrorHandler,
  withPreloading,
  PreloadAllModules,
  withRouterConfig,
  withInMemoryScrolling,
  TitleStrategy
} from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes }          from './app.routes';
import { GloryTitleStrategy } from './core/seo/title.strategy';
import { authInterceptor } from './core/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withPreloading(PreloadAllModules),
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled'
      }),
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      withNavigationErrorHandler((e) =>
        console.error('[GLORY-ROUTE] Navigation error:', e.error?.message ?? e)
      )
    ),
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),
    { provide: TitleStrategy, useClass: GloryTitleStrategy }
  ]
};
