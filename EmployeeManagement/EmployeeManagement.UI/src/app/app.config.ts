import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { loggingInterceptor } from './core/interceptors/logging.interceptor';
import { classLoggingInterceptor } from './core/interceptors/class-logging.interceptor';
import { errorsInterceptor } from './core/interceptors/errors.interceptor';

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
    provideHttpClient(withInterceptors([errorsInterceptor]))
  ]
};
