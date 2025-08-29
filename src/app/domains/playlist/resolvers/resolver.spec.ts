import { Injector, runInInjectionContext } from '@angular/core';
import { PlaylistResolver } from './resolver';
import { PlaylistStore } from '../store/store';
import { PlaylistService } from '../services/service';
import { of } from 'rxjs';

describe('PlaylistResolver (zoneless via Injector)', () => {
  let resolver: PlaylistResolver;
  let store: jasmine.SpyObj<InstanceType<typeof PlaylistStore>>;
  let service: jasmine.SpyObj<InstanceType<typeof PlaylistService>>;

  beforeEach(() => {
    store = {
      setLoading: jasmine.createSpy(),
      setPlaylists: jasmine.createSpy(),
    } as any;
    service = {
      getPlaylists: jasmine.createSpy().and.returnValue(of([])),
    } as any;

    const injector = Injector.create({
      providers: [
        { provide: PlaylistStore, useValue: store },
        { provide: PlaylistService, useValue: service },
        { provide: PlaylistResolver, useClass: PlaylistResolver, deps: [] },
      ],
    });

    // runInInjectionContext ensures `inject()` calls inside field initializers work
    resolver = runInInjectionContext(injector, () =>
      injector.get(PlaylistResolver),
    );
  });

  it('should resolve playlists', async () => {
    await resolver.resolve();

    expect(store.setLoading).toHaveBeenCalledWith(true);
    expect(store.setPlaylists).toHaveBeenCalled();
  });
});
