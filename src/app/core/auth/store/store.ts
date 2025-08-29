import { signalStore, withState, patchState } from '@ngrx/signals';
import { computed } from '@angular/core';
import { User } from '../models/user';

export interface UserState {
  loggedInUser: boolean;
  id?: string | null;
  firstName?: string | null;
  lastName?: string | null;
}

const initialState: UserState = {
  loggedInUser: false,
};

import { withMethods } from '@ngrx/signals';

export const UserStore = signalStore(
  withState(initialState),
  withMethods((store) => ({
    isLoggedIn: computed(() => store.loggedInUser),
    setUser(user: User) {
      patchState(store, {
        loggedInUser: true,
        id: user.id ?? null,
        firstName: user.firstName ?? null,
        lastName: user.lastName ?? null,
      });
    },
  })),
);
