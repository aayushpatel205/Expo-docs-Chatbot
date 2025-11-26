import express from "express";
import fetch from "node-fetch"; 
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

const API_KEY = process.env.YT_API_KEY;

router.get("/", async (req, res) => {
  try {
    const query = req.query.query;
    if (!query) {
      return res.status(400).json({ error: "Query parameter is required" });
    }

    const videos = await getRelevantVideos(query);
    console.log("videos: ",videos);
    res.json(videos);
  } catch (error) {
    console.error("Error fetching YouTube videos:", error);
    res.status(500).json({ error: "Failed to fetch videos" });
  }
});

export default router;

// Utility function to fetch relevant videos
async function getRelevantVideos(query) {
  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=2&q=${encodeURIComponent(
        query
      )}&key=${API_KEY}`
    );

    const data = await response.json();
    return data?.items.map((item) => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.medium.url,
      channel: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt,
    }));
  } catch (error) {
    console.log("Error is", error);
  }

  // if (!data.items) {
  //   throw new Error("Invalid response from YouTube API");
  // }
}
