import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MissionService } from '../../core/services/mission.service';
import { CodeFile, CodeModalComponent } from '../../shared/components/code-modal/code-modal.component';

@Component({
  selector: 'app-mission-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, CodeModalComponent],
  templateUrl: './mission-create.component.html',
  styleUrl: './mission-create.component.css',
})
export class MissionCreateComponent {
  private readonly fb = inject(FormBuilder);
  private readonly missionService = inject(MissionService);
  private readonly router = inject(Router);

  readonly showCodeModal = signal<boolean>(false);

  readonly codeFiles: CodeFile[] = [
    {
      name: 'mission-create.component.ts',
      language: 'typescript',
      code: `import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-mission-create',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './mission-create.component.html',
})
export class MissionCreateComponent {
  private readonly fb = inject(FormBuilder);
  private readonly missionService = inject(MissionService);
  private readonly router = inject(Router);

  // Declaración explícita y síncrona del formulario con validadores
  readonly form: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    priority: ['media', [Validators.required]],
    rewardCredits: [500, [Validators.required, Validators.min(50)]],
    assignedHero: ['', [Validators.required]],
    dueDate: ['', [Validators.required]],
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Dispara visualización de errores
      return;
    }

    // Invocación al Store del servicio
    this.missionService.addMission(this.form.value);
    void this.router.navigate(['/']);
  }
}`,
    },
    {
      name: 'mission-create.component.html',
      language: 'html',
      code: `<form [formGroup]="form" (ngSubmit)="onSubmit()">
  <!-- Vinculación del control mediante formControlName -->
  <div class="form-group" [class.has-error]="titleCtrl?.invalid && titleCtrl?.touched">
    <label for="title">Título *</label>
    <input id="title" formControlName="title" />

    <!-- Mensajes de error en tiempo real condicionados -->
    @if (titleCtrl?.invalid && titleCtrl?.touched) {
      <small class="error-msg">
        @if (titleCtrl?.errors?.['required']) { El título es obligatorio. }
        @if (titleCtrl?.errors?.['minlength']) { Mínimo 5 caracteres. }
      </small>
    }
  </div>

  <button type="submit" [disabled]="form.invalid">Desplegar</button>
</form>`,
    },
  ];

  readonly form: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(250)]],
    priority: ['media', [Validators.required]],
    rewardCredits: [500, [Validators.required, Validators.min(50), Validators.max(10000)]],
    assignedHero: ['', [Validators.required, Validators.minLength(3)]],
    dueDate: ['', [Validators.required]],
  });

  get titleCtrl() { return this.form.get('title'); }
  get descCtrl() { return this.form.get('description'); }
  get rewardCtrl() { return this.form.get('rewardCredits'); }
  get heroCtrl() { return this.form.get('assignedHero'); }
  get dueDateCtrl() { return this.form.get('dueDate'); }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.value;

    this.missionService.addMission({
      title: formValue.title.trim(),
      description: formValue.description.trim(),
      priority: formValue.priority,
      rewardCredits: Number(formValue.rewardCredits),
      assignedHero: formValue.assignedHero.trim(),
      dueDate: formValue.dueDate,
    });

    void this.router.navigate(['/']);
  }
}
