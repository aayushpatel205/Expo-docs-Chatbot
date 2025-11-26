import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import ragRoute from "./src/routes/ragRoute.js";
import youtubeFetchRoute from "./src/routes/youtubeFetch.js";
import searchAndFetchVideos from "./src/routes/searchAndFetchVideos.js";

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(bodyParser.json());

app.use("/api/rag", ragRoute);
app.use("/api/youtube", youtubeFetchRoute);
app.use("/api/fetch-videos", searchAndFetchVideos);

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});

