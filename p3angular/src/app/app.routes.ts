import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { MissionCreateComponent } from './features/mission-create/mission-create.component';
import { MissionDetailComponent } from './features/mission-detail/mission-detail.component';
import { ChallengeComponent } from './features/challenge/challenge.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    title: 'Centro de Mando · Panel de Misiones',
  },
  {
    path: 'nueva-mision',
    component: MissionCreateComponent,
    title: 'Nueva Misión · Centro de Mando',
  },
  {
    path: 'mision/:id',
    component: MissionDetailComponent,
    title: 'Inspección de Misión · Centro de Mando',
  },
  {
    path: 'reto',
    component: ChallengeComponent,
    title: 'Entregable 03: Gremio de Cazarrecompensas (Dragones vs Robots)',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
