import { createReducer, on } from '@ngrx/store';
import { Post } from '../../models/post.model';
import * as PostActions from '../actions/post.actions';

export interface PostState {
  posts: Post[];
  currentPost: Post | null;
  loading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalPosts: number;
    hasNext: boolean;
    hasPrev: boolean;
  } | null;
}

export const initialState: PostState = {
  posts: [],
  currentPost: null,
  loading: false,
  error: null,
  pagination: null
};

export const postReducer = createReducer(
  initialState,
  
  // Load Posts
  on(PostActions.loadPosts, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(PostActions.loadPostsSuccess, (state, { posts, pagination }) => ({
    ...state,
    posts,
    pagination,
    loading: false,
    error: null
  })),
  
  on(PostActions.loadPostsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  
  // Load Post By Slug
  on(PostActions.loadPostBySlug, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(PostActions.loadPostBySlugSuccess, (state, { post }) => ({
    ...state,
    currentPost: post,
    loading: false,
    error: null
  })),
  
  on(PostActions.loadPostBySlugFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  
  // Create Post
  on(PostActions.createPost, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(PostActions.createPostSuccess, (state, { post }) => ({
    ...state,
    posts: [post, ...state.posts],
    loading: false,
    error: null
  })),
  
  on(PostActions.createPostFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  
  // Update Post
  on(PostActions.updatePost, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(PostActions.updatePostSuccess, (state, { post }) => ({
    ...state,
    posts: state.posts.map(p => p._id === post._id ? post : p),
    currentPost: state.currentPost?._id === post._id ? post : state.currentPost,
    loading: false,
    error: null
  })),
  
  on(PostActions.updatePostFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  
  // Delete Post
  on(PostActions.deletePost, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(PostActions.deletePostSuccess, (state, { id }) => ({
    ...state,
    posts: state.posts.filter(p => p._id !== id),
    currentPost: state.currentPost?._id === id ? null : state.currentPost,
    loading: false,
    error: null
  })),
  
  on(PostActions.deletePostFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);
