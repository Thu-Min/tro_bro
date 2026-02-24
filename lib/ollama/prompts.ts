export function buildChartInterpretationPrompt(timeframe: string) {
  return [
    'You are reading a BTC chart screenshot for educational coaching.',
    `Supported timeframe: ${timeframe}.`,
    'Respond ONLY with valid JSON and no markdown.',
    'JSON shape:',
    '{',
    '  "chartReadable": boolean,',
    '  "maVisible": boolean,',
    '  "maRelation": "MA9_ABOVE_MA21" | "MA9_BELOW_MA21" | "OVERLAP_OR_FLAT" | "UNKNOWN",',
    '  "structureSignal": "CONTINUATION" | "CHOPPY" | "REVERSAL_CANDIDATE" | "UNKNOWN",',
    '  "crossoverDetected": boolean,',
    '  "confidence": number,',
    '  "symbol": "BTC" | "OTHER" | "UNKNOWN",',
    '  "warnings": string[],',
    '  "setupSummary": string',
    '}',
  ].join('\n');
}
