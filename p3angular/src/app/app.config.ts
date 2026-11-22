import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    // withComponentInputBinding() permite que los parámetros de ruta se vinculen automáticamente como inputs en los componentes
    provideRouter(routes, withComponentInputBinding()),
  ],
};
