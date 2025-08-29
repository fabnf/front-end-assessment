import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlaylistComponent } from './playlist';
import { provideHttpClient } from '@angular/common/http';
import { PlaylistStore } from '../../store/store';
import { provideZonelessChangeDetection } from '@angular/core';
import { PlaylistItem } from '../../models/model';

describe('PlaylistComponent (zoneless)', () => {
  let fixture: ComponentFixture<PlaylistComponent>;
  let component: PlaylistComponent;
  let store: jasmine.SpyObj<InstanceType<typeof PlaylistStore>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlaylistComponent],
      providers: [
        provideHttpClient(),
        provideZonelessChangeDetection(),
        PlaylistStore,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PlaylistComponent);

    component = fixture.componentInstance;
    store = TestBed.inject(PlaylistStore) as jasmine.SpyObj<
      InstanceType<typeof PlaylistStore>
    >;
    fixture.componentRef.setInput('viewMode', 'grid');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('artwork cell renderer should return img HTML', () => {
    const artworkCol = component.columnDefs.find((c) => c.field === 'artwork');
    const html = artworkCol?.cellRenderer!({ value: 'myimage.png' } as any);
    expect(html).toContain('<img src="myimage.png"');
  });

  it('url cell renderer should return link HTML', () => {
    const urlCol = component.columnDefs.find((c) => c.field === 'url');
    const html = urlCol?.cellRenderer!({ value: 'https://example.com' } as any);
    expect(html).toContain('<a href="https://example.com"');
  });

  it('should have default viewMode "grid"', () => {
    expect(component.viewMode()).toBe('grid');
  });

  it('should toggle viewMode to "cards"', () => {
    fixture.componentRef.setInput('viewMode', 'cards');
    fixture.detectChanges();
    expect(component.viewMode()).toBe('cards');
  });

  it('should have empty rowData initially', () => {
    expect(component.rowData).toEqual([]);
  });

  it('should update rowData when store playlists signal changes', async () => {
    const testItems: PlaylistItem[] = [
      {
        id: '1',
        name: 'A',
        curator_name: 'X',
        kind: 'playlist',
        url: 'url',
        artwork: '',
      },
    ];

    // Update the store signal
    store.setPlaylists({ content: testItems });

    // Wait until all microtasks are done (signals trigger effects)
    await fixture.whenStable();

    // Trigger change detection after the signal update
    fixture.detectChanges();

    expect(component.rowData).toEqual(testItems);
  });

  it('should have correct column definitions', () => {
    const fields = component.columnDefs.map((c) => c.field);
    expect(fields).toContain('artwork');
    expect(fields).toContain('name');
    expect(fields).toContain('curator_name');
    expect(fields).toContain('kind');
    expect(fields).toContain('url');
  });
});
