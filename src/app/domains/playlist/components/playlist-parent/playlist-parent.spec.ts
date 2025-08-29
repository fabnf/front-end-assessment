import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { PlayParent } from './playlist-parent';
import { PlaylistStore } from '../../store/store';
import { provideHttpClient } from '@angular/common/http';
import { provideZonelessChangeDetection } from '@angular/core';
import { PlaylistItem } from '../../models/model';

describe('PlaylistParentComponent (zoneless)', () => {
  let fixture: ComponentFixture<PlayParent>;
  let component: PlayParent;
  let store: jasmine.SpyObj<InstanceType<typeof PlaylistStore>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayParent],
      providers: [
        provideHttpClient(),
        provideZonelessChangeDetection(),
        PlaylistStore,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PlayParent);
    component = fixture.componentInstance;
    store = TestBed.inject(PlaylistStore) as jasmine.SpyObj<
      InstanceType<typeof PlaylistStore>
    >;

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have default viewMode "grid"', () => {
    expect(component.viewMode()).toBe('grid');
  });

  it('should toggle viewMode to "cards"', () => {
    component.toggleView();
    expect(component.viewMode()).toBe('cards');
  });

  it('should toggle back to "grid"', () => {
    component.toggleView();
    expect(component.viewMode()).toBe('cards');
    component.toggleView();
    expect(component.viewMode()).toBe('grid');
  });

  it('should compute playlistName from store', async () => {
    const testPlaylist: PlaylistItem = {
      id: '1',
      name: 'My Playlist',
      curator_name: 'X',
      kind: 'playlist',
      url: 'url',
      artwork: '',
    };

    // Update the store in a separate tick
    store.setPlaylists({ content: [testPlaylist], name: 'My Playlist' });

    await fixture.whenStable();
    // let Angular's change detection pick up the new value

    fixture.detectChanges();

    expect(component.playlistName()).toBe('My Playlist');
  });

  it('should handle empty store gracefully', () => {
    store.setPlaylists({ content: [] });
    fixture.detectChanges();
    expect(component.playlistName()).toBeUndefined();
  });
});
