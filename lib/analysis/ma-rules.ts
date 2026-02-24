import type {
  AnalysisResult,
  Bias,
  InterpretedChart,
  RuleStep,
  RuleTrace,
  WarningCode,
} from '@/lib/schemas/domain';

export interface RuleDecision {
  result: AnalysisResult;
  trace: RuleTrace;
}

function appendWarning(list: WarningCode[], warning: WarningCode) {
  if (!list.includes(warning)) {
    list.push(warning);
  }
}

export function evaluateMaRules(interpreted: InterpretedChart): RuleDecision {
  const warnings = [...interpreted.warnings];
  const steps: RuleStep[] = [];
  const ruleAdjustments: string[] = [];

  steps.push({
    ruleId: 'R1_CHART_READABLE',
    passed: interpreted.chartReadable,
    reason: interpreted.chartReadable
      ? 'Chart appears readable.'
      : 'Chart unreadable or incomplete.',
  });

  if (!interpreted.chartReadable) {
    appendWarning(warnings, 'UNREADABLE_CHART');
  }

  steps.push({
    ruleId: 'R2_MA_VISIBLE',
    passed: interpreted.maVisible,
    reason: interpreted.maVisible ? 'MA overlays are visible.' : 'MA overlays missing.',
  });

  if (!interpreted.maVisible) {
    appendWarning(warnings, 'MISSING_MA_OVERLAYS');
  }

  const isBtc = interpreted.symbol !== 'OTHER';
  steps.push({
    ruleId: 'R3_BTC_ONLY',
    passed: isBtc,
    reason: isBtc ? 'Chart appears BTC.' : 'Non-BTC or multi-chart content detected.',
  });
  if (!isBtc) {
    appendWarning(warnings, 'NON_BTC_OR_MULTI_CHART');
  }

  const confidenceGate = interpreted.confidence >= 75;
  steps.push({
    ruleId: 'R4_CONFIDENCE_GATE',
    passed: confidenceGate,
    reason: confidenceGate
      ? `Confidence ${interpreted.confidence} meets minimum 75.`
      : `Confidence ${interpreted.confidence} below minimum 75.`,
  });

  if (!confidenceGate) {
    appendWarning(warnings, 'LOW_CONFIDENCE');
  }

  const sideways =
    interpreted.maRelation === 'OVERLAP_OR_FLAT' ||
    interpreted.structureSignal === 'CHOPPY' ||
    interpreted.maRelation === 'UNKNOWN';

  steps.push({
    ruleId: 'R5_SIDEWAYS_FILTER',
    passed: !sideways,
    reason: sideways
      ? 'MA overlap/flat or choppy structure detected.'
      : 'Structure supports directional continuation.',
  });

  if (sideways) {
    appendWarning(warnings, 'SIDEWAYS_MARKET');
  }

  let bias: Bias = 'NO_TRADE';
  const ruleTriggers: string[] = [];

  if (interpreted.chartReadable && interpreted.maVisible && isBtc && confidenceGate && !sideways) {
    if (interpreted.maRelation === 'MA9_ABOVE_MA21') {
      bias = 'LONG';
      ruleTriggers.push('MA9_ABOVE_MA21', 'CONTINUATION_STRUCTURE');
    } else if (interpreted.maRelation === 'MA9_BELOW_MA21') {
      bias = 'SHORT';
      ruleTriggers.push('MA9_BELOW_MA21', 'CONTINUATION_STRUCTURE');
    }
  }

  if (interpreted.crossoverDetected) {
    ruleTriggers.push('CROSSOVER_DETECTED');
    ruleAdjustments.push('Crossover flagged as transition signal.');
  }

  if (bias === 'NO_TRADE') {
    ruleTriggers.push('NO_TRADE_GUARDRAIL');
  }

  const setupSummary =
    interpreted.setupSummary ??
    (bias === 'LONG'
      ? 'MA9 is above MA21 with continuation structure.'
      : bias === 'SHORT'
        ? 'MA9 is below MA21 with continuation structure.'
        : 'No clear and safe MA9/MA21 setup detected.');

  const result: AnalysisResult = {
    bias,
    confidence: interpreted.confidence,
    ruleTriggers,
    setupSummary,
    riskNote:
      'Educational coaching only, not financial advice. You decide execution and risk sizing.',
    invalidation:
      bias === 'LONG'
        ? 'Invalidate if MA9 loses MA21 and structure turns choppy.'
        : bias === 'SHORT'
          ? 'Invalidate if MA9 reclaims above MA21 and structure weakens.'
          : 'Wait for clearer MA separation and cleaner continuation structure.',
    warnings,
  };

  const trace: RuleTrace = {
    maRelation: interpreted.maRelation,
    structureSignal: interpreted.structureSignal,
    crossoverDetected: interpreted.crossoverDetected,
    confidenceSource: {
      modelScore: interpreted.confidence,
      ruleAdjustments,
      finalScore: interpreted.confidence,
    },
    ruleSteps: steps,
  };

  return { result, trace };
}
