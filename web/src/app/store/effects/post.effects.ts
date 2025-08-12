import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

import { ApiService } from '../../services/api.service';
import * as PostActions from '../actions/post.actions';

@Injectable()
export class PostEffects {
  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
    console.log('🔄 PostEffects initialized');
  }

  // Effect pour charger les posts
  loadPosts$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(PostActions.loadPosts),
      switchMap(({ page, limit, tag, search }) => {
        return this.apiService.getPosts(page, limit, tag, search).pipe(
          map(response => {
            console.log('✅ API Response - Posts loaded successfully:', response.data.length, 'posts');
            return PostActions.loadPostsSuccess({
              posts: response.data,
              pagination: response.pagination
            });
          }),
          catchError(error => {
            console.error('❌ API Error - Failed to load posts:', error);
            return of(PostActions.loadPostsFailure({
              error: error.message || 'Erreur lors du chargement des posts'
            }));
          })
        );
      })
    );
  });

  // Effect pour charger un post par slug
  loadPostBySlug$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(PostActions.loadPostBySlug),
      switchMap(({ slug }) => {
        return this.apiService.getPostBySlug(slug).pipe(
          map(response => {
            console.log('✅ API Response - Post loaded successfully:', response.data.title);
            return PostActions.loadPostBySlugSuccess({
              post: response.data
            });
          }),
          catchError(error => {
            console.error('❌ API Error - Failed to load post by slug:', error);
            return of(PostActions.loadPostBySlugFailure({
              error: error.message || 'Erreur lors du chargement du post'
            }));
          })
        );
      })
    );
  });

  // Effect pour créer un post
  createPost$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(PostActions.createPost),
      switchMap(({ post }) => {
        return this.apiService.createPost(post).pipe(
          map(response => {
            console.log('✅ API Response - Post created successfully:', response.data.title);
            return PostActions.createPostSuccess({
              post: response.data
            });
          }),
          catchError(error => {
            console.error('❌ API Error - Failed to create post:', error);
            return of(PostActions.createPostFailure({
              error: error.message || 'Erreur lors de la création du post'
            }));
          })
        );
      })
    );
  });

  // Effect pour mettre à jour un post
  updatePost$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(PostActions.updatePost),
      switchMap(({ id, post }) => {
        return this.apiService.updatePost(id, post).pipe(
          map(response => {
            console.log('✅ API Response - Post updated successfully:', response.data.title);
            return PostActions.updatePostSuccess({
              post: response.data
            });
          }),
          catchError(error => {
            console.error('❌ API Error - Failed to update post:', error);
            return of(PostActions.updatePostFailure({
              error: error.message || 'Erreur lors de la mise à jour du post'
            }));
          })
        );
      })
    );
  });

  // Effect pour supprimer un post
  deletePost$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(PostActions.deletePost),
      switchMap(({ id }) => {
        return this.apiService.deletePost(id).pipe(
          map(response => {
            console.log('✅ API Response - Post deleted successfully:', id);
            return PostActions.deletePostSuccess({ id });
          }),
          catchError(error => {
            console.error('❌ API Error - Failed to delete post:', error);
            return of(PostActions.deletePostFailure({
              error: error.message || 'Erreur lors de la suppression du post'
            }));
          })
        );
      })
    );
  });
}
