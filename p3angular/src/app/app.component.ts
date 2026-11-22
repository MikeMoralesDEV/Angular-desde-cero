import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

/**
 * Shell / Carcasa principal de la aplicación.
 * 
 * Responsabilidades:
 * - Separación entre el armazón de la app y las pantallas enrutadas (<router-outlet />).
 * - Navegación reactiva con RouterLink y RouterLinkActive para marcar la pestaña activa.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly title = 'Angular desde cero: Misión 03';
}
