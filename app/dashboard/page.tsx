import { getUserFromCookie } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const user = await getUserFromCookie();
  if (!user) redirect('/login');

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Welcome! Your userId: {user.userId}</p>
    </main>
  );
}
