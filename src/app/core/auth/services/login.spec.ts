import { Injector, runInInjectionContext } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { LoginService } from './login';
import { UserStore } from '../store/store';
import { User } from '../models/user';

describe('LoginService (zoneless)', () => {
  let service: LoginService;
  let http: jasmine.SpyObj<HttpClient>;
  let store: { setUser: jasmine.Spy };

  beforeEach(() => {
    http = jasmine.createSpyObj('HttpClient', ['post']);
    store = { setUser: jasmine.createSpy('setUser') };

    const injector = Injector.create({
      providers: [
        { provide: HttpClient, useValue: http },
        { provide: UserStore, useValue: store },
        { provide: LoginService, useClass: LoginService, deps: [] },
      ],
    });

    service = runInInjectionContext(injector, () =>
      injector.get(LoginService),
    );
  });

  it('should return true and update store on successful login', async () => {
    const mockUser: User = { id: '1', firstName: 'Test', lastName: 'User' };
    http.post.and.returnValue(of(mockUser));

    const result = await service.login('username', 'password');

    expect(result).toBeTrue();
    expect(http.post).toHaveBeenCalledWith('/api/login', {
      username: 'username',
      password: 'password',
    });
    expect(store.setUser).toHaveBeenCalledWith(mockUser);
  });

  it('should return false if login response has no id', async () => {
    const mockUser: Partial<User> = {};
    http.post.and.returnValue(of(mockUser));

    const result = await service.login('username', 'password');

    expect(result).toBeFalse();
    expect(store.setUser).not.toHaveBeenCalled();
  });

  it('should return false and not update store on error', async () => {
    const error = new Error('Network error');
    http.post.and.returnValue(throwError(() => error));

    const result = await service.login('username', 'password');

    expect(result).toBeFalse();
    expect(store.setUser).not.toHaveBeenCalled();
  });
});
