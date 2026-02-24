import React from 'react';
import type { AnalyzeResponse } from '@/lib/schemas/api';

function badgeClass(bias: AnalyzeResponse['bias']) {
  if (bias === 'LONG') {
    return 'badge-long';
  }

  if (bias === 'SHORT') {
    return 'badge-short';
  }

  return 'badge-neutral';
}

export function AnalysisResultCard({ result }: { result: AnalyzeResponse }) {
  return (
    <section
      aria-live="polite"
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <span className={badgeClass(result.bias)}>{result.bias}</span>
        <span className="text-sm text-slate-600">Confidence: {result.confidence}</span>
      </div>

      <p className="text-sm leading-relaxed text-slate-800">{result.setupSummary}</p>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
        <p className="font-medium">Risk Note</p>
        <p>{result.riskNote}</p>
      </div>

      <div className="text-sm text-slate-700">
        <p className="font-medium">Invalidation idea</p>
        <p>{result.invalidation}</p>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-slate-800">Rule triggers</p>
        <ul className="list-inside list-disc text-sm text-slate-700">
          {result.ruleTriggers.map((trigger) => (
            <li key={trigger}>{trigger}</li>
          ))}
        </ul>
      </div>

      {result.warnings.length > 0 ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          <p className="font-medium">Warnings</p>
          <ul className="list-inside list-disc">
            {result.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
