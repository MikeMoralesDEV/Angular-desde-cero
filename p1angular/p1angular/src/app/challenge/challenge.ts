import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Componente vacío a propósito: aquí empieza la implementación del entregable.
@Component({
  // RouterLink se usa únicamente para volver a la pantalla inicial.
  imports: [RouterLink],
  selector: 'app-challenge',
  templateUrl: './challenge.html',
  styleUrl: './challenge.css',
})
export class Challenge {}
