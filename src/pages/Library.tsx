import { mockPlaylists, mockTracks } from "@/data/mockData";
import PlaylistCard from "@/components/PlaylistCard";
import TrackCard from "@/components/TrackCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Library = () => {
  return (
    <div className="flex-1 overflow-y-auto p-8 pb-24">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Your Library</h1>

        <Tabs defaultValue="playlists" className="space-y-8">
          <TabsList className="bg-secondary">
            <TabsTrigger value="playlists">Playlists</TabsTrigger>
            <TabsTrigger value="tracks">Tracks</TabsTrigger>
            <TabsTrigger value="albums">Albums</TabsTrigger>
            <TabsTrigger value="artists">Artists</TabsTrigger>
          </TabsList>

          <TabsContent value="playlists" className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {mockPlaylists.map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tracks" className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {mockTracks.map((track) => (
                <TrackCard key={track.id} track={track} playlist={mockTracks} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="albums" className="space-y-6">
            <p className="text-muted-foreground">Your albums will appear here</p>
          </TabsContent>

          <TabsContent value="artists" className="space-y-6">
            <p className="text-muted-foreground">Your followed artists will appear here</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Library;
