import { NextResponse } from 'next/server';
import { listHistory } from '@/lib/db/history-repo';
import { historyResponseSchema } from '@/lib/schemas/api';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limitRaw = searchParams.get('limit');
  const limit = Math.max(1, Math.min(100, Number(limitRaw ?? '20')));

  const payload = {
    items: listHistory(Number.isFinite(limit) ? limit : 20),
  };

  return NextResponse.json(historyResponseSchema.parse(payload));
}
