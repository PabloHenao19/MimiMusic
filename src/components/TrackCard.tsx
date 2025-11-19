import { Track } from "@/types/music";
import { Play, Pause } from "lucide-react";
import { usePlayer } from "@/contexts/PlayerContext";

interface TrackCardProps {
  track: Track;
  playlist?: Track[];
}

const TrackCard = ({ track, playlist }: TrackCardProps) => {
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();
  const isCurrentTrack = currentTrack?.id === track.id;

  const handlePlayClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isCurrentTrack) {
      togglePlay();
    } else {
      playTrack(track, playlist);
    }
  };

  return (
    <div className="group bg-card hover:bg-secondary p-4 rounded-lg transition-all cursor-pointer relative shadow-card hover:shadow-glow">
      <div className="relative mb-4">
        <img
          src={track.coverUrl}
          alt={track.title}
          className="w-full aspect-square object-cover rounded-md shadow-md"
        />
        <button
          onClick={handlePlayClick}
          className="absolute bottom-2 right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 shadow-glow hover:scale-105"
          aria-label={isCurrentTrack && isPlaying ? "Pause" : "Play"}
        >
          {isCurrentTrack && isPlaying ? (
            <Pause className="w-5 h-5 text-primary-foreground" />
          ) : (
            <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
          )}
        </button>
      </div>
      <h3 className="font-semibold text-sm truncate mb-1">{track.title}</h3>
      <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
    </div>
  );
};

export default TrackCard;
