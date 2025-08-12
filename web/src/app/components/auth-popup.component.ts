import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, LoginForm, RegisterForm } from '../services/auth.service';

@Component({
  selector: 'app-auth-popup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Overlay de fond - affiché seulement si isVisible est true -->
    <div 
      *ngIf="isVisible"
      class="fixed inset-0 bg-black bg-opacity-20 z-50 flex items-center justify-center p-4"
      (click)="onOverlayClick()"
    >
      <!-- Popup -->
      <div 
        class="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto"
        (click)="onPopupClick($event)"
      >
        <!-- En-tête -->
        <div class="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 class="text-xl font-bold text-gray-900">
            {{ isLoginMode ? 'Connexion' : 'Créer un compte' }}
          </h2>
          <button 
            (click)="onCloseClick()"
            class="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Messages d'erreur -->
        <div *ngIf="errorMessage" class="px-6 pt-4">
          <div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {{ errorMessage }}
          </div>
        </div>

        <!-- Messages de succès -->
        <div *ngIf="successMessage" class="px-6 pt-4">
          <div class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
            {{ successMessage }}
          </div>
        </div>

        <!-- Contenu -->
        <div class="p-6">
          <!-- Formulaire de connexion -->
          <form *ngIf="isLoginMode" (ngSubmit)="onLoginSubmit()" class="space-y-4">
            <div>
              <label for="login-email" class="block text-sm font-medium text-gray-700 mb-1">
                Adresse e-mail
              </label>
              <input
                id="login-email"
                type="email"
                [(ngModel)]="loginForm.email"
                name="email"
                required
                [disabled]="isLoading"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                placeholder="votre@email.com"
              />
            </div>
            
            <div>
              <label for="login-password" class="block text-sm font-medium text-gray-700 mb-1">
                Mot de passe
              </label>
              <input
                id="login-password"
                type="password"
                [(ngModel)]="loginForm.password"
                name="password"
                required
                [disabled]="isLoading"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              [disabled]="isLoading"
              class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
            >
              <svg *ngIf="isLoading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ isLoading ? 'Connexion...' : 'Se connecter' }}
            </button>
          </form>

          <!-- Formulaire d'inscription -->
          <form *ngIf="!isLoginMode" (ngSubmit)="onRegisterSubmit()" class="space-y-4">
            <div>
              <label for="register-username" class="block text-sm font-medium text-gray-700 mb-1">
                Nom d'utilisateur
              </label>
              <input
                id="register-username"
                type="text"
                [(ngModel)]="registerForm.username"
                name="username"
                required
                [disabled]="isLoading"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                placeholder="Nom d'utilisateur"
              />
            </div>

            <div>
              <label for="register-email" class="block text-sm font-medium text-gray-700 mb-1">
                Adresse e-mail
              </label>
              <input
                id="register-email"
                type="email"
                [(ngModel)]="registerForm.email"
                name="email"
                required
                [disabled]="isLoading"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                placeholder="votre@email.com"
              />
            </div>
            
            <div>
              <label for="register-password" class="block text-sm font-medium text-gray-700 mb-1">
                Mot de passe
              </label>
              <input
                id="register-password"
                type="password"
                [(ngModel)]="registerForm.password"
                name="password"
                required
                [disabled]="isLoading"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label for="register-confirm-password" class="block text-sm font-medium text-gray-700 mb-1">
                Confirmer le mot de passe
              </label>
              <input
                id="register-confirm-password"
                type="password"
                [(ngModel)]="registerForm.confirmPassword"
                name="confirmPassword"
                required
                [disabled]="isLoading"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              [disabled]="isLoading"
              class="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
            >
              <svg *ngIf="isLoading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ isLoading ? 'Création...' : 'Créer un compte' }}
            </button>
          </form>

          <!-- Lien de basculement -->
          <div class="mt-6 text-center">
            <p class="text-sm text-gray-600">
              {{ isLoginMode ? 'Pas encore de compte ?' : 'Déjà un compte ?' }}
              <button
                (click)="toggleMode()"
                [disabled]="isLoading"
                class="text-blue-600 hover:text-blue-700 font-medium transition-colors disabled:opacity-50"
              >
                {{ isLoginMode ? 'Créer un compte' : 'Se connecter' }}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class AuthPopupComponent {
  @Input() isVisible = false;
  @Output() close = new EventEmitter<void>();
  @Output() login = new EventEmitter<LoginForm>();
  @Output() register = new EventEmitter<RegisterForm>();

  isLoginMode = true;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  
  loginForm: LoginForm = {
    email: '',
    password: ''
  };

  registerForm: RegisterForm = {
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor(private authService: AuthService) {}

  onClose() {
    this.close.emit();
  }

  onOverlayClick() {
    this.close.emit();
  }

  onPopupClick(event: Event) {
    event.stopPropagation();
  }

  onCloseClick() {
    this.close.emit();
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.resetMessages();
    this.resetForms();
  }

  onLoginSubmit() {
    if (this.loginForm.email && this.loginForm.password) {
      this.isLoading = true;
      this.resetMessages();

      this.authService.login(this.loginForm).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.successMessage = 'Connexion réussie !';
            this.login.emit({ ...this.loginForm });
            // Fermer la popup après un délai
            setTimeout(() => {
              this.close.emit();
            }, 1500);
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Erreur lors de la connexion';
        }
      });
    }
  }

  onRegisterSubmit() {
    if (this.registerForm.password !== this.registerForm.confirmPassword) {
      this.errorMessage = 'Les mots de passe ne correspondent pas';
      return;
    }
    
    if (this.registerForm.username && this.registerForm.email && this.registerForm.password) {
      this.isLoading = true;
      this.resetMessages();

      this.authService.register(this.registerForm).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.successMessage = 'Compte créé avec succès !';
            this.register.emit({ ...this.registerForm });
            // Fermer la popup après un délai
            setTimeout(() => {
              this.close.emit();
            }, 1500);
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Erreur lors de la création du compte';
        }
      });
    }
  }

  private resetForms() {
    this.loginForm = { email: '', password: '' };
    this.registerForm = { username: '', email: '', password: '', confirmPassword: '' };
  }

  private resetMessages() {
    this.errorMessage = '';
    this.successMessage = '';
  }
}
