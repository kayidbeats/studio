"use server";

import { generatePersonalizedPlaylist, GeneratePersonalizedPlaylistInput } from "@/ai/flows/generate-personalized-playlists";
import { z } from "zod";

const formSchema = z.object({
  userListeningHistory: z.string().min(10, "Please describe your listening history in more detail."),
  preferredGenres: z.string().min(3, "Please enter at least one genre."),
});

export async function handleGeneratePlaylist(prevState: any, formData: FormData) {
  const validatedFields = formSchema.safeParse({
    userListeningHistory: formData.get('userListeningHistory'),
    preferredGenres: formData.get('preferredGenres'),
  });

  if (!validatedFields.success) {
    return {
      message: "Please check your inputs.",
      errors: validatedFields.error.flatten().fieldErrors,
      playlist: null,
    };
  }
  
  try {
    const input: GeneratePersonalizedPlaylistInput = {
        ...validatedFields.data,
        playlistLength: 10
    };
    const result = await generatePersonalizedPlaylist(input);
    const playlist = result.playlist.split(',').map(song => song.trim());
    return {
      message: "Playlist generated successfully!",
      errors: null,
      playlist,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "An error occurred while generating the playlist. Please try again.",
      errors: null,
      playlist: null,
    };
  }
}
