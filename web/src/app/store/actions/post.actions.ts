import { createAction, props } from '@ngrx/store';
import { Post } from '../../models/post.model';

// Actions pour charger les posts
export const loadPosts = createAction(
  '[Post] Load Posts',
  props<{ page?: number; limit?: number; tag?: string; search?: string }>()
);

export const loadPostsSuccess = createAction(
  '[Post] Load Posts Success',
  props<{ posts: Post[]; pagination: any }>()
);

export const loadPostsFailure = createAction(
  '[Post] Load Posts Failure',
  props<{ error: string }>()
);

// Actions pour charger un post par slug
export const loadPostBySlug = createAction(
  '[Post] Load Post By Slug',
  props<{ slug: string }>()
);

export const loadPostBySlugSuccess = createAction(
  '[Post] Load Post By Slug Success',
  props<{ post: Post }>()
);

export const loadPostBySlugFailure = createAction(
  '[Post] Load Post By Slug Failure',
  props<{ error: string }>()
);

// Actions pour créer un post
export const createPost = createAction(
  '[Post] Create Post',
  props<{ post: Omit<Post, '_id' | 'createdAt' | 'updatedAt'> }>()
);

export const createPostSuccess = createAction(
  '[Post] Create Post Success',
  props<{ post: Post }>()
);

export const createPostFailure = createAction(
  '[Post] Create Post Failure',
  props<{ error: string }>()
);

// Actions pour mettre à jour un post
export const updatePost = createAction(
  '[Post] Update Post',
  props<{ id: string; post: Partial<Post> }>()
);

export const updatePostSuccess = createAction(
  '[Post] Update Post Success',
  props<{ post: Post }>()
);

export const updatePostFailure = createAction(
  '[Post] Update Post Failure',
  props<{ error: string }>()
);

// Actions pour supprimer un post
export const deletePost = createAction(
  '[Post] Delete Post',
  props<{ id: string }>()
);

export const deletePostSuccess = createAction(
  '[Post] Delete Post Success',
  props<{ id: string }>()
);

export const deletePostFailure = createAction(
  '[Post] Delete Post Failure',
  props<{ error: string }>()
);
