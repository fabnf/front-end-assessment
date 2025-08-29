import { Injectable, inject } from '@angular/core';
import { Resolve } from '@angular/router';
import { PlaylistStore } from '../store/store';
import { PlaylistService } from '../services/service';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PlaylistResolver implements Resolve<void> {
  private store = inject(PlaylistStore);
  private service = inject(PlaylistService);

  async resolve() {
    this.store.setLoading(true);

    try {
      // preventing access to the route till we have some data
      const playlists = await firstValueFrom(this.service.getPlaylists());

      this.store.setPlaylists(playlists);
    } catch (err) {
      console.error('Error fetching playlists', err);
      this.store.setPlaylists({
        content: [],
        name: 'Error',
      });
    }
  }
}
