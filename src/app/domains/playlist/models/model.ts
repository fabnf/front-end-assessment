export interface PlaylistItem {
  id: string;
  kind: string;
  name: string;
  url: string;
  curator_name: string;
  artwork: string;
}
export interface Playlist {
  name: string;
  content: PlaylistItem[];
}
