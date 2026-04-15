import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/libs/supabase/server';

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  // Verify auth
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { recipientId, content, hashtags, visibility } = body as {
    recipientId: string;
    content: string;
    hashtags: number[];
    visibility: 'public' | 'anonymous';
  };

  // Validate required fields
  if (!recipientId || !content?.trim() || !hashtags?.length) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  // 1. Insert kudo
  const { data: kudo, error: kudoError } = await supabase
    .from('kudos')
    .insert({
      sender_id: user.id,
      content,
      visibility,
    })
    .select('id')
    .single();

  if (kudoError) {
    return NextResponse.json({ error: kudoError.message }, { status: 500 });
  }

  // 2. Insert recipient
  const { error: recipientError } = await supabase
    .from('kudo_recipients')
    .insert({
      kudo_id: kudo.id,
      recipient_id: recipientId,
    });

  if (recipientError) {
    return NextResponse.json({ error: recipientError.message }, { status: 500 });
  }

  // 3. Insert hashtags
  const hashtagRows = hashtags.map((hashtagId: number) => ({
    kudo_id: kudo.id,
    hashtag_id: hashtagId,
  }));

  const { error: hashtagError } = await supabase
    .from('kudo_hashtags')
    .insert(hashtagRows);

  if (hashtagError) {
    return NextResponse.json({ error: hashtagError.message }, { status: 500 });
  }

  return NextResponse.json({ id: kudo.id }, { status: 201 });
}
