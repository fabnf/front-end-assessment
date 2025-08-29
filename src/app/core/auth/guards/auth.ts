import {  inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserStore } from '../store/store'; // adjust path


// Standalone function guard (Angular 20)
export const isLoggedInGuard: CanActivateFn = (route, state) => {
  console.log('Guard - isLoggedInGuard called');
  const store = inject(UserStore);
  const router = inject(Router);

  if (!store.loggedInUser()) {
    // redirect to login
    router.navigate(['login']);
    return false;
  }

  return true;
};
