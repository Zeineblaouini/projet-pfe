import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AdminManagementService } from '../../core/services/admin-management.service';
import { AdminUser } from '../../core/models/admin.models';

@Component({
  selector: 'app-gestion-admins',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './gestion-admins.component.html',
  styleUrl: './gestion-admins.component.css'
})
export class GestionAdminsComponent implements OnInit {
  loading = false;
  saving = false;
  errorMessage = '';
  admins: AdminUser[] = [];

  readonly form;

  constructor(
    private readonly fb: FormBuilder,
    private readonly adminManagementService: AdminManagementService
  ) {
    this.form = this.fb.nonNullable.group({
      nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      prenom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      username: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(60)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(30)]]
    });
  }

  ngOnInit(): void {
    this.loadAdmins();
  }

  loadAdmins(): void {
    this.loading = true;
    this.errorMessage = '';

    this.adminManagementService.list().subscribe({
      next: (items) => {
        this.admins = items;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = this.extractMessage(error, 'Impossible de charger les admins.');
      }
    });
  }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving) {
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const payload = this.form.getRawValue();
    this.adminManagementService.create(payload).subscribe({
      next: () => {
        this.saving = false;
        this.form.reset({ nom: '', prenom: '', username: '', email: '', password: '' });
        this.loadAdmins();
      },
      error: (error: HttpErrorResponse) => {
        this.saving = false;
        this.errorMessage = this.extractMessage(error, 'Création admin impossible.');
      }
    });
  }

  toggleStatus(admin: AdminUser): void {
    if (this.saving) {
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    this.adminManagementService.updateStatus(admin.id, { enabled: !admin.enabled }).subscribe({
      next: () => {
        this.saving = false;
        this.loadAdmins();
      },
      error: (error: HttpErrorResponse) => {
        this.saving = false;
        this.errorMessage = this.extractMessage(error, 'Mise à jour du statut impossible.');
      }
    });
  }

  remove(admin: AdminUser): void {
    if (this.saving) {
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    this.adminManagementService.delete(admin.id).subscribe({
      next: () => {
        this.saving = false;
        this.loadAdmins();
      },
      error: (error: HttpErrorResponse) => {
        this.saving = false;
        this.errorMessage = this.extractMessage(error, 'Suppression admin impossible.');
      }
    });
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
