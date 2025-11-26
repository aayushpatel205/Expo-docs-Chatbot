import { gemini20Flash } from "@genkit-ai/googleai";
import { z } from "zod";
import { modelInstance } from "./clients/astraClient.js";
import axios from "axios";

const InputSchema = z.object({
  query: z.string(),
});

const OutputSchema = z.object({
  relevant: z.boolean(),
  searchQuery: z.string().nullable(),
  videos: z
    .array(
      z.object({
        title: z.string(),
        videoId: z.string(),
        thumbnail: z.string(),
        channel: z.string(),
      })
    )
    .nullable(),
});

export const enhanceSearchAndFetchVideos = modelInstance.defineFlow(
  {
    name: "enhanceSearchAndFetchVideos",
    inputSchema: InputSchema,
    outputSchema: OutputSchema,
  },
  async (input) => {
    //
    // STEP 1 — Ask AI to validate & generate search query
    //
    const prompt = `
You are an intelligent search assistant for a mobile app that helps Expo and React Native developers.

Your job is to:
1. Determine if the user's query is related to React Native or Expo.
2. If valid → Return an optimized YouTube search query.
3. If irrelevant → return {"relevant": false, "query": null}

User Query: "${input.query}"

Give ONLY JSON:
{
  "relevant": boolean,
  "query": string | null
}
`;
    const aiResponse = await modelInstance.generate({
      model: gemini20Flash,
      prompt,
      output: {
        format: "json",
        schema: z.object({
          relevant: z.boolean(),
          query: z.string().nullable(),
        }),
      },
      config: {
        temperature: 0.1,
      },
    });

    const { relevant, query } = aiResponse.output;

    //
    // STEP 2 — If irrelevant → return early
    //
    if (!relevant || !query) {
      return {
        relevant: false,
        searchQuery: null,
        videos: null,
      };
    }

    //
    // STEP 3 — Fetch videos using your YouTube search endpoint
    //
    const youtubeResponse = await axios.get(
      "http://localhost:5000/api/youtube",
      {
        params: {
          query: query, // <-- your query parameter
        },
      }
    );

    console.log("youtubeResponse", youtubeResponse.data);

    // Expected: youtubeResponse.data = array of videos
    const videos = youtubeResponse?.data?.slice(0, 2).map((v) => ({
      title: v.title,
      videoId: v.videoId,
      thumbnail: v.thumbnail,
      channel: v.channel,
    }));

    //
    // STEP 4 — Return combined result
    //
    return {
      relevant: true,
      searchQuery: query,
      videos,
    };
  }
);
