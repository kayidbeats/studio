import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { SidebarNav } from "@/components/sidebar-nav";
import { Player } from "@/components/player";
import { PlaylistGenerator } from "@/components/playlist-generator";
import { Header } from "@/components/header";

function AlbumCard({
  imgSrc,
  title,
  artist,
  hint,
}: {
  imgSrc: string;
  title: string;
  artist: string;
  hint: string;
}) {
  return (
    <div className="group space-y-3 cursor-pointer">
      <Card className="overflow-hidden rounded-lg shadow-lg hover:shadow-primary/50 transition-shadow">
        <CardContent className="p-0">
          <Image
            src={imgSrc}
            width={300}
            height={300}
            alt={title}
            className="w-full aspect-square object-cover transition-transform group-hover:scale-105"
            data-ai-hint={hint}
          />
        </CardContent>
      </Card>
      <div>
        <h3 className="font-semibold truncate">{title}</h3>
        <p className="text-sm text-muted-foreground truncate">{artist}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const madeForYou = [
    { title: "Discovery Weekly", artist: "Your weekly mixtape of fresh music.", imgSrc: "https://picsum.photos/300/300?random=1", hint: "abstract gradients" },
    { title: "Release Radar", artist: "Catch all the latest music from artists you follow.", imgSrc: "https://picsum.photos/300/300?random=2", hint: "sound waves" },
    { title: "Daily Mix 1", artist: "A mix of your recent favorites and similar tracks.", imgSrc: "https://picsum.photos/300/300?random=3", hint: "geometric patterns" },
    { title: "Daily Mix 2", artist: "More of what you love.", imgSrc: "https://picsum.photos/300/300?random=4", hint: "vibrant colors" },
    { title: "Daily Mix 3", artist: "Discover new tracks based on your listening.", imgSrc: "https://picsum.photos/300/300?random=5", hint: "synthwave landscape" },
  ];
  
  const topPlaylists = [
    { title: "Today's Top Hits", artist: "The most played tracks right now.", imgSrc: "https://picsum.photos/300/300?random=6", hint: "crowd concert" },
    { title: "RapCaviar", artist: "The hottest rap tracks.", imgSrc: "https://picsum.photos/300/300?random=7", hint: "luxury car" },
    { title: "Viva Latino", artist: "The best of latin music.", imgSrc: "https://picsum.photos/300/300?random=8", hint: "tropical beach" },
    { title: "Baila Reggaeton", artist: "The biggest reggaeton hits.", imgSrc: "https://picsum.photos/300/300?random=9", hint: "city nightlife" },
    { title: "All Out 2010s", artist: "The biggest songs of the 2010s.", imgSrc: "https://picsum.photos/300/300?random=10", hint: "retro technology" },
  ];

  return (
    <div className="min-h-screen w-full flex bg-background">
      <SidebarNav />
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto pb-28">
            <div className="p-6 md:p-8 space-y-12">
                <Header />
                
                <PlaylistGenerator />
                
                <section>
                    <h2 className="text-2xl font-bold mb-4 font-headline">Made For You</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {madeForYou.map((album) => (
                        <AlbumCard key={album.title} {...album} />
                    ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4 font-headline">Top Playlists</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {topPlaylists.map((album) => (
                        <AlbumCard key={album.title} {...album} />
                    ))}
                    </div>
                </section>
            </div>
        </div>
        <Player />
      </div>
    </div>
  );
}
