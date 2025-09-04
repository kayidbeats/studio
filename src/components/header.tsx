import { Bell, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Header() {
  return (
    <header className="flex items-center justify-between sticky top-0 z-40 bg-background/80 backdrop-blur-sm -mx-6 -mt-6 px-6 py-4 mb-6 md:-mx-8 md:-mt-8 md:px-8 md:py-4 md:mb-8">
      <div className="hidden lg:flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 rounded-full bg-card/50"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 rounded-full bg-card/50"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex-1 lg:flex-none flex items-center gap-4 justify-end">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tracks, albums, artists..."
            className="pl-9 bg-card/50"
          />
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
        </Button>
        <Avatar className="h-8 w-8">
          <AvatarImage src="https://picsum.photos/40/40" data-ai-hint="person face" />
          <AvatarFallback>KM</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
