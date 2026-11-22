import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CodeFile, CodeModalComponent } from '../code-modal/code-modal.component';

// Pantalla inicial: recoge un nombre y navega al componente del saludo.
@Component({
  imports: [FormsModule, RouterLink, CodeModalComponent],
  selector: 'app-welcome',
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {
  // El texto que se escriba en el input se guarda aquí mediante ngModel.
  name = '';

  // Control del modal de código de ejemplo
  readonly showCodeModal = signal<boolean>(false);

  readonly codeFiles: CodeFile[] = [
    {
      name: 'welcome.ts',
      language: 'typescript',
      code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-welcome',
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {
  // [(ngModel)] mantiene sincronizada esta variable con el <input>
  name = '';

  // Inyección del servicio Router para navegación programática
  constructor(private readonly router: Router) {}

  startAdventure(): void {
    const name = this.name.trim();
    if (name) {
      // Navegación hacia la ruta '/saludo/:name'
      void this.router.navigate(['/saludo', name]);
    }
  }
}`,
    },
    {
      name: 'welcome.html',
      language: 'html',
      code: `<!-- Formulario con enlace de evento (ngSubmit) -->
<form class="name-form" (ngSubmit)="startAdventure()">
  <label for="hero-name">¿Cómo te llamas?</label>
  <div class="input-row">
    <!-- Enlace bidireccional [(ngModel)] -->
    <input
      id="hero-name"
      name="heroName"
      type="text"
      [(ngModel)]="name"
      placeholder="Escribe tu nombre"
      required
    />
    <!-- Property binding [disabled] basado en el estado del nombre -->
    <button type="submit" [disabled]="!name.trim()">
      ¡Vamos! →
    </button>
  </div>
</form>`,
    },
  ];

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
