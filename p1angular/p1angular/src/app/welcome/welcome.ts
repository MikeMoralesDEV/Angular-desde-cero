import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

// Pantalla inicial: recoge un nombre y navega al componente del saludo.
@Component({
  // Importamos las funciones Angular que utiliza el HTML de esta pantalla:
  // FormsModule para ngModel y RouterLink para el enlace al inicio.
  imports: [FormsModule, RouterLink],
  selector: 'app-welcome',
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {
  // El texto que se escriba en el input se guarda aquí mediante ngModel.
  name = '';

  // Angular inyecta Router para que podamos cambiar de página desde TypeScript.
  constructor(private readonly router: Router) {}

  // El formulario llama este método al enviarse; limpiamos espacios sobrantes
  // y ponemos el nombre en la URL para que lo pueda leer el componente Greeting.
  startAdventure(): void {
    const name = this.name.trim();

    if (name) {
      void this.router.navigate(['/saludo', name]);
    }
  }
}
