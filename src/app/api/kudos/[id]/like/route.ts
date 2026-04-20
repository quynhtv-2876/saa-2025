import { NextResponse } from 'next/server';
import { createClient } from '@/libs/supabase/server';
import type { LikeKudoResponse } from '@/types/kudo-api';

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: idParam } = await params;
  const kudoId = Number.parseInt(idParam, 10);
  if (!Number.isFinite(kudoId) || kudoId <= 0) {
    return NextResponse.json({ error: 'Invalid kudo id' }, { status: 400 });
  }

  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Check current like state
  const { data: existing, error: selectError } = await supabase
    .from('kudo_likes')
    .select('id')
    .eq('kudo_id', kudoId)
    .eq('user_id', user.id)
    .maybeSingle();

  if (selectError) {
    return NextResponse.json({ error: selectError.message }, { status: 500 });
  }

  let liked: boolean;
  if (existing) {
    const { error: deleteError } = await supabase
      .from('kudo_likes')
      .delete()
      .eq('id', existing.id);
    if (deleteError) {
      return NextResponse.json({ error: deleteError.message }, { status: 500 });
    }
    liked = false;
  } else {
    const { error: insertError } = await supabase
      .from('kudo_likes')
      .insert({ kudo_id: kudoId, user_id: user.id });
    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }
    liked = true;
  }

  const { count, error: countError } = await supabase
    .from('kudo_likes')
    .select('id', { count: 'exact', head: true })
    .eq('kudo_id', kudoId);

  if (countError) {
    return NextResponse.json({ error: countError.message }, { status: 500 });
  }

  const response: LikeKudoResponse = { liked, likeCount: count ?? 0 };
  return NextResponse.json(response);
}
