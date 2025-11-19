import { mockPlaylists, mockTracks, mockArtists } from "@/data/mockData";
import PlaylistCard from "@/components/PlaylistCard";
import TrackCard from "@/components/TrackCard";
import { Play, TrendingUp, Sparkles, Clock, Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const Home = () => {
  // Dividir playlists en categorías
  const featuredPlaylists = mockPlaylists.slice(0, 5);
  const popularPlaylists = mockPlaylists.slice(5, 10);
  const recentlyPlayed = mockTracks.slice(0, 6);
  const topArtists = mockArtists.slice(0, 6);
  const newReleases = mockTracks.slice(6, 12);

  const genres = [
    { name: "Pop", color: "from-pink-400 to-pink-600" },
    { name: "Rock", color: "from-red-400 to-red-600" },
    { name: "Hip Hop", color: "from-purple-400 to-purple-600" },
    { name: "Electronic", color: "from-blue-400 to-blue-600" },
    { name: "Jazz", color: "from-amber-400 to-amber-600" },
    { name: "Classical", color: "from-indigo-400 to-indigo-600" },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero px-8 pt-12 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4 animate-fade-in">
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Welcome to MimiMusic
            </h1>
          </div>
          <p className="text-xl text-muted-foreground mb-8 animate-slide-up">
            Discover millions of songs, create playlists, and enjoy your favorite music.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-lg animate-slide-up">
            <Play className="w-5 h-5 mr-2" />
            Start Listening
          </Button>
        </div>
      </section>

      <div className="px-8 py-8 max-w-7xl mx-auto space-y-12">
        {/* Recently Played */}
        <section className="animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-bold">Recently Played</h2>
            </div>
            <Button variant="ghost" className="text-primary hover:text-primary/80">
              See all
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {recentlyPlayed.map((track) => (
              <TrackCard key={track.id} track={track} playlist={recentlyPlayed} />
            ))}
          </div>
        </section>

        {/* Browse by Genre */}
        <section className="animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <Music2 className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold">Browse by Genre</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {genres.map((genre) => (
              <div
                key={genre.name}
                className={`relative p-6 rounded-xl cursor-pointer transition-all hover:scale-105 bg-gradient-to-br ${genre.color} shadow-card hover:shadow-hover group`}
              >
                <h3 className="text-lg font-bold text-white relative z-10">{genre.name}</h3>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity rounded-xl" />
              </div>
            ))}
          </div>
        </section>

        {/* Featured Playlists */}
        <section className="animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold">Featured Playlists</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {featuredPlaylists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </section>

        {/* Top Artists */}
        <section className="animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold">Top Artists</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {topArtists.map((artist) => (
              <div
                key={artist.id}
                className="bg-card hover:bg-secondary p-4 rounded-xl transition-all cursor-pointer shadow-card hover:shadow-hover group"
              >
                <div className="relative mb-4 overflow-hidden rounded-full">
                  <img
                    src={artist.imageUrl}
                    alt={artist.name}
                    className="w-full aspect-square object-cover transition-transform group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity" />
                </div>
                <h3 className="font-semibold text-sm text-center truncate">{artist.name}</h3>
                <p className="text-xs text-muted-foreground text-center">Artist</p>
              </div>
            ))}
          </div>
        </section>

        {/* New Releases */}
        <section className="animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-accent" />
            <h2 className="text-3xl font-bold">New Releases</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {newReleases.map((track) => (
              <TrackCard key={track.id} track={track} playlist={newReleases} />
            ))}
          </div>
        </section>

        {/* Popular Playlists */}
        <section className="animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-bold">Popular Right Now</h2>
            </div>
            <Button variant="ghost" className="text-primary hover:text-primary/80">
              See all
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {popularPlaylists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </section>

        {/* Made For You */}
        <section className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold">Made For You</h2>
          </div>
          <p className="text-muted-foreground mb-6">
            Personalized playlists based on your listening habits
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {mockPlaylists.slice(0, 4).map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;