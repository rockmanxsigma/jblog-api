import { Routes } from '@angular/router';
import { PostListComponent } from './components/post-list.component';
import { PostDetailComponent } from './components/post-detail.component';
import { PostsByTagComponent } from './components/posts-by-tag.component';

export const routes: Routes = [
  { path: '', component: PostListComponent },
  { path: 'posts', component: PostListComponent },
  { path: 'posts/tag/:tag', component: PostsByTagComponent },
  { path: 'post/:slug', component: PostDetailComponent },
  { path: '**', redirectTo: '' }
];

