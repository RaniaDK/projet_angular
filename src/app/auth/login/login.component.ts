import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  loading = signal(false);
  errorMsg = signal('');
  hidePassword = signal(true);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async onSubmit(): Promise<void> {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.errorMsg.set('');
    try {
      await this.authService.login(
        this.form.value.email!,
        this.form.value.password!
      );
    } catch (err: any) {
      this.errorMsg.set(this.mapError(err.code));
    } finally {
      this.loading.set(false);
    }
  }

  private mapError(code: string): string {
    const messages: Record<string, string> = {
      'auth/invalid-credential': 'Email ou mot de passe incorrect.',
      'auth/user-not-found': 'Aucun compte associé à cet email.',
      'auth/wrong-password': 'Mot de passe incorrect.',
      'auth/too-many-requests': 'Trop de tentatives. Réessayez plus tard.',
    };
    return messages[code] ?? 'Une erreur est survenue. Veuillez réessayer.';
  }
}
