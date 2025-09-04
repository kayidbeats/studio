"use client";

import Image from "next/image";
import {
  Shuffle,
  SkipBack,
  Play,
  Pause,
  SkipForward,
  Repeat,
  ListMusic,
  Laptop2,
  Volume2,
  Maximize2,
  Heart,
} from "lucide-react";
import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

export function Player() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-sm">
      <div className="flex items-center justify-between h-24 px-4 md:px-6">
        <div className="flex items-center gap-3 w-1/4">
          <Image
            src="https://picsum.photos/64/64"
            width={56}
            height={56}
            alt="Album Art"
            className="rounded-md"
            data-ai-hint="album cover"
          />
          <div>
            <h3 className="font-semibold text-sm cursor-pointer hover:underline">Starlight</h3>
            <p className="text-xs text-muted-foreground cursor-pointer hover:underline">Muse</p>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => setIsLiked(!isLiked)}>
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-accent text-accent' : 'text-muted-foreground'}`} />
          </Button>
        </div>

        <div className="flex flex-col items-center gap-2 w-1/2">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <Shuffle className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <SkipBack className="h-5 w-5 fill-foreground" />
            </Button>
            <Button
              variant="default"
              size="icon"
              className="h-10 w-10 rounded-full bg-primary hover:bg-primary/90 transition-transform hover:scale-105"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="h-5 w-5 fill-primary-foreground" /> : <Play className="h-5 w-5 ml-0.5 fill-primary-foreground" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <SkipForward className="h-5 w-5 fill-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <Repeat className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2 w-full max-w-lg">
            <span className="text-xs text-muted-foreground">1:23</span>
            <Slider defaultValue={[33]} max={100} step={1} className="w-full" />
            <span className="text-xs text-muted-foreground">3:45</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 w-1/4">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <ListMusic className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <Laptop2 className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2 w-32">
            <Volume2 className="h-4 w-4 text-muted-foreground" />
            <Slider defaultValue={[50]} max={100} step={1} />
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
             <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
