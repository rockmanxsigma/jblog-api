import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header 
      class="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200 transition-transform duration-300 ease-in-out"
      [class]="headerClasses"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo et titre -->
          <div class="flex items-center space-x-3">
            <div class="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
              </svg>
            </div>
            <h1 class="text-xl font-bold text-gray-900">jBlog</h1>
          </div>

          <!-- Navigation -->
          <nav class="hidden md:flex space-x-8">
            <a 
              *ngFor="let item of navigationItems" 
              [href]="item.href" 
              class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              [class.text-blue-600]="item.isActive"
            >
              {{ item.label }}
            </a>
          </nav>

          <!-- Actions utilisateur -->
          <div class="flex items-center space-x-4">
            <ng-container *ngIf="!isLoggedIn; else userMenu">
              <button 
                (click)="onLoginClick()"
                class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Se connecter
              </button>
            </ng-container>
            <ng-template #userMenu>
              <div class="relative">
                <button 
                  (click)="toggleUserMenu()"
                  class="flex items-center space-x-2 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  <span>{{ currentUser?.username || 'Utilisateur' }}</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
                
                <!-- Menu déroulant utilisateur -->
                <div 
                  *ngIf="isUserMenuOpen"
                  class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200"
                >
                  <a 
                    href="#" 
                    class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    (click)="onProfileClick()"
                  >
                    Mon profil
                  </a>
                  <a 
                    href="#" 
                    class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    (click)="onSettingsClick()"
                  >
                    Paramètres
                  </a>
                  <hr class="my-1">
                  <a 
                    href="#" 
                    class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    (click)="onLogoutClick()"
                  >
                    Se déconnecter
                  </a>
                </div>
              </div>
            </ng-template>
          </div>
        </div>
      </div>
    </header>

    <!-- Spacer pour compenser le header fixe -->
    <div class="h-16"></div>
  `,
  styles: []
})
export class HeaderComponent {
  isLoggedIn = false;
  isUserMenuOpen = false;
  currentUser: { username: string; role: string } | null = null;
  
  // Variables pour le header flottant
  private lastScrollTop = 0;
  isHeaderVisible = true;
  isScrollingUp = false;

  navigationItems = [
    { label: 'Accueil', href: '/', isActive: true },
    { label: 'Articles', href: '/articles', isActive: false },
    { label: 'À propos', href: '/about', isActive: false },
    { label: 'Contact', href: '/contact', isActive: false }
  ];

  // Getter pour les classes CSS du header
  get headerClasses(): string {
    let classes = 'fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200 transition-transform duration-300 ease-in-out';
    
    if (!this.isHeaderVisible) {
      classes += ' -translate-y-full';
    }
    
    return classes;
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Détermine la direction du scroll
    this.isScrollingUp = currentScrollTop < this.lastScrollTop;
    
    // Masque le header lors du scroll vers le bas, l'affiche lors du scroll vers le haut
    if (currentScrollTop > 100) { // Seuil pour commencer l'animation
      if (this.isScrollingUp) {
        // Scroll vers le haut - affiche le header
        this.isHeaderVisible = true;
      } else {
        // Scroll vers le bas - masque le header
        this.isHeaderVisible = false;
      }
    } else {
      // En haut de la page - toujours afficher le header
      this.isHeaderVisible = true;
    }
    
    this.lastScrollTop = currentScrollTop;
  }

  onLoginClick() {
    console.log('Bouton connexion cliqué');
    // TODO: Implémenter la logique de connexion
  }

  onProfileClick() {
    console.log('Profil cliqué');
    this.isUserMenuOpen = false;
    // TODO: Navigation vers le profil
  }

  onSettingsClick() {
    console.log('Paramètres cliqués');
    this.isUserMenuOpen = false;
    // TODO: Navigation vers les paramètres
  }

  onLogoutClick() {
    console.log('Déconnexion cliquée');
    this.isLoggedIn = false;
    this.currentUser = null;
    this.isUserMenuOpen = false;
    // TODO: Implémenter la logique de déconnexion
  }

  toggleUserMenu() {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  // Méthode pour mettre à jour l'état de connexion
  updateAuthState(isLoggedIn: boolean, user?: { username: string; role: string }) {
    this.isLoggedIn = isLoggedIn;
    this.currentUser = user || null;
  }

  // Méthode pour mettre à jour la navigation active
  setActiveNavigation(path: string) {
    this.navigationItems = this.navigationItems.map(item => ({
      ...item,
      isActive: item.href === path
    }));
  }
}
