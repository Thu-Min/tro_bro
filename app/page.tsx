'use client';

import React from 'react';
import { useEffect, useState } from 'react';
import { AnalysisResultCard } from '@/components/analysis-result-card';
import { HistoryList } from '@/components/history-list';
import { UploadForm } from '@/components/upload-form';
import type { AnalyzeResponse, HistoryResponse } from '@/lib/schemas/api';

export default function HomePage() {
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [history, setHistory] = useState<HistoryResponse>({ items: [] });

  async function loadHistory() {
    try {
      const response = await fetch('/api/history');
      if (!response.ok) {
        return;
      }

      const payload = (await response.json()) as HistoryResponse;
      setHistory(payload);
    } catch {
      // Keep history optional for MVP.
    }
  }

  useEffect(() => {
    void loadHistory();
  }, []);

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-6xl gap-8 p-6 md:grid-cols-[420px_1fr]">
      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Tro Bro</h1>
        <p className="text-sm text-slate-600">
          Educational coaching only. This is not financial advice and you decide execution.
        </p>
        <UploadForm
          onError={setErrorMessage}
          onResult={(nextResult) => {
            setResult(nextResult);
            void loadHistory();
          }}
        />
        {errorMessage ? (
          <p className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {errorMessage}
          </p>
        ) : null}
      </section>

      <section className="space-y-6">
        {result ? (
          <AnalysisResultCard result={result} />
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-sm text-slate-500">
            Upload a BTC chart screenshot to get MA9/MA21 coaching.
          </div>
        )}

        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-700">Recent Analyses</h2>
          <HistoryList items={history.items} />
        </div>
      </section>
    </main>
  );
}
