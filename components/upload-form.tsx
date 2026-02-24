'use client';

import React from 'react';
import { useState } from 'react';
import type { AnalyzeResponse } from '@/lib/schemas/api';

type Timeframe = '1m' | '5m' | '15m';

export function UploadForm({
  onResult,
  onError,
}: {
  onResult: (result: AnalyzeResponse) => void;
  onError: (message: string) => void;
}) {
  const [timeframe, setTimeframe] = useState<Timeframe>('5m');
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      onError('Please upload a BTC chart screenshot first.');
      return;
    }

    setIsLoading(true);
    onError('');

    try {
      const body = new FormData();
      body.append('timeframe', timeframe);
      body.append('screenshot', file);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body,
      });

      const payload = await response.json();

      if (!response.ok) {
        onError(payload.message ?? 'Analysis failed.');
        return;
      }

      onResult(payload as AnalyzeResponse);
    } catch {
      onError('Could not reach local analysis API.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <label className="block text-sm font-medium text-slate-700" htmlFor="chart-upload">
        BTC chart screenshot
      </label>
      <input
        id="chart-upload"
        accept="image/png,image/jpeg,image/webp"
        className="w-full rounded-md border border-slate-300 p-2 text-sm"
        onChange={(event) => setFile(event.target.files?.[0] ?? null)}
        type="file"
      />

      <label className="block text-sm font-medium text-slate-700" htmlFor="timeframe">
        Timeframe
      </label>
      <select
        id="timeframe"
        className="w-full rounded-md border border-slate-300 p-2 text-sm"
        onChange={(event) => setTimeframe(event.target.value as Timeframe)}
        value={timeframe}
      >
        <option value="1m">1m</option>
        <option value="5m">5m</option>
        <option value="15m">15m</option>
      </select>

      <button
        className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-500"
        disabled={isLoading}
        type="submit"
      >
        {isLoading ? 'Analyzing...' : 'Analyze Chart'}
      </button>
    </form>
  );
}
