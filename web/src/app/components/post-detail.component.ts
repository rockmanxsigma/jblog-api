import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { MarkdownModule } from 'ngx-markdown';
import hljs from 'highlight.js';

interface Post {
  _id: string;
  title: string;
  content?: string;
  excerpt?: string;
  slug?: string;
  author: {
    _id: string;
    username: string;
    profile?: {
      firstName: string;
      lastName: string;
    };
  };
  tags: string[];
  status: string;
  featuredImage?: string;
  createdAt: string;
  updatedAt: string;
  likes: string[];
  likesCount?: number;
  comments?: any[];
  imageError?: boolean;
}

interface ApiResponse {
  success: boolean;
  data: Post;
}

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, HttpClientModule, MarkdownModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- État de chargement -->
      <div *ngIf="loading" class="text-center py-12">
        <div class="inline-flex items-center px-4 py-2 font-semibold leading-6 text-blue-600">
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Chargement de l'article...
        </div>
      </div>

      <!-- Message d'erreur -->
      <div *ngIf="error" class="text-center py-12">
        <div class="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
          <div class="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mx-auto mb-4">
            <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h3 class="text-lg font-medium text-red-800 mb-2">Erreur de chargement</h3>
          <p class="text-red-700 mb-4">{{ error }}</p>
          <button 
            (click)="loadPost()"
            class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Réessayer
          </button>
        </div>
      </div>

      <!-- Contenu du post -->
      <article *ngIf="!loading && !error && post" class="bg-white rounded-xl shadow-lg overflow-hidden">
        <!-- Image de couverture -->
        <div class="relative h-96 bg-gradient-to-br from-blue-100 to-purple-100">
          <!-- Image avec gestion d'erreur -->
          <img 
            *ngIf="post.featuredImage && !imageError" 
            [src]="post.featuredImage" 
            [alt]="post.title"
            class="w-full h-full object-cover"
            (error)="onImageError()"
            (load)="onImageLoad()"
          />
          
          <!-- Placeholder quand pas d'image ou erreur de chargement -->
          <div 
            *ngIf="!post.featuredImage || imageError" 
            class="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600"
          >
            <!-- Logo éclair de jBlog -->
            <svg class="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
            </svg>
          </div>
          
          <!-- Overlay avec titre - seulement en bas -->
          <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/60 to-transparent">
            <div class="p-8 text-white">
              <h1 class="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                {{ post.title }}
              </h1>
            </div>
          </div>
        </div>

        <!-- Contenu principal -->
        <div class="p-8">
          <!-- Bouton de retour -->
          <div class="mb-6">
            <button 
              (click)="goBack()" 
              class="inline-flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
              </svg>
              <span>Retour aux articles</span>
            </button>
          </div>

          <!-- Métadonnées -->
          <div class="flex flex-wrap items-center justify-between mb-8 pb-6 border-b border-gray-200">
            <div class="flex items-center space-x-6">
              <!-- Auteur -->
              <div class="flex items-center space-x-3">
                <div class="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <span class="text-white font-bold text-lg">
                    {{ getAuthorInitials(post.author) }}
                  </span>
                </div>
                <div>
                  <p class="font-medium text-gray-900">
                    {{ getAuthorFullName(post.author) }}
                  </p>
                  <p class="text-sm text-gray-500">@{{ post.author.username }}</p>
                </div>
              </div>

              <!-- Date -->
              <div class="flex items-center space-x-2 text-gray-500">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                <span>{{ formatDate(post.createdAt) }}</span>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex items-center space-x-4">
              <button class="flex items-center space-x-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
                <span>{{ post.likesCount || post.likes?.length || 0 }}</span>
              </button>
              <button class="flex items-center space-x-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
                <span>{{ post.comments?.length || 0 }}</span>
              </button>
              <button class="flex items-center space-x-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
                </svg>
                <span>Partager</span>
              </button>
            </div>
          </div>

          <!-- Tags -->
          <div class="mb-8">
            <div class="flex flex-wrap gap-2">
              <span 
                *ngFor="let tag of post.tags" 
                class="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full hover:bg-blue-200 transition-colors cursor-pointer"
              >
                #{{ tag }}
              </span>
            </div>
          </div>

          <!-- Extrait -->
          <div *ngIf="post.excerpt" class="mb-8">
            <p class="text-xl text-gray-600 leading-relaxed italic">
              "{{ post.excerpt }}"
            </p>
          </div>

          <!-- Contenu principal avec ngx-markdown -->
          <div class="max-w-none">
            <div *ngIf="post.content" class="markdown-content">
                             <markdown 
                 [data]="post.content"
                 class="markdown-content"
               ></markdown>
            </div>
            <div *ngIf="!post.content" class="text-gray-600 text-center py-12">
              <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              <p class="text-lg">Contenu en cours de rédaction...</p>
            </div>
          </div>

          <!-- Section commentaires -->
          <div class="mt-12 pt-8 border-t border-gray-200">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">
              Commentaires ({{ post.comments?.length || 0 }})
            </h3>
            
            <div *ngIf="post.comments && post.comments.length > 0" class="space-y-6">
              <!-- Liste des commentaires -->
              <div class="space-y-4">
                <!-- TODO: Implémenter l'affichage des commentaires -->
                <p class="text-gray-500 text-center py-8">Affichage des commentaires à venir...</p>
              </div>
            </div>
            
            <div *ngIf="!post.comments || post.comments.length === 0" class="text-center py-8">
              <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
              </div>
              <p class="text-gray-600">Aucun commentaire pour le moment.</p>
              <p class="text-sm text-gray-500 mt-2">Soyez le premier à commenter cet article !</p>
            </div>

            <!-- Formulaire de commentaire -->
            <div class="mt-8 p-6 bg-gray-50 rounded-lg">
              <h4 class="text-lg font-medium text-gray-900 mb-4">Ajouter un commentaire</h4>
              <div class="space-y-4">
                <textarea 
                  placeholder="Votre commentaire..."
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows="4"
                ></textarea>
                <div class="flex justify-end">
                  <button class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
                    Publier
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  `,
  styles: []
})
export class PostDetailComponent implements OnInit, AfterViewInit {
  post: Post | null = null;
  loading = false;
  error: string | null = null;
  imageError = false;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.loadPost();
  }

  ngAfterViewInit() {
    // Appliquer la coloration syntaxique après le rendu du markdown
    this.applySyntaxHighlighting();
  }

  loadPost() {
    this.loading = true;
    this.error = null;

    // Récupérer le slug du post depuis l'URL
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      if (slug) {
        this.fetchPostBySlug(slug);
      } else {
        this.error = 'Slug du post manquant';
        this.loading = false;
      }
    });
  }

  private fetchPostBySlug(slug: string) {
    // D'abord, essayer de récupérer par slug
    this.http.get<ApiResponse>(`http://localhost:5000/posts/slug/${slug}`)
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.post = response.data;
            console.log('Post chargé par slug:', this.post);
            // Appliquer la coloration syntaxique après le rendu
            setTimeout(() => this.applySyntaxHighlighting(), 200);
          } else {
            // Si pas trouvé par slug, essayer par ID (fallback)
            this.fetchPostById(slug);
          }
          this.loading = false;
        },
        error: (err) => {
          console.log('Post non trouvé par slug, tentative par ID...');
          // Si l'API ne supporte pas la recherche par slug, essayer par ID
          this.fetchPostById(slug);
        }
      });
  }

  private fetchPostById(id: string) {
    this.http.get<ApiResponse>(`http://localhost:5000/posts/${id}`)
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.post = response.data;
            console.log('Post chargé par ID:', this.post);
            // Appliquer la coloration syntaxique après le rendu
            setTimeout(() => this.applySyntaxHighlighting(), 200);
          } else {
            this.error = 'Post non trouvé';
          }
          this.loading = false;
        },
        error: (err) => {
          console.error('Erreur lors du chargement du post:', err);
          this.error = 'Impossible de charger l\'article. Veuillez réessayer.';
          this.loading = false;
        }
      });
  }

  getAuthorInitials(author: any): string {
    if (author?.profile?.firstName && author?.profile?.lastName) {
      return (author.profile.firstName.charAt(0) + author.profile.lastName.charAt(0)).toUpperCase();
    }
    return author?.username?.charAt(0).toUpperCase() || '?';
  }

  getAuthorFullName(author: any): string {
    if (author?.profile?.firstName && author?.profile?.lastName) {
      return `${author.profile.firstName} ${author.profile.lastName}`;
    }
    return author?.username || 'Auteur inconnu';
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'Date inconnue';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      console.error('Erreur de formatage de date:', error);
      return 'Date invalide';
    }
  }

  // Gestion des erreurs d'image
  onImageError() {
    console.warn('Erreur de chargement de l\'image:', this.post?.featuredImage);
    this.imageError = true;
  }

  // Gestion du chargement réussi de l'image
  onImageLoad() {
    this.imageError = false;
  }

  // Navigation de retour
  goBack() {
    window.history.back();
  }

  // Appliquer la coloration syntaxique aux blocs de code
  private applySyntaxHighlighting() {
    setTimeout(() => {
      const codeBlocks = document.querySelectorAll('.markdown-content pre code');
      codeBlocks.forEach((block) => {
        if (block instanceof HTMLElement) {
          const language = this.detectLanguage(block);
          if (language && hljs.getLanguage(language)) {
            try {
              const highlighted = hljs.highlight(block.textContent || '', { language });
              block.innerHTML = highlighted.value;
              block.classList.add('hljs', `language-${language}`);
            } catch (err) {
              console.warn('Erreur lors de la coloration syntaxique:', err);
            }
          } else {
            try {
              const highlighted = hljs.highlightAuto(block.textContent || '');
              block.innerHTML = highlighted.value;
              block.classList.add('hljs', `language-${highlighted.language}`);
            } catch (err) {
              console.warn('Erreur lors de la coloration syntaxique:', err);
            }
          }
        }
      });
    }, 100); // Délai pour laisser le markdown se rendre
  }

  // Détecter le langage à partir des classes ou du contexte
  private detectLanguage(codeBlock: HTMLElement): string | null {
    // Vérifier si le parent pre a une classe de langage
    const preElement = codeBlock.closest('pre');
    if (preElement) {
      const classList = preElement.className;
      const languageMatch = classList.match(/language-(\w+)/);
      if (languageMatch) {
        return languageMatch[1];
      }
    }
    return null;
  }
}
