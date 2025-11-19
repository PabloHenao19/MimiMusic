import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { mockTracks, mockPlaylists, mockArtists } from "@/data/mockData";
import TrackCard from "@/components/TrackCard";
import PlaylistCard from "@/components/PlaylistCard";

const Search = () => {
  const [query, setQuery] = useState("");

  const filteredTracks = mockTracks.filter(
    (track) =>
      track.title.toLowerCase().includes(query.toLowerCase()) ||
      track.artist.toLowerCase().includes(query.toLowerCase()) ||
      track.album.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPlaylists = mockPlaylists.filter((playlist) =>
    playlist.title.toLowerCase().includes(query.toLowerCase())
  );

  const filteredArtists = mockArtists.filter((artist) =>
    artist.name.toLowerCase().includes(query.toLowerCase())
  );

  const genres = ["Rock", "Electronic", "Pop", "Jazz", "Hip Hop", "Classical", "Ambient", "Dance"];

  return (
    <div className="flex-1 overflow-y-auto p-8 pb-24">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Search Bar */}
        <div className="relative max-w-xl">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="What do you want to listen to?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 h-12 bg-secondary border-none text-base"
          />
        </div>

        {!query ? (
          <>
            {/* Browse Categories */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Browse All</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {genres.map((genre) => (
                  <div
                    key={genre}
                    className="bg-card hover:bg-secondary p-6 rounded-lg cursor-pointer transition-colors aspect-square flex items-center justify-center relative overflow-hidden group"
                    style={{
                      background: `linear-gradient(135deg, hsl(${Math.random() * 360}, 70%, 50%), hsl(${
                        Math.random() * 360
                      }, 70%, 30%))`,
                    }}
                  >
                    <h3 className="text-2xl font-bold text-white relative z-10">{genre}</h3>
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity" />
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <>
            {/* Search Results */}
            {filteredTracks.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6">Songs</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {filteredTracks.map((track) => (
                    <TrackCard key={track.id} track={track} playlist={filteredTracks} />
                  ))}
                </div>
              </section>
            )}

            {filteredArtists.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6">Artists</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {filteredArtists.map((artist) => (
                    <div
                      key={artist.id}
                      className="bg-card hover:bg-secondary p-4 rounded-lg transition-all cursor-pointer shadow-card hover:shadow-glow"
                    >
                      <img
                        src={artist.imageUrl}
                        alt={artist.name}
                        className="w-full aspect-square object-cover rounded-full mb-4 shadow-md"
                      />
                      <h3 className="font-semibold text-sm truncate">{artist.name}</h3>
                      <p className="text-xs text-muted-foreground">Artist</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {filteredPlaylists.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6">Playlists</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {filteredPlaylists.map((playlist) => (
                    <PlaylistCard key={playlist.id} playlist={playlist} />
                  ))}
                </div>
              </section>
            )}

            {filteredTracks.length === 0 &&
              filteredArtists.length === 0 &&
              filteredPlaylists.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">
                    No results found for "{query}"
                  </p>
                </div>
              )}
          </>
        )}
      </div>
    </div>
  );
};

export default Search;
