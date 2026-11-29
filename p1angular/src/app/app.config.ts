import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// Configuración global que se entrega al arrancar la aplicación.
export const appConfig: ApplicationConfig = {
  providers: [
    // Registra manejadores globales para errores que ocurren en el navegador.
    provideBrowserGlobalErrorListeners(),
    // Habilita la navegación usando la lista de app.routes.ts.
    provideRouter(routes),
  ],
};
