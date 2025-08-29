import { Injector, runInInjectionContext } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { PlaylistService } from './service';
import { Playlist, PlaylistItem } from '../models/model'; // adjust path

describe('PlaylistService (zoneless)', () => {
  let service: PlaylistService;
  let http: jasmine.SpyObj<HttpClient>;

  beforeEach(() => {
    http = jasmine.createSpyObj('HttpClient', ['get']);

    const injector = Injector.create({
      providers: [
        { provide: HttpClient, useValue: http },
        { provide: PlaylistService, useClass: PlaylistService, deps: [] },
      ],
    });

    service = runInInjectionContext(injector, () =>
      injector.get(PlaylistService),
    );
  });

  it('should call HttpClient.get with the correct URL', (done) => {
    const mockItem: PlaylistItem = {
      id: '1',
      name: 'Test Playlist',
      kind: 'playlist',
      url: 'http://example.com',
      curator_name: 'Tester',
      artwork: 'http://example.com/art.jpg',
    };

    const mockData: Playlist = {
      name: 'Test',
      content: [mockItem],
    };

    http.get.and.returnValue(of(mockData));

    service.getPlaylists().subscribe((result) => {
      expect(result).toEqual(mockData);
      expect(http.get).toHaveBeenCalledWith('/api/featuredPlaylists');
      done();
    });
  });

  it('should propagate errors from HttpClient.get', (done) => {
    const error = new Error('Network error');
    http.get.and.returnValue(throwError(() => error));

    service.getPlaylists().subscribe({
      next: () => fail('expected an error'),
      error: (err) => {
        expect(err).toBe(error);
        expect(http.get).toHaveBeenCalledWith('/api/featuredPlaylists');
        done();
      },
    });
  });
});
