import { useParams } from "react-router-dom";
import { mockPlaylists, mockTracks } from "@/data/mockData";
import { Play, Clock, MoreHorizontal } from "lucide-react";
import { usePlayer } from "@/contexts/PlayerContext";

const PlaylistDetail = () => {
  const { id } = useParams();
  const { playTrack } = usePlayer();
  const playlist = mockPlaylists.find((p) => p.id === id);

  if (!playlist) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Playlist not found</p>
      </div>
    );
  }

  const playlistTracks = mockTracks.filter((track) =>
    playlist.tracks.includes(track.id)
  );

  const totalDuration = playlistTracks.reduce((acc, track) => acc + track.duration, 0);
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours} hr ${minutes} min`;
    }
    return `${minutes} min`;
  };

  const handlePlayAll = () => {
    if (playlistTracks.length > 0) {
      playTrack(playlistTracks[0], playlistTracks);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Header */}
      <div className="bg-gradient-accent p-8">
        <div className="max-w-7xl mx-auto flex gap-6 items-end">
          <img
            src={playlist.coverUrl}
            alt={playlist.title}
            className="w-56 h-56 rounded shadow-glow"
          />
          <div className="flex-1 space-y-4">
            <p className="text-sm font-semibold uppercase">Playlist</p>
            <h1 className="text-6xl font-bold">{playlist.title}</h1>
            <p className="text-lg">{playlist.description}</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold">{playlist.owner}</span>
              <span>•</span>
              <span>{playlist.followers.toLocaleString()} followers</span>
              <span>•</span>
              <span>{playlistTracks.length} songs</span>
              <span>•</span>
              <span className="text-muted-foreground">
                {formatDuration(totalDuration)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gradient-to-b from-card/50 to-transparent p-6">
        <div className="max-w-7xl mx-auto flex items-center gap-6">
          <button
            onClick={handlePlayAll}
            className="w-14 h-14 rounded-full bg-primary hover:scale-105 transition-transform flex items-center justify-center shadow-glow"
            aria-label="Play playlist"
          >
            <Play className="w-6 h-6 text-primary-foreground ml-1" />
          </button>
        </div>
      </div>

      {/* Track List */}
      <div className="px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-[16px_1fr_2fr_1fr_auto] gap-4 px-4 py-2 text-sm text-muted-foreground border-b border-border mb-2">
          <div className="text-center">#</div>
          <div>Title</div>
          <div>Album</div>
          <div>Date Added</div>
          <div className="flex justify-end">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        <div className="space-y-1">
          {playlistTracks.map((track, index) => (
            <div
              key={track.id}
              className="grid grid-cols-[16px_1fr_2fr_1fr_auto] gap-4 px-4 py-2 rounded hover:bg-secondary group cursor-pointer items-center"
              onClick={() => playTrack(track, playlistTracks)}
            >
              <div className="text-muted-foreground text-sm text-center">
                {index + 1}
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={track.coverUrl}
                  alt={track.title}
                  className="w-10 h-10 rounded"
                />
                <div>
                  <p className="font-medium truncate">{track.title}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {track.artist}
                  </p>
                </div>
              </div>
              <div className="text-sm text-muted-foreground truncate">
                {track.album}
              </div>
              <div className="text-sm text-muted-foreground">
                {new Date(track.releaseDate).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  {Math.floor(track.duration / 60)}:
                  {(track.duration % 60).toString().padStart(2, "0")}
                </span>
                <button
                  className="opacity-0 group-hover:opacity-100"
                  aria-label="More options"
                >
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlaylistDetail;
