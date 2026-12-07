import { AuthForm } from '@/components/auth-form';
import type { PageQuery } from '@/components/ui';

export const metadata = { title: 'Create account' };

export default async function Signup({ searchParams }: { searchParams: PageQuery }) {
  return <AuthForm signup query={await searchParams} />;
}
