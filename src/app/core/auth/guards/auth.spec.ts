import { Injector, runInInjectionContext } from '@angular/core';
import { Router } from '@angular/router';
import { isLoggedInGuard } from './auth';
import { UserStore } from '../store/store';

describe('isLoggedInGuard (zoneless via Injector)', () => {
  let store: { loggedInUser: () => boolean };
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    store = {
      loggedInUser: () => false,
    };

    router = jasmine.createSpyObj('Router', ['navigate']);

    const injector = Injector.create({
      providers: [
        { provide: UserStore, useValue: store },
        { provide: Router, useValue: router },
      ],
    });

    // runInInjectionContext ensures `inject()` inside the guard works
    const guardFn = () =>
      runInInjectionContext(injector, () =>
        isLoggedInGuard(null as any, null as any),
      );

    // Expose to tests
    (globalThis as any).guardFn = guardFn;
  });

  it('should redirect to login when user is not logged in', () => {
    const result = (globalThis as any).guardFn();
    expect(result).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['login']);
  });

  it('should allow navigation when user is logged in', () => {
    store.loggedInUser = () => true;

    const result = (globalThis as any).guardFn();
    expect(result).toBeTrue();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
