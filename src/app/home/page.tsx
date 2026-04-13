import { redirect } from 'next/navigation';
import { createClient } from '@/libs/supabase/server';

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const handleSignOut = async () => {
    'use server';
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect('/login');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[var(--color-bg-dark)] font-[family-name:var(--font-montserrat)] text-white">
      <h1 className="text-3xl font-bold">Welcome to SAA 2025</h1>
      <p className="text-lg opacity-70">{user.email}</p>
      <form action={handleSignOut}>
        <button
          type="submit"
          className="rounded-lg bg-[var(--color-btn-login)] px-6 py-3 font-semibold text-[var(--color-text-dark)] transition-colors hover:bg-[var(--color-btn-login-hover)]"
        >
          Sign Out
        </button>
      </form>
    </div>
  );
}
