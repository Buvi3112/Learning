import { ApplicationConfig, provideZoneChangeDetection, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { loggingInterceptor } from './core/interceptors/logging.interceptor';
import { classLoggingInterceptor } from './core/interceptors/class-logging.interceptor';
import { errorsInterceptor } from './core/interceptors/errors.interceptor';
import { credentialsInterceptor } from './core/interceptors/credentials.interceptor';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { AuthEffects } from './store/auth/auth.effects';
import { authFeatureKey, reducer } from './store/auth/auth.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // provideHttpClient(withInterceptors([loggingInterceptor]), withInterceptorsFromDi()),
    // {
    //   provide: HTTP_INTERCEPTORS,
    //   useClass: classLoggingInterceptor,
    //   multi:true
    // }
    provideHttpClient(withInterceptors([errorsInterceptor, credentialsInterceptor])),
    provideStore({[authFeatureKey] : reducer}),
    provideEffects(AuthEffects),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
]
};
