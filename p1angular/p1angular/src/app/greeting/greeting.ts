import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

// Esta es una página/componente distinto del formulario de bienvenida.
@Component({
  // RouterLink permite navegar desde esta plantilla sin recargar la aplicación.
  imports: [RouterLink],
  selector: 'app-greeting',
  templateUrl: './greeting.html',
  styleUrl: './greeting.css',
})
export class Greeting {
  // ActivatedRoute representa la ruta actual; leemos de ella el parámetro :name.
  readonly name: string;

  constructor(route: ActivatedRoute) {
    // La ruta /saludo/Miguel entrega "Miguel" como parámetro de URL.
    this.name = route.snapshot.paramMap.get('name')?.trim() || 'explorador';
  }
}
