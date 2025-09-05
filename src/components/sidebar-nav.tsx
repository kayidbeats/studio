
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Library,
  Plus,
  Heart,
  Search,
  Upload,
  DollarSign,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Icons } from "./icons";
import { Separator } from "./ui/separator";
import { cn } from "@/lib/utils";

export function SidebarNav() {
  const pathname = usePathname();
  const playlists = [
    "Chill Mix",
    "Workout",
    "Focus",
    "Road Trip",
    "80s Smash Hits",
    "Acoustic Hits",
    "Indie Anthems",
    "Lo-fi Beats",
    "Classical Focus",
    "Rock Classics",
    "Pop Rising"
  ];

  const navLinks = [
    { href: "/", icon: <Home className="h-4 w-4" />, label: "Home" },
    { href: "/search", icon: <Search className="h-4 w-4" />, label: "Search" },
    { href: "/library", icon: <Library className="h-4 w-4" />, label: "Your Library" },
    { href: "/upload", icon: <Upload className="h-4 w-4" />, label: "Upload" },
    { href: "/earnings", icon: <DollarSign className="h-4 w-4" />, label: "Earnings" },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r bg-card/30 p-2 space-y-4">
      <div className="px-4 py-2">
        <div className="flex items-center gap-2">
          <Icons.logo className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold font-headline">Kayid</h1>
        </div>
      </div>
      <nav className="flex flex-col space-y-1 px-2">
        {navLinks.map((link) => (
          <Button
            key={link.href}
            asChild
            variant={pathname === link.href ? "secondary" : "ghost"}
            className="justify-start gap-2"
          >
            <Link href={link.href}>
              {link.icon} {link.label}
            </Link>
          </Button>
        ))}
      </nav>

      <div className="flex flex-col space-y-2 px-2">
         <Button variant="ghost" className="justify-start gap-3 h-10">
            <div className="w-6 h-6 flex items-center justify-center bg-muted-foreground/80 hover:bg-muted-foreground rounded-sm transition-colors">
                <Plus className="h-4 w-4 text-background" />
            </div>
            <span className="text-sm">Create Playlist</span>
        </Button>
        <Button variant="ghost" className="justify-start gap-3 h-10">
            <div className="w-6 h-6 flex items-center justify-center bg-gradient-to-br from-primary to-accent rounded-sm">
                <Heart className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm">Liked Songs</span>
        </Button>
      </div>

        <Separator className="mx-4 my-2" />

      <ScrollArea className="flex-1 px-2">
        <div className="space-y-1 pb-4">
          {playlists.map((playlist) => (
            <Button
              key={playlist}
              variant="ghost"
              className="w-full justify-start font-normal text-muted-foreground"
            >
              {playlist}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
