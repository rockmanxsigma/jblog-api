import { Component } from '@angular/core';
import { HeaderComponent } from './components/header.component';
import { PostListComponent } from './components/post-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, PostListComponent],
  template: `
    <!-- Header fixe en haut -->
    <app-header></app-header>
    
    <!-- Page d'accueil épurée avec posts -->
    <div class="min-h-screen bg-gray-50">
      <!-- Section des posts -->
      <div class="pt-20 pb-16 px-5">
        <div class="max-w-6xl mx-auto">
          <!-- En-tête simple -->
          <div class="text-center mb-12">
            <h1 class="text-4xl font-bold text-gray-800 mb-4">📰 JGazette</h1>
            <p class="text-lg text-gray-600">Vos articles et actualités</p>
          </div>

          <!-- Composant PostList pour afficher les posts depuis l'API -->
          <app-post-list></app-post-list>
        </div>
      </div>
    </div>

    <!-- Footer simple -->
    <div class="bg-white border-t border-gray-200 py-6">
      <div class="max-w-6xl mx-auto px-5 text-center">
        <p class="text-gray-600">
          © 2024 <span class="font-semibold text-blue-600">JGazette</span>
        </p>
      </div>
    </div>
  `,
  styles: []
})
export class App {
  constructor() {
    console.log('🚀 App component loaded - Clean homepage with posts from API');
  }
}
