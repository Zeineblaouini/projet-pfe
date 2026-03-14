import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login-admin',
  imports: [ReactiveFormsModule],
  templateUrl: './login-admin.component.html',
  styleUrl: './login-admin.component.css'
})
export class LoginAdminComponent {
  loading = false;
  errorMessage = '';
  readonly form;

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {
    this.form = this.fb.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  submit(): void {
    if (this.form.invalid || this.loading) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const { email, password } = this.form.getRawValue();
    this.authService.login(email, password).subscribe({
      next: (user) => {
        this.loading = false;

        if (user.role === 'RESPONSABLE_RH') {
          this.router.navigate(['/espace-rh']);
          return;
        }
        if (user.role === 'ADMIN') {
          this.router.navigate(['/espace-admin']);
          return;
        }

        this.errorMessage = 'Cet accès est réservé à l’administration.';
        this.authService.clearSession();
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Email ou mot de passe invalide.';
      }
    });
  }
}
