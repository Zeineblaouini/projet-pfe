import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login-candidat',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-candidat.component.html',
  styleUrl: './login-candidat.component.css'
})
export class LoginCandidatComponent {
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
    console.log('Tentative connexion avec:', { email, passwordLength: password.length });
    
    this.authService.login(email, password).subscribe({
      next: (user) => {
        console.log('Connexion réussie:', user);
        this.loading = false;
        if (user.role !== 'UTILISATEUR') {
          this.errorMessage = 'Cet accès est réservé aux candidats.';
          this.authService.clearSession();
          return;
        }
        this.router.navigate(['/espace-candidat']);
      },
      error: (err) => {
        console.error('Erreur connexion complète:', err);
        this.loading = false;
        this.errorMessage = 'Email ou mot de passe invalide.';
      }
    });
  }
}
