import React from 'react';
import type { HistoryResponse } from '@/lib/schemas/api';

export function HistoryList({ items }: HistoryResponse) {
  if (items.length === 0) {
    return <p className="text-sm text-slate-500">No recent analyses yet.</p>;
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.id} className="rounded-md border border-slate-200 bg-white p-3 text-sm">
          <p className="font-semibold text-slate-900">
            {item.bias} ({item.confidence})
          </p>
          <p className="text-slate-700">{item.setupSummary}</p>
          <p className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</p>
        </li>
      ))}
    </ul>
  );
}
