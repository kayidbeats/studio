"use client";

import { useFormState, useFormStatus } from "react-dom";
import { handleGeneratePlaylist } from "@/app/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ListMusic, LoaderCircle, Wand2 } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  message: "",
  errors: undefined,
  playlist: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? (
        <>
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Playlist
        </>
      )}
    </Button>
  );
}

export function PlaylistGenerator() {
  const [state, formAction] = useFormState(handleGeneratePlaylist, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== "Playlist generated successfully!") {
        toast({
            title: "Error",
            description: state.message,
            variant: "destructive",
        })
    }
  }, [state, toast])

  return (
    <section>
        <Card className="bg-gradient-to-br from-primary/20 to-background border-primary/30 shadow-lg">
        <form action={formAction}>
            <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-xl">
                <Wand2 className="text-accent" />
                AI Playlist Generator
            </CardTitle>
            <CardDescription>
                Describe your music taste and listening habits, and we'll generate a personalized playlist for you.
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="userListeningHistory">Your Music Vibe</Label>
                <Textarea
                id="userListeningHistory"
                name="userListeningHistory"
                placeholder="e.g., I love listening to 90s rock in the morning, lo-fi hip hop while studying, and upbeat electronic music when I work out. Lately I've been into bands like Tame Impala and The War on Drugs."
                className="min-h-[100px] font-code bg-background/50"
                />
                 {state.errors?.userListeningHistory && <p className="text-sm text-destructive">{state.errors.userListeningHistory[0]}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="preferredGenres">Favorite Genres</Label>
                <Input
                id="preferredGenres"
                name="preferredGenres"
                placeholder="e.g., Indie Rock, Psychedelic Pop, Electronic, Lo-fi"
                className="font-code bg-background/50"
                />
                {state.errors?.preferredGenres && <p className="text-sm text-destructive">{state.errors.preferredGenres[0]}</p>}
            </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">Powered by GenAI</p>
                <SubmitButton />
            </CardFooter>
        </form>
        </Card>

        {state.playlist && (
            <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4 font-headline">Your New Playlist</h2>
                <div className="grid gap-2">
                    {(state.playlist as string[]).map((song: string, index: number) => (
                        <div key={index} className="flex items-center p-3 rounded-lg bg-card hover:bg-secondary transition-colors">
                           <ListMusic className="h-5 w-5 mr-4 text-muted-foreground" />
                            <span className="text-sm">{song}</span>
                        </div>
                    ))}
                </div>
            </div>
        )}
    </section>
  );
}
