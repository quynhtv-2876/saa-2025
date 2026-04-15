import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/libs/supabase/server';

export async function GET(request: NextRequest) {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const q = request.nextUrl.searchParams.get('q') ?? '';

  let query = supabase
    .from('profiles')
    .select('id, full_name, avatar_url, departments(name)')
    .neq('id', user.id) // Exclude self
    .is('deleted_at', null)
    .limit(10);

  if (q.trim()) {
    query = query.ilike('full_name', `%${q.trim()}%`);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const profiles = (data ?? []).map((p) => ({
    id: p.id,
    fullName: p.full_name,
    avatarUrl: p.avatar_url,
    department: (p.departments as unknown as { name: string } | null)?.name ?? '',
  }));

  return NextResponse.json(profiles);
}
