import { env } from '@/lib/config';
import { ApiError } from '@/lib/api/errors';

interface GenerateParams {
  prompt: string;
  images?: string[];
  model?: string;
}

interface OllamaGenerateResponse {
  response: string;
}

async function generateWithModel(model: string, params: GenerateParams) {
  const response = await fetch(`${env.OLLAMA_URL}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      prompt: params.prompt,
      images: params.images,
      stream: false,
      format: 'json',
    }),
  });

  if (!response.ok) {
    throw new ApiError(
      'MODEL_UNAVAILABLE',
      `Model runtime unavailable (status ${response.status}).`,
      503,
      [await response.text()],
    );
  }

  return (await response.json()) as OllamaGenerateResponse;
}

export async function generateInterpretation(params: GenerateParams) {
  try {
    return await generateWithModel(params.model ?? env.OLLAMA_MODEL, params);
  } catch (error) {
    if (params.model ?? env.OLLAMA_MODEL) {
      return generateWithModel(env.OLLAMA_FALLBACK_MODEL, params);
    }

    throw error;
  }
}
