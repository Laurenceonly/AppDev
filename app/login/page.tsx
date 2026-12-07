import { AuthForm } from '@/components/auth-form';
import type { PageQuery } from '@/components/ui';

export const metadata = { title: 'Sign in' };

export default async function Login({ searchParams }: { searchParams: PageQuery }) {
  return <AuthForm query={await searchParams} />;
}
