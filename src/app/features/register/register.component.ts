import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  loading = false;
  errorMessage = '';
  readonly form;

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {
    this.form = this.fb.nonNullable.group({
      nom: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        this.nameValidator()
      ]],
      prenom: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        this.nameValidator()
      ]],
      email: ['', [
        Validators.required,
        Validators.email,
        Validators.maxLength(100),
        this.noSpacesValidator()
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(30),
        this.passwordComplexityValidator()
      ]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator() });
  }

  // Validator pour nom et prénom: uniquement lettres, espaces et tirets
  private nameValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value as string;
      if (!value) return null;

      const namePattern = /^[a-zA-ZÀ-ÿ\s-]+$/;
      if (!namePattern.test(value)) {
        return { invalidName: true };
      }

      const hasNumber = /\d/.test(value);
      if (hasNumber) {
        return { hasNumber: true };
      }

      const hasSpecialChar = /[^a-zA-ZÀ-ÿ\s-]/.test(value);
      if (hasSpecialChar) {
        return { hasSpecialChar: true };
      }

      return null;
    };
  }

  // Validator pour email: pas d'espaces
  private noSpacesValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value as string;
      if (!value) return null;

      if (/\s/.test(value)) {
        return { hasSpaces: true };
      }

      return null;
    };
  }

  // Validator pour mot de passe: majuscule, minuscule, chiffre, caractère spécial, pas d'espaces
  private passwordComplexityValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value as string;
      if (!value) return null;

      const errors: ValidationErrors = {};

      if (!/[A-Z]/.test(value)) {
        errors['noUppercase'] = true;
      }

      if (!/[a-z]/.test(value)) {
        errors['noLowercase'] = true;
      }

      if (!/\d/.test(value)) {
        errors['noNumber'] = true;
      }

      if (!/[!@#$%^&*(),.?":{}|<>_\-+=[\]\\;'/`~]/.test(value)) {
        errors['noSpecialChar'] = true;
      }

      if (/\s/.test(value)) {
        errors['hasSpaces'] = true;
      }

      return Object.keys(errors).length > 0 ? errors : null;
    };
  }

  // Validator pour confirmer que les mots de passe correspondent
  private passwordMatchValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const password = control.get('password')?.value;
      const confirmPassword = control.get('confirmPassword')?.value;

      if (!password || !confirmPassword) return null;

      return password === confirmPassword ? null : { passwordMismatch: true };
    };
  }

  // Méthode pour obtenir les messages d'erreur pour chaque champ
  getErrorMessage(fieldName: string): string | null {
    const control = this.form.get(fieldName);
    if (!control || !control.touched || !control.errors) return null;

    const errors = control.errors;

    // Erreurs pour nom et prénom
    if (fieldName === 'nom' || fieldName === 'prenom') {
      const label = fieldName === 'nom' ? 'Le nom' : 'Le prénom';
      if (errors['required']) return `${label} est obligatoire`;
      if (errors['minlength']) return `${label} doit contenir au moins 2 caractères`;
      if (errors['maxlength']) return `${label} ne doit pas dépasser 50 caractères`;
      if (errors['hasNumber']) return `${label} ne doit pas contenir de chiffres`;
      if (errors['hasSpecialChar']) return `${label} ne doit pas contenir de caractères spéciaux`;
      if (errors['invalidName']) return `${label} doit contenir uniquement des lettres, espaces et tirets`;
    }

    // Erreurs pour email
    if (fieldName === 'email') {
      if (errors['required']) return 'L\'email est obligatoire';
      if (errors['email']) return 'Format d\'email invalide';
      if (errors['maxlength']) return 'L\'email ne doit pas dépasser 100 caractères';
      if (errors['hasSpaces']) return 'L\'email ne doit pas contenir d\'espaces';
    }

    // Erreurs pour mot de passe
    if (fieldName === 'password') {
      if (errors['required']) return 'Le mot de passe est obligatoire';
      if (errors['minlength']) return 'Le mot de passe doit contenir au moins 8 caractères';
      if (errors['maxlength']) return 'Le mot de passe ne doit pas dépasser 30 caractères';
      if (errors['noUppercase']) return 'Le mot de passe doit contenir au moins une lettre majuscule';
      if (errors['noLowercase']) return 'Le mot de passe doit contenir au moins une lettre minuscule';
      if (errors['noNumber']) return 'Le mot de passe doit contenir au moins un chiffre';
      if (errors['noSpecialChar']) return 'Le mot de passe doit contenir au moins un caractère spécial';
      if (errors['hasSpaces']) return 'Le mot de passe ne doit pas contenir d\'espaces';
    }

    // Erreurs pour confirmation mot de passe
    if (fieldName === 'confirmPassword') {
      if (errors['required']) return 'La confirmation du mot de passe est obligatoire';
      if (this.form.errors?.['passwordMismatch']) return 'Les mots de passe ne correspondent pas';
    }

    return null;
  }

  submit(): void {
    // Marquer tous les champs comme touchés pour afficher les erreurs
    this.form.markAllAsTouched();

    if (this.form.invalid || this.loading) {
      return;
    }

    const { nom, prenom, email, password } = this.form.getRawValue();

    this.loading = true;
    this.errorMessage = '';

    const username = this.buildUsername(prenom, nom);

    // Trim et normaliser les données avant envoi
    const payload = {
      nom: nom.trim(),
      prenom: prenom.trim(),
      username,
      email: email.trim().toLowerCase(),
      password
    };

    this.authService.register(payload).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/login-candidat']);
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = this.extractBackendMessage(error);
      }
    });
  }

  private buildUsername(prenom: string, nom: string): string {
    const normalize = (value: string) =>
      value
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '');

    const first = normalize(prenom);
    const last = normalize(nom);
    let username = `${first}.${last}`.replace(/^\.|\.$/g, '');
    const suffix = Math.floor(1000 + Math.random() * 9000).toString();
    username = `${username}.${suffix}`;

    if (username.length < 4) {
      username = `user${Date.now().toString().slice(-6)}`;
    }

    return username.slice(0, 60);
  }

  private extractBackendMessage(error: HttpErrorResponse): string {
    console.error('Erreur inscription complète:', {
      status: error.status,
      statusText: error.statusText,
      errorObject: error.error,
      url: error.url,
      headers: error.headers
    });

    if (error.status === 0) {
      return 'Serveur injoignable ou CORS bloqué. Vérifiez que le backend tourne sur http://localhost:8080.';
    }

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

    if (typeof error.error === 'string' && error.error.trim().length > 0) {
      return error.error;
    }

    return `Erreur ${error.status}: ${error.statusText || 'Inscription impossible'}. Vérifiez la console (F12) pour détails.`;
  }
}
