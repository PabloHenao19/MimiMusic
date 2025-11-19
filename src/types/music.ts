export interface Track {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  album: string;
  albumId: string;
  duration: number;
  coverUrl: string;
  audioUrl: string;
  genre: string;
  releaseDate: string;
  plays: number;
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  bio: string;
  followers: number;
  verified: boolean;
  genres: string[];
}

export interface Album {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  coverUrl: string;
  releaseDate: string;
  tracks: string[];
  genre: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  owner: string;
  ownerId: string;
  tracks: string[];
  isPublic: boolean;
  followers: number;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  imageUrl: string;
  subscription: "free" | "premium";
  playlists: string[];
  likedTracks: string[];
  followedArtists: string[];
}
