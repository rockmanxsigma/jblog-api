import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Post } from '../models/post.model';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Test direct de l'API -->
    <div class="space-y-6">
      <!-- Bouton de test API -->
      <div class="text-center mb-8">
        <button 
          (click)="testApi()" 
          class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-lg">
          🧪 Tester l'API http://localhost:5000/posts
        </button>
      </div>

      <!-- État de chargement -->
      <div *ngIf="loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p class="mt-4 text-gray-600">Chargement des articles depuis l'API...</p>
      </div>

      <!-- Message d'erreur -->
      <div *ngIf="error" class="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <h3 class="text-lg font-medium text-red-800 mb-2">❌ Erreur API</h3>
        <p class="text-red-700 mb-4">{{ error }}</p>
        <div class="text-sm text-red-600 text-left bg-red-100 p-3 rounded">
          <p><strong>URL testée :</strong> http://localhost:5000/posts</p>
          <p><strong>Méthode :</strong> GET</p>
          <p><strong>Headers :</strong> Content-Type: application/json</p>
        </div>
      </div>

      <!-- Résultat de l'API -->
      <div *ngIf="apiResponse" class="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 class="text-lg font-medium text-green-800 mb-4">✅ Réponse de l'API</h3>
        <div class="text-sm text-green-700 bg-green-100 p-3 rounded mb-4">
          <p><strong>Status :</strong> Succès</p>
          <p><strong>Nombre de posts :</strong> {{ posts.length }}</p>
          <p><strong>Type de posts :</strong> {{ typeof posts }}</p>
          <p><strong>Posts est un array :</strong> {{ isArray(posts) }}</p>
          <p><strong>Premier post :</strong> {{ posts[0] ? 'Oui' : 'Non' }}</p>
          <p><strong>Réponse complète :</strong></p>
          <pre class="mt-2 text-xs overflow-auto">{{ apiResponse | json }}</pre>
        </div>
      </div>

      <!-- Grille des posts -->
      <div *ngIf="posts.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article 
          *ngFor="let post of posts; let i = index" 
          class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
          
          <!-- Image du post (si disponible) -->
          <div *ngIf="post.featuredImage" class="aspect-video bg-gray-200 overflow-hidden">
            <img [src]="post.featuredImage" [alt]="post.title" class="w-full h-full object-cover">
          </div>
          
          <!-- Contenu du post -->
          <div class="p-6">
            <!-- Titre -->
            <h3 class="text-xl font-semibold text-gray-800 mb-3 line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer">
              {{ post.title }}
            </h3>
            
            <!-- Extrait -->
            <p class="text-gray-600 text-sm mb-4 line-clamp-3">{{ post.excerpt }}</p>
            
            <!-- Métadonnées -->
            <div class="flex items-center justify-between text-xs text-gray-500 mb-4">
              <span class="flex items-center">
                <span class="mr-1">📅</span>
                {{ post.createdAt | date:'shortDate' }}
              </span>
              <span class="flex items-center">
                <span class="mr-1">⏱️</span>
                {{ post.readTime }} min
              </span>
            </div>
            
            <!-- Tags -->
            <div class="flex flex-wrap gap-2 mb-4">
              <span 
                *ngFor="let tag of post.tags" 
                class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                #{{ tag }}
              </span>
            </div>
            
            <!-- Auteur et likes -->
            <div class="flex items-center justify-between text-sm text-gray-600">
              <span class="flex items-center">
                <span class="mr-2">👤</span>
                {{ typeof post.author === 'string' ? post.author : post.author.profile.firstName + ' ' + post.author.profile.lastName }}
              </span>
              <span class="flex items-center">
                <span class="mr-1">❤️</span>
                {{ post.likesCount || 0 }}
              </span>
            </div>
          </div>
        </article>
      </div>

      <!-- Debug forcé - Afficher toujours les posts -->
      <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mt-6">
        <h3 class="text-lg font-medium text-yellow-800 mb-4">🐛 Debug - Affichage forcé des posts</h3>
        <div class="text-sm text-yellow-700">
          <p><strong>Posts.length :</strong> {{ posts.length }}</p>
          <p><strong>Posts type :</strong> {{ typeof posts }}</p>
          <p><strong>Posts isArray :</strong> {{ isArray(posts) }}</p>
          <p><strong>Posts[0] exists :</strong> {{ posts[0] ? 'OUI' : 'NON' }}</p>
          <p><strong>Posts[0] title :</strong> {{ posts[0]?.title || 'Pas de titre' }}</p>
          <p><strong>Posts[0] keys :</strong> {{ posts[0] ? getObjectKeys(posts[0]) : 'Pas de post' }}</p>
        </div>
        
        <!-- Affichage brut des posts -->
        <div class="mt-4">
          <h4 class="font-medium text-yellow-800 mb-2">Posts bruts :</h4>
          <div *ngFor="let post of posts; let i = index" class="bg-white p-3 rounded border mb-2">
            <p><strong>Post {{ i + 1 }}:</strong> {{ post | json }}</p>
          </div>
        </div>
      </div>

      <!-- Message si pas de posts -->
      <div *ngIf="!loading && !posts.length && !error && !apiResponse" class="text-center py-12">
        <div class="text-gray-400 text-6xl mb-4">🧪</div>
        <h3 class="text-xl font-medium text-gray-600 mb-2">Test de l'API</h3>
        <p class="text-gray-500">Cliquez sur le bouton ci-dessus pour tester la connexion à votre API.</p>
      </div>
    </div>
  `,
  styles: []
})
export class PostListComponent implements OnInit {
  posts: Post[] = [];
  loading = false;
  error: string | null = null;
  apiResponse: any = null;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {
    console.log('📰 PostListComponent loaded - Direct API testing mode');
  }

  ngOnInit(): void {
    console.log('📰 PostListComponent ngOnInit - Ready to test API');
  }

  async testApi(): Promise<void> {
    console.log('🧪 Testing API: http://localhost:5000/posts');
    
    this.loading = true;
    this.error = null;
    this.apiResponse = null;
    this.posts = [];
    
    // Forcer la mise à jour immédiate
    this.cdr.detectChanges();

    try {
      // Test direct de l'API
      const response: any = await this.http.get('http://localhost:5000/posts').toPromise();
      
      console.log('✅ API Response:', response);
      console.log('🔍 Response type:', typeof response);
      console.log('🔍 Response is array:', Array.isArray(response));
      console.log('🔍 Response keys:', response ? Object.keys(response) : 'null');
      
      this.apiResponse = response;
      
      if (response && typeof response === 'object' && 'data' in response) {
        console.log('📊 Using response.data structure');
        this.posts = response.data || [];
        console.log('📚 Posts from data:', this.posts);
      } else if (Array.isArray(response)) {
        console.log('📊 Using direct array structure');
        this.posts = response;
        console.log('📚 Posts from array:', this.posts);
      } else {
        console.log('📊 Unknown structure, trying to extract posts');
        // Essayer différentes structures possibles
        if (response && response.posts) {
          this.posts = response.posts;
          console.log('📚 Posts from response.posts:', this.posts);
        } else if (response && response.items) {
          this.posts = response.items;
          console.log('📚 Posts from response.items:', this.posts);
        } else {
          console.log('❌ No posts found in response');
          this.posts = [];
        }
      }
      
      console.log('📚 Final posts array:', this.posts);
      console.log('📚 Posts length:', this.posts.length);
      console.log('📚 Posts type:', typeof this.posts);
      console.log('📚 Is posts array:', Array.isArray(this.posts));
      
      // Forcer la mise à jour après le chargement
      this.cdr.detectChanges();
      
    } catch (error: any) {
      console.error('❌ API Error:', error);
      this.error = error.message || 'Erreur lors de l\'appel à l\'API';
    } finally {
      this.loading = false;
      console.log('🏁 Loading finished, posts count:', this.posts.length);
      
      // Forcer la mise à jour finale
      this.cdr.detectChanges();
    }
  }

  isArray(value: any): boolean {
    return Array.isArray(value);
  }

  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }
}
