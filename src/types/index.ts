export interface Song {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration: number; // seconds
  coverUrl?: string;
  isLiked?: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  songs: Song[];
  createdAt: string;
}

export interface Artist {
  id: string;
  name: string;
  image?: string;
}
