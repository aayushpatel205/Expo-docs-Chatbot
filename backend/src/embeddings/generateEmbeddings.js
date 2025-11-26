import fs from "fs/promises";
import path from "path";
import { astraDBIndexer , ragInstance } from "../clients/astraClient.js";
import { Document } from "genkit";
import { fileURLToPath } from "url";


function cleanMDXContent(mdx) {
  let text = mdx.replace(/<[^>]+>/g, " ");
  text = text.replace(/```[\s\S]*?```/g, " ");
  text = text.replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1");
  return text.replace(/\s+/g, " ").trim();
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// Retry indexing in case Astra DB is resuming
async function safeIndex(ai, indexer, documents, retries = 5) {
  for (let i = 0; i < retries; i++) {
    try {
      await ai.index({ indexer , documents });
      return;
    } catch (err) {
      if (
        err.status === 503 &&
        err.body?.includes("Resuming your database")
      ) {
        console.log(
          `🕒 Astra DB is resuming... retrying in 15s (attempt ${i + 1}/${retries})`
        );
        await new Promise((res) => setTimeout(res, 15000));
      } else {
        throw err;
      }
    }
  }
  throw new Error("❌ Astra DB still unavailable after multiple retries");
}

// FIX 1: Split text by max *characters*, not bytes.
// Using a 2000 char limit is a-safe way to stay under the 8000 byte limit.
function splitLargeDoc(text, maxChars = 2000) {
  const chunks = [];
  let start = 0;
  while (start < text.length) {
    const end = start + maxChars;
    chunks.push(text.slice(start, end));
    start = end;
  }
  return chunks;
}

export async function runEmbeddingsFromJson(
  jsonPath = path.resolve(__dirname, "../data/expo_docs.json")
) {
  const docs = JSON.parse(await fs.readFile(jsonPath, "utf-8"));
  if (!docs.length) {
    console.log("⚠️ No documents found in JSON file.");
    return;
  }

  // FIX 2: Create all chunks first before indexing
  console.log("⏳ Processing all documents into chunks...");
  const allChunksAsDocuments = [];

  for (const doc of docs) {
    if (!doc.content || !doc.path) continue;

    const cleanedContent = cleanMDXContent(doc.content);

    // Use a safe character limit (2000) to stay under the 8000 byte limit
    const chunks = splitLargeDoc(cleanedContent, 2000);

    for (let j = 0; j < chunks.length; j++) {
      const document = Document.fromText(chunks[j], {
        path: doc.path,
        chunkIndex: j,
        totalChunks: chunks.length,
      });
      allChunksAsDocuments.push(document);
    }
  }

  console.log(
    `✅ Processed ${docs.length} files into ${allChunksAsDocuments.length} total chunks.`
  );

  // FIX 2: Index chunks in large batches (e.g., 20 at a time)
  const BATCH_SIZE = 20; // A standard batch size for Astra DB
  console.log(`🚀 Starting indexing in batches of ${BATCH_SIZE}...`);

  for (let i = 0; i < allChunksAsDocuments.length; i += BATCH_SIZE) {
    const batch = allChunksAsDocuments.slice(i, i + BATCH_SIZE);

    console.log(
      `... Indexing batch ${i / BATCH_SIZE + 1} / ${Math.ceil(
        allChunksAsDocuments.length / BATCH_SIZE
      )} (chunks ${i + 1}-${i + batch.length})`
    );

    // Send the entire batch of documents to the indexer
    await safeIndex(ragInstance, astraDBIndexer, batch);
  }

  console.log("✅ All docs indexed successfully!");
}

runEmbeddingsFromJson().catch(console.error);