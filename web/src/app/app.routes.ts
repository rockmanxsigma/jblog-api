import { Routes } from '@angular/router';
import { PostListComponent } from './components/post-list.component';
import { PostDetailComponent } from './components/post-detail.component';
import { PostsByTagComponent } from './components/posts-by-tag.component';
import { PostFormComponent } from './components/post-form.component';
import { MyPostsComponent } from './components/my-posts.component';
import { ModerationDashboardComponent } from './components/moderation-dashboard.component';
import { PendingCommentsComponent } from './components/pending-comments.component';
import { ReportedCommentsComponent } from './components/reported-comments.component';
import { UserManagementComponent } from './components/user-management.component';

export const routes: Routes = [
  { path: '', component: PostListComponent },
  { path: 'posts', component: PostListComponent },
  { path: 'posts/tag/:tag', component: PostsByTagComponent },
  { path: 'post/:slug', component: PostDetailComponent },
  
  // Routes de gestion des articles (publishers)
  { path: 'posts/new', component: PostFormComponent },
  { path: 'posts/:id/edit', component: PostFormComponent },
  { path: 'my-posts', component: MyPostsComponent },
  
  // Routes de modération
  { path: 'moderation', component: ModerationDashboardComponent },
  { path: 'moderation/pending', component: PendingCommentsComponent },
  { path: 'moderation/reported', component: ReportedCommentsComponent },
  
  // Routes d'administration (admin uniquement)
  { path: 'admin/users', component: UserManagementComponent },
  
  { path: '**', redirectTo: '' }
];

