import { z } from "zod";

const envSchema = z.object({
  OLLAMA_URL: z.string().url().default("http://127.0.0.1:11434"),
  OLLAMA_MODEL: z.string().default("deepseek-r1"),
  OLLAMA_FALLBACK_MODEL: z.string().default("qwen2.5vl:7b"),
  DATABASE_URL: z.string().default("./data/trobro.db"),
});

const envResult = envSchema.safeParse({
  OLLAMA_URL: process.env.OLLAMA_URL,
  OLLAMA_MODEL: process.env.OLLAMA_MODEL,
  OLLAMA_FALLBACK_MODEL: process.env.OLLAMA_FALLBACK_MODEL,
  DATABASE_URL: process.env.DATABASE_URL,
});

if (!envResult.success) {
  throw new Error(`Invalid environment: ${envResult.error.message}`);
}

export const env = envResult.data;
