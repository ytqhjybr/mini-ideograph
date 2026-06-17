import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Временно пропускаем все запросы без аутентификации
  return NextResponse.next();
}

export const config = {
  matcher: [], // пустой список — middleware не применяется
};