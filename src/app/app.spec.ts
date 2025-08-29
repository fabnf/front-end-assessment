import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { App } from './app';
import { PlaylistStore } from './domains/playlist/store/store'; // adjust path
import { signalStore } from '@ngrx/signals';

describe('App Component (zoneless)', () => {
  let storeSpy: jasmine.SpyObj<InstanceType<typeof PlaylistStore>>;

  beforeEach(async () => {
    storeSpy = jasmine.createSpyObj('PlaylistStore', [
      'setLoading',
      'setPlaylists',
      'loading',
      'playlists',
    ]);
    // if signals are getters, you can stub them:
    (storeSpy.loading as any) = () => false;
    (storeSpy.playlists as any) = () => ({ content: [] });

    await TestBed.configureTestingModule({
      imports: [App], // standalone
      providers: [
        provideZonelessChangeDetection(),
        { provide: PlaylistStore, useValue: storeSpy },
        { provide: signalStore, useValue: {} },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should toggle view mode between grid and cards', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app.viewMode()).toBe('grid');
    app.toggleView();
    expect(app.viewMode()).toBe('cards');
    app.toggleView();
    expect(app.viewMode()).toBe('grid');
  });
});
