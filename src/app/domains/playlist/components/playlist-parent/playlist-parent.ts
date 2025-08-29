import { CommonModule } from '@angular/common';
import { Component, model, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { PlaylistComponent } from '../playlist/playlist';
import { PlaylistStore } from '../../store/store';

@Component({
  selector: 'app-playlist-parent',
  imports: [CommonModule, MatButtonModule, PlaylistComponent],
  templateUrl: './playlist-parent.html',
  styleUrls: ['./playlist-parent.scss'],
  standalone: true,
})
export class PlayParent {
  private store = inject(PlaylistStore);
  viewMode = model<'grid' | 'cards'>('grid');
  playlistName = computed(() => this.store.playlists()?.name);
  toggleView() {
    this.viewMode.set(this.viewMode() === 'grid' ? 'cards' : 'grid');
  }
}
