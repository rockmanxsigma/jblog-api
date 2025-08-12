import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post, PostListResponse, PostResponse } from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:5000'; // URL de votre API backend

  constructor(private http: HttpClient) {
    console.log('🌐 ApiService initialized with baseUrl:', this.baseUrl);
  }

  // Récupérer la liste des posts
  getPosts(page: number = 1, limit: number = 10, tag?: string, search?: string): Observable<PostListResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    if (tag) {
      params = params.set('tag', tag);
    }

    if (search) {
      params = params.set('search', search);
    }

    console.log('📡 API: Fetching posts with params:', { page, limit, tag, search });
    return this.http.get<PostListResponse>(`${this.baseUrl}/posts`, { params });
  }

  // Récupérer un post par slug
  getPostBySlug(slug: string): Observable<PostResponse> {
    console.log('📡 API: Fetching post by slug:', slug);
    return this.http.get<PostResponse>(`${this.baseUrl}/posts/${slug}`);
  }

  // Récupérer un post par ID
  getPostById(id: string): Observable<PostResponse> {
    console.log('📡 API: Fetching post by ID:', id);
    return this.http.get<PostResponse>(`${this.baseUrl}/posts/id/${id}`);
  }

  // Créer un nouveau post
  createPost(post: Omit<Post, '_id' | 'createdAt' | 'updatedAt'>): Observable<PostResponse> {
    console.log('📡 API: Creating new post:', post.title);
    return this.http.post<PostResponse>(`${this.baseUrl}/posts`, post);
  }

  // Mettre à jour un post
  updatePost(id: string, post: Partial<Post>): Observable<PostResponse> {
    console.log('📡 API: Updating post:', id);
    return this.http.put<PostResponse>(`${this.baseUrl}/posts/${id}`, post);
  }

  // Supprimer un post
  deletePost(id: string): Observable<{ success: boolean; message: string }> {
    console.log('📡 API: Deleting post:', id);
    return this.http.delete<{ success: boolean; message: string }>(`${this.baseUrl}/posts/${id}`);
  }

  // Récupérer les tags populaires
  getPopularTags(): Observable<{ success: boolean; data: string[] }> {
    console.log('📡 API: Fetching popular tags');
    return this.http.get<{ success: boolean; data: string[] }>(`${this.baseUrl}/posts/tags/popular`);
  }

  // Rechercher des posts
  searchPosts(query: string, page: number = 1, limit: number = 10): Observable<PostListResponse> {
    console.log('📡 API: Searching posts with query:', query);
    return this.getPosts(page, limit, undefined, query);
  }
}
