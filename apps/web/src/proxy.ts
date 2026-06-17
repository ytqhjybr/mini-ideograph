import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function proxy(request: NextRequest) {
  // Временно пропускаем все запросы
  return NextResponse.next();
}