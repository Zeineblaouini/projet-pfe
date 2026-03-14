import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ConcoursService } from '../../core/services/concours.service';
import { Concours } from '../../core/models/concours.models';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-gestion-concours',
  imports: [ReactiveFormsModule, RouterLink, DatePipe],
  templateUrl: './gestion-concours.component.html',
  styleUrl: './gestion-concours.component.css'
})
export class GestionConcoursComponent implements OnInit {
  loading = false;
  saving = false;
  errorMessage = '';
  concours: Concours[] = [];
  editingId: number | null = null;

  readonly form;

  constructor(
    private readonly fb: FormBuilder,
    private readonly concoursService: ConcoursService,
    private readonly authService: AuthService
  ) {
    this.form = this.fb.nonNullable.group({
      titre: ['', [Validators.required, Validators.maxLength(120)]],
      description: ['', [Validators.required, Validators.maxLength(500)]],
      dateLimite: ['', [Validators.required]],
      actif: [true, [Validators.required]],
      nombrePostes: [1, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.loadConcours();
  }

  loadConcours(): void {
    this.loading = true;
    this.errorMessage = '';

    this.concoursService.list().subscribe({
      next: (items) => {
        this.concours = items;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = this.extractMessage(error, 'Impossible de charger les concours.');
      }
    });
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving) {
      return;
    }

    if (!this.editingId && !this.canCreate()) {
      this.errorMessage = 'Seul le responsable RH peut ajouter un concours.';
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const payload = this.form.getRawValue();
    const request$ = this.editingId
      ? this.concoursService.update(this.editingId, payload)
      : this.concoursService.create(payload);

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.resetForm();
        this.loadConcours();
      },
      error: (error: HttpErrorResponse) => {
        this.saving = false;
        this.errorMessage = this.extractMessage(error, 'Enregistrement du concours impossible.');
      }
    });
  }

  startEdit(item: Concours): void {
    this.editingId = item.id;
    this.form.patchValue({
      titre: item.titre,
      description: item.description,
      dateLimite: item.dateLimite,
      actif: item.actif,
      nombrePostes: item.nombrePostes
    });
  }

  remove(item: Concours): void {
    if (!this.canDelete()) {
      this.errorMessage = 'Seul le responsable RH peut supprimer un concours.';
      return;
    }

    if (this.saving) {
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    this.concoursService.delete(item.id).subscribe({
      next: () => {
        this.saving = false;
        if (this.editingId === item.id) {
          this.resetForm();
        }
        this.loadConcours();
      },
      error: (error: HttpErrorResponse) => {
        this.saving = false;
        this.errorMessage = this.extractMessage(error, 'Suppression du concours impossible.');
      }
    });
  }

  resetForm(): void {
    this.editingId = null;
    this.form.reset({ titre: '', description: '', dateLimite: '', actif: true, nombrePostes: 1 });
  }

  canCreate(): boolean {
    const user = this.authService.getCurrentUser();
    return user?.role === 'RESPONSABLE_RH';
  }

  canDelete(): boolean {
    const user = this.authService.getCurrentUser();
    return user?.role === 'RESPONSABLE_RH';
  }

  isAdminOnly(): boolean {
    const user = this.authService.getCurrentUser();
    return user?.role === 'ADMIN';
  }

  private extractMessage(error: HttpErrorResponse, fallback: string): string {
    const payload = error.error as { message?: string; errors?: Record<string, string> } | null;
    if (payload?.errors) {
      const firstError = Object.values(payload.errors)[0];
      if (firstError) {
        return firstError;
      }
    }
    if (payload?.message) {
      return payload.message;
    }
    return fallback;
  }
}
