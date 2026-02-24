import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AnalysisResultCard } from '@/components/analysis-result-card';

describe('AnalysisResultCard', () => {
  it('renders structured coaching output', () => {
    render(
      <AnalysisResultCard
        result={{
          bias: 'NO_TRADE',
          confidence: 70,
          ruleTriggers: ['NO_TRADE_GUARDRAIL'],
          setupSummary: 'Chart is choppy and overlap is high.',
          riskNote: 'Educational coaching only.',
          invalidation: 'Wait for clean MA separation.',
          warnings: ['SIDEWAYS_MARKET'],
        }}
      />,
    );

    expect(screen.getByText('NO_TRADE')).toBeInTheDocument();
    expect(screen.getByText(/Educational coaching only/)).toBeInTheDocument();
    expect(screen.getByText('SIDEWAYS_MARKET')).toBeInTheDocument();
  });
});
