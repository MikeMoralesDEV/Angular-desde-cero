import { Routes } from '@angular/router';
import { Challenge } from './challenge/challenge';
import { Greeting } from './greeting/greeting';
import { Welcome } from './welcome/welcome';

// Cada ruta conecta una dirección del navegador con el componente que muestra
// esa pantalla. El parámetro :name transporta el nombre hasta el saludo.
export const routes: Routes = [
  { path: '', component: Welcome },
  { path: 'saludo/:name', component: Greeting },
  { path: 'reto', component: Challenge },
  // Si la dirección no coincide con las anteriores, volvemos al inicio.
  { path: '**', redirectTo: '' },
];
