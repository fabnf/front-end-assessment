import { InMemoryDbService, RequestInfo } from 'angular-in-memory-web-api';
import { Injectable } from '@angular/core';
import { featuredPlaylists, users } from '../../../domains/playlist/mocks/mock';

@Injectable({ providedIn: 'root' })
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    return { featuredPlaylists, users };
  }

  // handle POST /login
  post(reqInfo: RequestInfo) {
    // ensure we can read the request body safely
    const reqMethod = (reqInfo.req as any).method?.toUpperCase();
    const url = reqInfo.url;

    if (reqMethod === 'POST' && url.endsWith('/login')) {
      // safely get body
      const body = reqInfo.utils.getJsonBody(reqInfo.req as any); // cast to any
      const allUsers = reqInfo.collection ?? users;

      const user = allUsers.find(
        (u: any) =>
          u.username === body.username && u.password === body.password,
      );
      console.log('status:', user);
      return reqInfo.utils.createResponse$(() => ({
        status: user ? 200 : 401,

        body: user ?? { error: 'Invalid credentials' },
      }));
    }

    return undefined;
  }
}
