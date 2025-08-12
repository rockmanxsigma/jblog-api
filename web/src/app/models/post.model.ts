export interface Post {
  _id?: string;
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  author: string | {
    _id: string;
    username: string;
    profile: {
      firstName: string;
      lastName: string;
    };
  };
  tags: string[];
  status: 'draft' | 'published';
  featuredImage?: string;
  readTime: number;
  likes?: string[];
  likesCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PostListResponse {
  success: boolean;
  data: Post[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalPosts: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface PostResponse {
  success: boolean;
  data: Post;
}
