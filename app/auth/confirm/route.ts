import type { NextRequest } from 'next/server';
import { database } from '@/lib/supabase';

function confirmationRedirect(location: '/workspace' | '/login?error=confirmation') {
  // Resolve the destination against the browser's origin, keeping its session cookie usable.
  return new Response(null, { status: 307, headers: { Location: location } });
}

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token_hash');
  if (token && request.nextUrl.searchParams.get('type') === 'email') {
    const db = await database();
    const { error } = await db.auth.verifyOtp({ type: 'email', token_hash: token });
    if (!error) return confirmationRedirect('/workspace');
  }
  return confirmationRedirect('/login?error=confirmation');
}
