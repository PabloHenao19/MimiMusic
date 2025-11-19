import { Playlist } from "@/types/music";
import { Play } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface PlaylistCardProps {
  playlist: Playlist;
}

const PlaylistCard = ({ playlist }: PlaylistCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/playlist/${playlist.id}`)}
      className="group bg-card hover:bg-secondary p-4 rounded-lg transition-all cursor-pointer relative shadow-card hover:shadow-glow"
    >
      <div className="relative mb-4">
        <img
          src={playlist.coverUrl}
          alt={playlist.title}
          className="w-full aspect-square object-cover rounded-md shadow-md"
        />
        <button
          className="absolute bottom-2 right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 shadow-glow hover:scale-105"
          aria-label="Play playlist"
        >
          <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
        </button>
      </div>
      <h3 className="font-semibold text-sm truncate mb-1">{playlist.title}</h3>
      <p className="text-xs text-muted-foreground line-clamp-2">{playlist.description}</p>
    </div>
  );
};

export default PlaylistCard;
