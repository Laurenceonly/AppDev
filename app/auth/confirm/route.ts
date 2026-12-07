import { NextRequest, NextResponse } from 'next/server';
import { database } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token_hash');
  if (token && request.nextUrl.searchParams.get('type') === 'email') {
    const db = await database();
    const { error } = await db.auth.verifyOtp({ type: 'email', token_hash: token });
    if (!error) return NextResponse.redirect(new URL('/workspace', request.url));
  }
  return NextResponse.redirect(new URL('/login?error=confirmation', request.url));
}
