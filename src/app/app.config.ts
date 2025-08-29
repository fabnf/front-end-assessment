import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
  importProvidersFrom,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { appRoutes } from './app.routes';
import { InMemoryDataService } from './core/auth/services/mock-api';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { PlaylistStore } from './domains/playlist/store/store';
import { UserStore } from './core/auth/store/store';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(appRoutes),
    PlaylistStore,
    UserStore,
    provideHttpClient(),
    importProvidersFrom(
      HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService, {
        delay: 500, // optional: simulate server delay
        passThruUnknownUrl: true, // allow real requests to pass
      }),
    ),
  ],
};
