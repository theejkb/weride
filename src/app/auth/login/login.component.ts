import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="login-container">
      <h2>Connexion Motards</h2>

      <form (ngSubmit)="login()" #loginForm="ngForm">
        <input
          type="email"
          name="email"
          [(ngModel)]="email"
          placeholder="Email"
          required
        />
        <input
          type="password"
          name="password"
          [(ngModel)]="password"
          placeholder="Mot de passe"
          required
        />
        <button type="submit" [disabled]="loginForm.invalid">Se connecter</button>
      </form>

      <p *ngIf="errorMessage" class="error">{{ errorMessage }}</p>

      <hr />
      <button (click)="loginWithGoogle()">Se connecter avec Google</button>
      <p>
        Pas encore inscrit ?
        <a routerLink="/signup">Créer un compte</a>
      </p>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  async login() {
    try {
      await this.authService.loginWithEmail(this.email, this.password);
      await this.router.navigate(['/home']);
    } catch (error: any) {
      this.errorMessage = error.message;
    }
  }

  async loginWithGoogle() {
    try {
      await this.authService.loginWithGoogle();
      await this.router.navigate(['/home']);
    } catch (error: any) {
      this.errorMessage = error.message;
    }
  }
}
