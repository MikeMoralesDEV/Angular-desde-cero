import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Este componente es la carcasa de la aplicación: Angular inserta dentro
// del router-outlet la pantalla correspondiente a la dirección del navegador.
@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
