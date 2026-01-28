import { getUserFromCookie } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
    const user = await getUserFromCookie();

    if (!user) redirect('/login');
    if (user.role !== 'admin') redirect('/');

    return (
        <main className="p-6">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p>Restricted area</p>
        </main>
    );
}