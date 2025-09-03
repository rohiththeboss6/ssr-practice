import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { APP_ROUTES } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { mockBackendInterceptor } from './core/interceptors/mock-backend.interceptor';
import { provideClientHydration, withEventReplay, withHttpTransferCacheOptions } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
  provideHttpClient(withInterceptors([mockBackendInterceptor])),
  provideRouter(APP_ROUTES), provideClientHydration(withEventReplay(), withHttpTransferCacheOptions({
    //  filter: (req) => req.url.includes('posts') || req.url.includes('todos'),
    // includeRequestsWithAuthHeaders: true,
    // includePostRequests: true,
  }))]
};
