import { Injector, runInInjectionContext } from '@angular/core';
import { LoginComponent } from './login';
import { LoginService } from '../../services/login';
import { Router } from '@angular/router';

describe('LoginComponent (zoneless via Injector)', () => {
  let loginService: { login: jasmine.Spy };
  let router: { navigate: jasmine.Spy };
  let component: LoginComponent;

  beforeEach(() => {
    loginService = { login: jasmine.createSpy('login') };
    router = { navigate: jasmine.createSpy('navigate') };

    const injector = Injector.create({
      providers: [
        { provide: LoginService, useValue: loginService },
        { provide: Router, useValue: router },
        { provide: LoginComponent, useClass: LoginComponent, deps: [] },
      ],
    });

    // runInInjectionContext ensures inject() works in the component
    component = runInInjectionContext(injector, () =>
      injector.get(LoginComponent),
    );
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle showPassword', () => {
    expect(component.showPassword()).toBeFalse();
    component.togglePassword();
    expect(component.showPassword()).toBeTrue();
  });

  it('should login successfully and navigate', async () => {
    component.username = 'user1';
    component.password = 'pass1';
    loginService.login.and.resolveTo(true);

    await component.login();

    expect(loginService.login).toHaveBeenCalledWith('user1', 'pass1');
    expect(router.navigate).toHaveBeenCalledWith(['/playlists']);
  });

  it('should fail login with invalid credentials', async () => {
    spyOn(window, 'alert'); // spy on alert to prevent popup
    component.username = 'user1';
    component.password = 'wrongpass';
    loginService.login.and.resolveTo(false);

    await component.login();

    expect(loginService.login).toHaveBeenCalledWith('user1', 'wrongpass');
    expect(router.navigate).not.toHaveBeenCalled();
    expect(window.alert).toHaveBeenCalledWith('something went wrong');
  });

  it('should not call login service if username or password is empty', async () => {
    component.username = '';
    component.password = '';
    await component.login();

    expect(loginService.login).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
