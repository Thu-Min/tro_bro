import { z } from 'zod';
import { BIASES, ERROR_CODES, TIMEFRAMES } from '@/lib/schemas/domain';

export const analyzeRequestSchema = z.object({
  timeframe: z.enum(TIMEFRAMES),
});

export const analyzeResponseSchema = z.object({
  bias: z.enum(BIASES),
  confidence: z.number().int().min(0).max(100),
  ruleTriggers: z.array(z.string()),
  setupSummary: z.string().min(1),
  riskNote: z.string().min(1),
  invalidation: z.string().min(1),
  warnings: z.array(z.string()),
});

export const historyItemSchema = z.object({
  id: z.string(),
  createdAt: z.string().datetime(),
  bias: z.enum(BIASES),
  confidence: z.number().int().min(0).max(100),
  setupSummary: z.string(),
  warnings: z.array(z.string()),
});

export const historyResponseSchema = z.object({
  items: z.array(historyItemSchema),
});

export const apiErrorSchema = z.object({
  errorCode: z.enum(ERROR_CODES),
  message: z.string(),
  details: z.array(z.string()).optional(),
});

export type AnalyzeResponse = z.infer<typeof analyzeResponseSchema>;
export type HistoryResponse = z.infer<typeof historyResponseSchema>;
export type ApiError = z.infer<typeof apiErrorSchema>;
