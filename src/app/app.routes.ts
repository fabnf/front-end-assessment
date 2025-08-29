import { Routes } from '@angular/router';

import { PlaylistResolver } from './domains/playlist/resolvers/resolver';
import { isLoggedInGuard } from './core/auth/guards/auth';
import { LoginComponent } from './core/auth/components/login/login';
import { PlayParent } from './domains/playlist/components/playlist-parent/playlist-parent';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'playlist', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'playlists',
    canActivate: [isLoggedInGuard],
    component: PlayParent,
    resolve: { playlists: PlaylistResolver },
  },
];
