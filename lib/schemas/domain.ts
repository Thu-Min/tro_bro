export const BIASES = ['LONG', 'SHORT', 'NO_TRADE'] as const;
export type Bias = (typeof BIASES)[number];

export const TIMEFRAMES = ['1m', '5m', '15m'] as const;
export type Timeframe = (typeof TIMEFRAMES)[number];

export const WARNING_CODES = [
  'LOW_CONFIDENCE',
  'UNREADABLE_CHART',
  'MISSING_MA_OVERLAYS',
  'SIDEWAYS_MARKET',
  'MODEL_INTERPRETATION_UNCERTAIN',
  'NON_BTC_OR_MULTI_CHART',
] as const;
export type WarningCode = (typeof WARNING_CODES)[number];

export const ERROR_CODES = [
  'INVALID_REQUEST',
  'INVALID_IMAGE',
  'MODEL_UNAVAILABLE',
  'VALIDATION_FAILED',
] as const;
export type ErrorCode = (typeof ERROR_CODES)[number];

export const MA_RELATIONS = [
  'MA9_ABOVE_MA21',
  'MA9_BELOW_MA21',
  'OVERLAP_OR_FLAT',
  'UNKNOWN',
] as const;
export type MaRelation = (typeof MA_RELATIONS)[number];

export const STRUCTURE_SIGNALS = [
  'CONTINUATION',
  'CHOPPY',
  'REVERSAL_CANDIDATE',
  'UNKNOWN',
] as const;
export type StructureSignal = (typeof STRUCTURE_SIGNALS)[number];

export interface InterpretedChart {
  chartReadable: boolean;
  maVisible: boolean;
  maRelation: MaRelation;
  structureSignal: StructureSignal;
  crossoverDetected: boolean;
  confidence: number;
  symbol?: string;
  timeframe?: Timeframe;
  warnings: WarningCode[];
  setupSummary?: string;
}

export interface AnalysisResult {
  bias: Bias;
  confidence: number;
  ruleTriggers: string[];
  setupSummary: string;
  riskNote: string;
  invalidation: string;
  warnings: string[];
}

export interface RuleStep {
  ruleId: string;
  passed: boolean;
  reason: string;
}

export interface RuleTrace {
  maRelation: MaRelation;
  structureSignal: StructureSignal;
  crossoverDetected: boolean;
  confidenceSource: {
    modelScore: number;
    ruleAdjustments: string[];
    finalScore: number;
  };
  ruleSteps: RuleStep[];
}
