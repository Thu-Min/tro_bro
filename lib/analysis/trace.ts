import type { RuleTrace } from '@/lib/schemas/domain';

export function buildTraceSummary(trace: RuleTrace) {
  return {
    maRelation: trace.maRelation,
    structureSignal: trace.structureSignal,
    crossoverDetected: trace.crossoverDetected,
    confidenceSource: trace.confidenceSource,
    ruleSteps: trace.ruleSteps,
  };
}
