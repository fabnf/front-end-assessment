import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Playlist } from '../models/model';

@Injectable({ providedIn: 'root' })
export class PlaylistService {
  private apiUrl = '/api/featuredPlaylists'; // for simplicity jsut added it here, usually added to environments file

  private http = inject(HttpClient);

  getPlaylists(): Observable<Playlist> {
    return this.http.get<Playlist>(this.apiUrl);
  }
}
