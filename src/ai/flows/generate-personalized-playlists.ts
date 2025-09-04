'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized music playlists.
 *
 * The flow takes user listening history and preferences as input and suggests a playlist of tracks
 * the user is likely to enjoy.
 *
 * @file         generate-personalized-playlists.ts
 * @exports    generatePersonalizedPlaylist - The function to generate a personalized playlist.
 * @exports    GeneratePersonalizedPlaylistInput - The input type for the generatePersonalizedPlaylist function.
 * @exports    GeneratePersonalizedPlaylistOutput - The output type for the generatePersonalizedPlaylist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the personalized playlist generation.
 */
const GeneratePersonalizedPlaylistInputSchema = z.object({
  userListeningHistory: z
    .string()
    .describe('A detailed history of the user listening habits.'),
  preferredGenres: z
    .string()
    .describe('The preferred music genres of the user.'),
  playlistLength: z
    .number()
    .describe('The desired length of the playlist in number of songs.')
    .default(10),
});

export type GeneratePersonalizedPlaylistInput = z.infer<
  typeof GeneratePersonalizedPlaylistInputSchema
>;

/**
 * Output schema for the personalized playlist generation.
 */
const GeneratePersonalizedPlaylistOutputSchema = z.object({
  playlist: z
    .string()
    .describe('A list of song suggestions tailored to the user.'),
});

export type GeneratePersonalizedPlaylistOutput = z.infer<
  typeof GeneratePersonalizedPlaylistOutputSchema
>;

/**
 * Wrapper function to generate a personalized playlist.
 *
 * @param input - The input containing user listening history and preferences.
 * @returns A promise resolving to the generated playlist.
 */
export async function generatePersonalizedPlaylist(
  input: GeneratePersonalizedPlaylistInput
): Promise<GeneratePersonalizedPlaylistOutput> {
  return generatePersonalizedPlaylistFlow(input);
}

/**
 * Prompt definition for generating personalized playlists.
 */
const generatePersonalizedPlaylistPrompt = ai.definePrompt({
  name: 'generatePersonalizedPlaylistPrompt',
  input: {schema: GeneratePersonalizedPlaylistInputSchema},
  output: {schema: GeneratePersonalizedPlaylistOutputSchema},
  prompt: `You are a personal music assistant. Generate a personalized playlist for the user based on their listening history and preferences.

User Listening History: {{{userListeningHistory}}}
Preferred Genres: {{{preferredGenres}}}
Playlist Length: {{{playlistLength}}}

Create a playlist of songs that this user is likely to enjoy.  Return a single string containing a comma separated list of songs.`,
});

/**
 * Flow definition for generating personalized playlists.
 */
const generatePersonalizedPlaylistFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedPlaylistFlow',
    inputSchema: GeneratePersonalizedPlaylistInputSchema,
    outputSchema: GeneratePersonalizedPlaylistOutputSchema,
  },
  async input => {
    const {output} = await generatePersonalizedPlaylistPrompt(input);
    return output!;
  }
);
