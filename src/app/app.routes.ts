import { Routes } from '@angular/router';
import { HomePageComponent } from './features/home/home.page';

export const APP_ROUTES: Routes = [
  { path: '', component: HomePageComponent },
  {
    path: 'posts',
    loadComponent: () =>
      import('./features/posts/posts.page').then((m) => m.PostsPageComponent),
  },
  {
    path: 'posts/:slug',
    loadComponent: () =>
      import('./features/posts/post-detail/post-detail.page').then(
        (m) => m.PostDetailPageComponent,
      ),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found.page').then(
        (m) => m.NotFoundPageComponent,
      ),
  },
];
