import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommentService } from '../services/comment.service';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';
import { Comment } from '../models/comment.model';
import { CommentFormComponent } from "./comment-form.component";

@Component({
  selector: 'app-comment-list',
  standalone: true,
  imports: [CommonModule, FormsModule, CommentFormComponent],
  template: `
    <div class="space-y-6">
      <!-- En-tête des commentaires -->
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div class="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg flex items-center justify-center">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-900">
            Commentaires ({{ comments.length }})
          </h3>
        </div>
        
        <!-- Bouton de tri -->
        <div class="flex items-center space-x-2">
          <label class="text-sm text-gray-600">Trier par :</label>
          <select 
            [(ngModel)]="sortBy"
            (change)="onSortChange()"
            class="text-sm border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="newest">Plus récents</option>
            <option value="oldest">Plus anciens</option>
            <option value="likes">Plus populaires</option>
          </select>
        </div>
      </div>

      <!-- Message si aucun commentaire -->
      <div *ngIf="comments.length === 0 && !isLoading" class="text-center py-12">
        <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
          </svg>
        </div>
        <h4 class="text-lg font-medium text-gray-900 mb-2">Aucun commentaire pour le moment</h4>
        <p class="text-gray-600">
            Soyez le premier à partager votre avis sur cet article !<br />
        </p>
      </div>

      <!-- Chargement -->
      <div *ngIf="isLoading" class="text-center py-12">
        <div class="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p class="text-gray-600">Chargement des commentaires...</p>
      </div>

      <!-- Liste des commentaires -->
      <div *ngIf="!isLoading && comments.length > 0" class="space-y-4">
        <div 
          *ngFor="let comment of sortedComments; trackBy: trackByCommentId"
          class="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
        >
          <!-- En-tête du commentaire -->
          <div class="flex items-start justify-between mb-3">
            <div class="flex items-center space-x-3">
              <!-- Avatar de l'utilisateur -->
              <div class="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center">
                <span class="text-sm font-medium">{{ getInitials(comment.author.username) }}</span>
              </div>
              
              <!-- Informations de l'utilisateur -->
              <div>
                <div class="flex items-center space-x-2">
                  <span class="font-medium text-gray-900">{{ comment.author.username }}</span>
                  <span class="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full capitalize">
                    {{ comment.author.role }}
                  </span>
                  <span *ngIf="comment.isEdited" class="text-xs text-gray-500 italic">
                    (modifié)
                  </span>
                </div>
                <span class="text-xs text-gray-500">{{ formatDate(comment.createdAt) }}</span>
              </div>
            </div>

            <!-- Menu d'actions -->
            <div *ngIf="canUserModifyComment(comment)" class="relative">
              <button 
                (click)="toggleCommentMenu(comment._id)"
                class="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path>
                </svg>
              </button>

              <!-- Menu déroulant -->
              <div 
                *ngIf="openCommentMenu === comment._id"
                class="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10"
              >
                <button 
                  *ngIf="canUserEditComment(comment)"
                  (click)="editComment(comment)"
                  class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                  Modifier
                </button>
                
                <button 
                  *ngIf="canUserDeleteComment(comment)"
                  (click)="deleteComment(comment._id)"
                  class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                  Supprimer
                </button>
              </div>
            </div>
          </div>

          <!-- Contenu du commentaire -->
          <div class="text-gray-800 mb-4">
            <p class="whitespace-pre-wrap">{{ comment.content }}</p>
          </div>

          <!-- Actions du commentaire -->
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <!-- Bouton like -->
              <button 
                (click)="toggleLike(comment)"
                [class]="'flex items-center space-x-2 text-sm transition-colors ' + (hasUserLiked(comment) ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600')"
                [disabled]="!isAuthenticated"
              >
                <svg 
                  [class]="'w-4 h-4 ' + (hasUserLiked(comment) ? 'fill-current' : '')"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path>
                </svg>
                <span>{{ comment.likes.length }}</span>
              </button>

              <!-- Bouton répondre -->
              <button 
                (click)="replyToComment(comment)"
                class="flex items-center space-x-2 text-sm text-gray-500 hover:text-blue-600 transition-colors"
                [disabled]="!isAuthenticated"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"></path>
                </svg>
                <span>Répondre</span>
              </button>
            </div>

            <!-- Message pour utilisateurs non connectés -->
            <div *ngIf="!isAuthenticated" class="text-xs text-gray-500">
              <button 
                (click)="onLoginRequired()"
                class="text-blue-600 hover:text-blue-700 underline"
              >
                Se connecter
              </button>
              pour interagir
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CommentListComponent implements OnInit, OnDestroy {
  @Input() postId!: string;
  
  comments: Comment[] = [];
  isLoading = false;
  isAuthenticated = false;
  currentUser: any = null;
  sortBy = 'newest';
  openCommentMenu: string | null = null;

  constructor(
    private commentService: CommentService,
    private authService: AuthService,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    this.loadComments();
    
    // S'abonner aux changements d'état d'authentification
    this.authService.isAuthenticated$.subscribe(isAuth => {
      this.isAuthenticated = isAuth;
    });

    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    // S'abonner aux changements de commentaires
    this.commentService.comments$.subscribe(comments => {
      console.log('CommentListComponent - Nouveaux commentaires reçus:', comments);
      this.comments = comments;
    });
  }

  ngOnDestroy() {
    // Fermer tous les menus ouverts
    this.openCommentMenu = null;
  }

  loadComments() {
    this.isLoading = true;
    this.commentService.getCommentsByPost(this.postId).subscribe({
      next: (response) => {
        console.log('Réponse API commentaires:', response);
        if (response.success && (response.data || response.comments)) {
          const comments = response.data || response.comments || [];
          this.commentService.updateCommentsLocally(comments);
        } else {
          console.warn('Réponse API invalide:', response);
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement des commentaires:', error);
        this.toastService.error('Erreur', 'Impossible de charger les commentaires');
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  get sortedComments(): Comment[] {
    const sorted = [...this.comments];
    
    switch (this.sortBy) {
      case 'newest':
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      case 'likes':
        return sorted.sort((a, b) => b.likes.length - a.likes.length);
      default:
        return sorted;
    }
  }

  onSortChange() {
    // Le tri se fait automatiquement via le getter sortedComments
  }

  toggleCommentMenu(commentId: string) {
    this.openCommentMenu = this.openCommentMenu === commentId ? null : commentId;
  }

  canUserModifyComment(comment: Comment): boolean {
    return this.commentService.canUserEditComment(comment) || 
           this.commentService.canUserDeleteComment(comment);
  }

  canUserEditComment(comment: Comment): boolean {
    return this.commentService.canUserEditComment(comment);
  }

  canUserDeleteComment(comment: Comment): boolean {
    return this.commentService.canUserDeleteComment(comment);
  }

  hasUserLiked(comment: Comment): boolean {
    return this.commentService.hasUserLikedComment(comment);
  }

  toggleLike(comment: Comment) {
    if (!this.isAuthenticated) return;

    const action = this.hasUserLiked(comment) ? 'unlike' : 'like';
    this.commentService.toggleLike(comment._id, action).subscribe({
      next: (response) => {
        if (response.success && response.comment) {
          this.commentService.updateCommentLocally(response.comment);
        }
      },
      error: (error) => {
        console.error('Erreur lors du like:', error);
        this.toastService.error('Erreur', 'Impossible de modifier le like');
      }
    });
  }

  editComment(comment: Comment) {
    // TODO: Implémenter l'édition de commentaire
    this.toastService.info('Fonctionnalité', 'L\'édition de commentaire sera bientôt disponible');
  }

  deleteComment(commentId: string) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce commentaire ?')) {
      this.commentService.deleteComment(commentId).subscribe({
        next: (response) => {
          if (response.success) {
            this.commentService.removeCommentLocally(commentId);
            this.toastService.success('Commentaire supprimé', 'Le commentaire a été supprimé avec succès');
          }
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          this.toastService.error('Erreur', 'Impossible de supprimer le commentaire');
        }
      });
    }
  }

  replyToComment(comment: Comment) {
    // TODO: Implémenter la réponse aux commentaires
    this.toastService.info('Fonctionnalité', 'Les réponses aux commentaires seront bientôt disponibles');
  }

  onLoginRequired() {
    // Émettre un événement pour ouvrir la popup de connexion
    // TODO: Implémenter la communication avec le composant parent
  }

  getInitials(username: string): string {
    return username
      .split(' ')
      .map(name => name.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  formatDate(dateString: string): string {
    return this.commentService.formatCommentDate(dateString);
  }

  trackByCommentId(index: number, comment: Comment): string {
    return comment._id;
  }
}
