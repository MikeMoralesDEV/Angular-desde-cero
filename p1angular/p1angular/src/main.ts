import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Punto de entrada de la aplicación. bootstrapApplication crea el componente raíz
// App y aplica la configuración global; app-root es el nodo donde se monta en index.html.
// Para trabajar, npm start inicia el servidor de desarrollo: compila al guardar
// y actualiza el navegador. npm run build genera archivos optimizados en dist/
// para publicar; compilar no es lo mismo que iniciar el servidor.
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
