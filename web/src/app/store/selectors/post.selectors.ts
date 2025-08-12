import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PostState } from '../reducers/post.reducer';

export const selectPostState = createFeatureSelector<PostState>('posts');

export const selectAllPosts = createSelector(
  selectPostState,
  (state) => state.posts
);

export const selectCurrentPost = createSelector(
  selectPostState,
  (state) => state.currentPost
);

export const selectPostsLoading = createSelector(
  selectPostState,
  (state) => state.loading
);

export const selectPostsError = createSelector(
  selectPostState,
  (state) => state.error
);

export const selectPostsPagination = createSelector(
  selectPostState,
  (state) => state.pagination
);

export const selectPostById = (id: string) => createSelector(
  selectAllPosts,
  (posts) => posts.find(post => post._id === id)
);

export const selectPostBySlug = (slug: string) => createSelector(
  selectAllPosts,
  (posts) => posts.find(post => post.slug === slug)
);
