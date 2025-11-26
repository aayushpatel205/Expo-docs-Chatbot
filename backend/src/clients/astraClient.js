import dotenv from "dotenv";
import { astraDB as AstraDBClient , astraDBRetrieverRef , astraDBIndexerRef } from "genkitx-astra-db";
import { textEmbedding004 , googleAI } from "@genkit-ai/googleai";
import { genkit } from "genkit";

dotenv.config();

const ASTRA_DB_API_ENDPOINT = process.env.ASTRA_DB_API_ENDPOINT;
const ASTRA_DB_APPLICATION_TOKEN = process.env.ASTRA_DB_APPLICATION_TOKEN;
const ASTRA_DB_COLLECTION_NAME =
  process.env.ASTRA_DB_COLLECTION_NAME;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;


if (!ASTRA_DB_API_ENDPOINT || !ASTRA_DB_APPLICATION_TOKEN) {
  throw new Error(
    "ASTRA_DB_ENDPOINT or ASTRA_DB_TOKEN is missing in environment variables"
  );
}

if(!GEMINI_API_KEY){
  throw new Error("GEMINI_API_KEY is missing in environment variables");
}

export const astraClient = new AstraDBClient([
  {
    clientParams: {
      applicationToken: ASTRA_DB_APPLICATION_TOKEN,
      apiEndpoint: ASTRA_DB_API_ENDPOINT,
    },
    collectionName: ASTRA_DB_COLLECTION_NAME,
    embedder: textEmbedding004,
  }
]);

export const astraDBRetriever = astraDBRetrieverRef({
  collectionName: ASTRA_DB_COLLECTION_NAME
});

export const astraDBIndexer = astraDBIndexerRef({
  collectionName: ASTRA_DB_COLLECTION_NAME
});

export const ragInstance = genkit({
  plugins: [googleAI({ apiKey: GEMINI_API_KEY }), astraClient],
});

export const modelInstance = genkit({
  plugins: [
    googleAI({ apiKey: GEMINI_API_KEY }),
    astraClient
  ],
  model: googleAI.model("gemini-2.5-flash", {
    temperature: 0.8,
  }),
});
