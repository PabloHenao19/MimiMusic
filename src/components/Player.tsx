import { usePlayer } from "@/contexts/PlayerContext";
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, VolumeX, Heart, ListMusic, Maximize2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { cn } from "@/lib/utils";

const Player = () => {
  const {
    currentTrack,
    isPlaying,
    volume,
    progress,
    duration,
    shuffle,
    repeat,
    togglePlay,
    playNext,
    playPrevious,
    setVolume,
    seek,
    toggleShuffle,
    toggleRepeat,
  } = usePlayer();

  const [isMuted, setIsMuted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleVolumeToggle = () => {
    if (isMuted) {
      setVolume(0.7);
      setIsMuted(false);
    } else {
      setVolume(0);
      setIsMuted(true);
    }
  };

  const progressPercent = duration ? (progress / duration) * 100 : 0;

  if (!currentTrack) {
    return (
      <div className="fixed bottom-0 left-0 right-0 h-20 lg:h-24 bg-player-background/95 backdrop-blur-xl border-t border-border flex items-center justify-center z-50 shadow-2xl">
        <div className="flex items-center gap-2 text-muted-foreground">
          <ListMusic className="w-5 h-5" />
          <p className="text-sm">Select a track to start playing</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 lg:h-24 bg-player-background/95 backdrop-blur-xl border-t border-border z-50 shadow-2xl">
      <div className="h-full px-2 lg:px-4 flex items-center gap-2 lg:gap-4">
        
        {/* Track Info - Left Side */}
        <div className="flex items-center gap-2 lg:gap-3 w-1/4 min-w-[120px] lg:min-w-[280px]">
          <div className="relative group">
            <img
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              className={cn(
                "w-12 h-12 lg:w-16 lg:h-16 rounded-lg object-cover shadow-lg transition-all duration-300",
                isPlaying && "animate-pulse"
              )}
            />
            {/* Glow effect cuando está reproduciendo */}
            {isPlaying && (
              <div className="absolute inset-0 rounded-lg bg-primary/20 blur-xl -z-10 animate-pulse" />
            )}
          </div>
          
          <div className="flex-1 min-w-0 hidden lg:block">
            <p className="font-semibold text-sm lg:text-base truncate hover:text-primary transition-colors cursor-pointer">
              {currentTrack.title}
            </p>
            <p className="text-xs lg:text-sm text-muted-foreground truncate hover:text-foreground transition-colors cursor-pointer">
              {currentTrack.artist}
            </p>
          </div>

          {/* Like button (solo desktop) */}
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={cn(
              "hidden lg:block p-3 rounded-full hover:bg-secondary transition-all hover:scale-110",
              isLiked && "text-accent"
            )}
            aria-label="Like"
          >
            <Heart className={cn("w-6 h-6", isLiked && "fill-current")} />
          </button>
        </div>

        {/* Player Controls - Center */}
        <div className="flex-1 flex flex-col items-center gap-1 lg:gap-2 max-w-2xl">
          {/* Control Buttons */}
          <div className="flex items-center gap-3 lg:gap-6">
            <button
              onClick={toggleShuffle}
              className={cn(
                "hidden lg:block p-3 rounded-full hover:bg-secondary transition-all hover:scale-110",
                shuffle ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
              aria-label="Shuffle"
            >
              <Shuffle className="w-5 h-5" />
            </button>

            <button
              onClick={playPrevious}
              className="p-3 lg:p-4 rounded-full hover:bg-secondary hover:text-primary transition-all hover:scale-110 active:scale-95"
              aria-label="Previous"
            >
              <SkipBack className="w-5 h-5 lg:w-6 lg:h-6 fill-current" />
            </button>

            {/* Play/Pause Button - Destacado */}
            <button
              onClick={togglePlay}
              className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-foreground text-background hover:scale-110 active:scale-95 transition-all shadow-lg hover:shadow-2xl flex items-center justify-center"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 lg:w-7 lg:h-7" />
              ) : (
                <Play className="w-6 h-6 lg:w-7 lg:h-7 ml-0.5" />
              )}
            </button>

            <button
              onClick={playNext}
              className="p-3 lg:p-4 rounded-full hover:bg-secondary hover:text-primary transition-all hover:scale-110 active:scale-95"
              aria-label="Next"
            >
              <SkipForward className="w-5 h-5 lg:w-6 lg:h-6 fill-current" />
            </button>

            <button
              onClick={toggleRepeat}
              className={cn(
                "hidden lg:block p-3 rounded-full hover:bg-secondary transition-all relative hover:scale-110",
                repeat !== "off" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
              aria-label="Repeat"
            >
              <Repeat className="w-5 h-5" />
              {repeat === "one" && (
                <span className="absolute top-1 right-1 text-[10px] font-bold">1</span>
              )}
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-2 w-full">
            <span className="text-[10px] lg:text-xs text-muted-foreground w-8 lg:w-10 text-right">
              {formatTime(progress)}
            </span>
            
            <div className="relative flex-1 group">
              {/* Background track */}
              <div className="h-1 bg-secondary rounded-full overflow-hidden">
                {/* Progress fill con gradient */}
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 relative"
                  style={{ width: `${progressPercent}%` }}
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent blur-sm opacity-50" />
                </div>
              </div>
              
              {/* Slider invisible para interacción */}
              <Slider
                value={[progress]}
                max={duration || 100}
                step={0.1}
                onValueChange={([value]) => seek(value)}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              
              {/* Thumb que aparece al hover */}
              <div
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-foreground rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ left: `${progressPercent}%`, transform: `translateX(-50%) translateY(-50%)` }}
              />
            </div>
            
            <span className="text-[10px] lg:text-xs text-muted-foreground w-8 lg:w-10">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Volume Control & Actions - Right Side */}
        <div className="flex items-center gap-2 lg:gap-4 w-1/4 min-w-[80px] lg:min-w-[200px] justify-end">
          {/* Queue button (solo desktop) */}
          <button
            className="hidden lg:block p-3 rounded-full hover:bg-secondary hover:text-primary transition-all hover:scale-110"
            aria-label="Queue"
          >
            <ListMusic className="w-6 h-6" />
          </button>

          {/* Volume Control */}
          <div className="hidden lg:flex items-center gap-3 min-w-[140px]">
            <button
              onClick={handleVolumeToggle}
              className="p-3 rounded-full hover:bg-secondary hover:text-primary transition-all hover:scale-110"
              aria-label="Mute"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-6 h-6" />
              ) : (
                <Volume2 className="w-6 h-6" />
              )}
            </button>
            
            <div className="relative flex-1 group">
              <div className="h-1 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-foreground transition-all"
                  style={{ width: `${volume * 100}%` }}
                />
              </div>
              <Slider
                value={[volume * 100]}
                max={100}
                step={1}
                onValueChange={([value]) => setVolume(value / 100)}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
          </div>

          {/* Fullscreen button (solo desktop) */}
          <button
            className="hidden lg:block p-3 rounded-full hover:bg-secondary hover:text-primary transition-all hover:scale-110"
            aria-label="Fullscreen"
          >
            <Maximize2 className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Player;