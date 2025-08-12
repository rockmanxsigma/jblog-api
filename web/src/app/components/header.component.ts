import { Component, OnInit, HostListener, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header 
      [style.transform]="isVisible ? 'translateY(0)' : 'translateY(-100%)'"
      style="background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1); position: fixed; top: 0; left: 0; right: 0; z-index: 1000; transition: transform 0.3s ease-in-out;">
      <div style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; height: 64px;">
          <!-- Logo JGazette avec éclair -->
          <div style="display: flex; align-items: center;">
            <a href="#" style="display: flex; align-items: center; text-decoration: none; color: #2563eb;">
              <!-- Éclair violet -->
              <svg style="width: 32px; height: 32px; color: #9333ea; margin-right: 8px;" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              <!-- Texte JGazette -->
              <span style="font-size: 24px; font-weight: bold;">JGazette</span>
            </a>
          </div>

          <!-- Navigation simple -->
          <nav style="display: flex; gap: 24px;">
            <a href="#" style="color: #6b7280; text-decoration: none; font-weight: 500; transition: color 0.2s;">Accueil</a>
            <a href="#" style="color: #6b7280; text-decoration: none; font-weight: 500; transition: color 0.2s;">Articles</a>
            <a href="#" style="color: #6b7280; text-decoration: none; font-weight: 500; transition: color 0.2s;">À propos</a>
          </nav>

          <!-- Bouton de test -->
          <button (click)="testHeader()" style="background: #dc2626; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: 500;">
            🧪 Test Header
          </button>
        </div>
      </div>
    </header>

    <!-- Spacer pour compenser le header fixe -->
    <div style="height: 64px;"></div>
  `,
  styles: []
})
export class HeaderComponent implements OnInit, OnDestroy {
  isVisible = true; // État de visibilité du header
  lastScrollTop = 0; // Position de scroll précédente
  scrollThreshold = 10; // Seuil de scroll pour déclencher l'animation

  constructor() {
    console.log('🎯 HeaderComponent loaded successfully');
  }

  ngOnInit(): void {
    console.log('🎯 HeaderComponent initialized with scroll detection');
  }

  ngOnDestroy(): void {
    // Nettoyage si nécessaire
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Déterminer la direction du scroll
    if (currentScrollTop > this.lastScrollTop && currentScrollTop > this.scrollThreshold) {
      // Scroll vers le bas - masquer le header
      this.isVisible = false;
    } else if (currentScrollTop < this.lastScrollTop) {
      // Scroll vers le haut - afficher le header
      this.isVisible = true;
    }
    
    this.lastScrollTop = currentScrollTop;
  }

  testHeader() {
    alert('✅ Header flottant fonctionne parfaitement !');
    console.log('✅ Header click test successful');
  }
}
