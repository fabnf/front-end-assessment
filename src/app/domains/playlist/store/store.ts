import { signalStore, withState, patchState } from '@ngrx/signals';
import { computed } from '@angular/core';
import { Playlist } from '../models/model';

export interface PlaylistState {
  playlists: Playlist | null;
  loading: boolean;
}

const initialState: PlaylistState = {
  playlists: null,
  loading: false,
};

import { withMethods } from '@ngrx/signals';

export const PlaylistStore = signalStore(
  withState(initialState),
  withMethods((store) => ({
    playlists: computed(() => store.playlists()),
    setPlaylists(playlists: Playlist) {
      patchState(store, {
        loading: false,
        playlists,
      });
    },

    setLoading(loading: boolean) {
      patchState(store, { loading });
    },
  })),
);
