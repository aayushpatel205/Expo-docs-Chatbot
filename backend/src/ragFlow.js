import { gemini20Flash } from "@genkit-ai/googleai";
import { ragInstance } from "./clients/astraClient.js";
import { astraDBRetriever } from "./clients/astraClient.js";
import * as z from "zod";


export const ragFlow = ragInstance.defineFlow(
  { name: "rag", inputSchema: z.string(), outputSchema: z.string() },
  async (input) => {
    const docs = await ragInstance.retrieve({
      retriever: astraDBRetriever,
      query: input,
      options: { k: 3 },
    });

    const newPrompt = `
You are an expert developer assistant specializing in Expo and React Native.
Your task is to answer the user's question in a detailed and comprehensive manner.

Use ONLY the context documents provided to answer the question.
    
- Your answer **must** be detailed. Do not be brief or too concise.
- Provide step-by-step explanations if the context supports it.
- **Always provide relevant code examples** from the context if they are available and relevant to the question.
- If the context provides a solution, explain *why* that solution works.

If the answer is not found in the context, state clearly: 'I could not find information on this topic in the provided documentation.' Do not make up an answer.

Question: ${input}

Detailed Answer:
`;

    const { text } = await ragInstance.generate({
      model: gemini20Flash,
      prompt: newPrompt,
      docs, // This passes the context to the model
    });

    return text;
  }
);
