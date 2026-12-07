import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';

export function settings() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
}

export async function database() {
  const jar = await cookies();
  const config = settings();
  if (!config) redirect('/login?error=setup');
  return createServerClient(config.url, config.key, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (items) => {
        try {
          for (const { name, value, options } of items) jar.set(name, value, options);
        } catch {
          // Server Components read cookies. Proxy refreshes them before rendering.
        }
      },
    },
  });
}

export const session = cache(async () => {
  const db = await database();
  const { data } = await db.auth.getClaims();
  const userId = data?.claims.sub;
  if (!userId) redirect('/login');
  const { data: profile, error } = await db.from('profiles')
    .select('id, display_name, job_title, department_id, role').eq('id', userId).maybeSingle();
  if (error || !profile) redirect('/login?error=profile');
  return { db, profile, email: data.claims.email };
});

export async function hrSession() {
  const active = await session();
  if (active.profile.role !== 'hr') redirect('/workspace');
  return active;
}
