import { createClient } from '@/libs/supabase/server';
import type { KudoPost, UserStats, RecentGiftRecipient } from '@/data/kudos-mock';

interface KudoDetailRow {
  id: number;
  content: string;
  category: string;
  visibility: string;
  is_highlighted: boolean;
  created_at: string;
  sender_id: string;
  sender_name: string;
  sender_avatar: string | null;
  sender_department: string | null;
  recipients: Array<{
    id: string;
    full_name: string;
    avatar_url: string | null;
    department: string | null;
  }>;
  hashtags: Array<{ id: number; name: string; slug: string }>;
  like_count: number;
}

const DEFAULT_AVATAR = (seed: string) =>
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}`;

const CATEGORY_LABELS: Record<string, string> = {
  general: 'GENERAL',
  idol_gio_tre: 'IDOL GIO TRE',
  nguoi_truyen_cam_hung: 'NGUOI TRUYEN CAM HUNG',
  tan_binh_xuat_sac: 'TAN BINH XUAT SAC',
  mentor_tot_nhat: 'MENTOR TOT NHAT',
  doi_nhom_xuat_sac: 'DOI NHOM XUAT SAC',
  dong_gop_noi_bat: 'DONG GOP NOI BAT',
};

function toKudoPost(row: KudoDetailRow, likedIds: Set<number>): KudoPost {
  const isAnonymous = row.visibility === 'anonymous';
  return {
    id: row.id,
    sender: isAnonymous
      ? { name: '', department: '', avatarUrl: '' }
      : {
          name: row.sender_name || 'Unknown',
          department: row.sender_department ?? '',
          avatarUrl: row.sender_avatar ?? DEFAULT_AVATAR(row.sender_id),
        },
    recipients: row.recipients.map((r) => ({
      name: r.full_name || 'Unknown',
      department: r.department ?? '',
      avatarUrl: r.avatar_url ?? DEFAULT_AVATAR(r.id),
    })),
    content: row.content,
    category: row.category,
    categoryLabel: CATEGORY_LABELS[row.category] ?? row.category.toUpperCase(),
    hashtags: row.hashtags.map((h) => h.name),
    likeCount: row.like_count,
    isLiked: likedIds.has(row.id),
    isHighlighted: row.is_highlighted,
    visibility: isAnonymous ? 'anonymous' : 'public',
    createdAt: row.created_at,
  };
}

export async function fetchKudos(limit = 50): Promise<KudoPost[]> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('kudo_with_details')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error || !data) return [];

  const likedIds = new Set<number>();
  if (user) {
    const { data: likes } = await supabase
      .from('kudo_likes')
      .select('kudo_id')
      .eq('user_id', user.id);
    for (const like of likes ?? []) likedIds.add(like.kudo_id);
  }

  return (data as KudoDetailRow[]).map((row) => toKudoPost(row, likedIds));
}

export async function fetchUserStats(): Promise<UserStats> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { kudosReceived: 0, kudosSent: 0, heartsReceived: 0, secretBoxOpened: 0, secretBoxPending: 0 };
  }

  const { data } = await supabase
    .from('kudo_stats')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle();

  return {
    kudosReceived: data?.kudos_received ?? 0,
    kudosSent: data?.kudos_sent ?? 0,
    heartsReceived: data?.hearts_received ?? 0,
    secretBoxOpened: data?.secret_boxes_opened ?? 0,
    secretBoxPending: data?.secret_boxes_pending ?? 0,
  };
}

export async function fetchHashtagNames(): Promise<string[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('hashtags')
    .select('name')
    .is('deleted_at', null)
    .order('name');
  return (data ?? []).map((h) => h.name);
}

export async function fetchDepartmentNames(): Promise<string[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('departments')
    .select('name')
    .is('deleted_at', null)
    .order('name');
  return (data ?? []).map((d) => d.name);
}

export async function fetchRecentGiftRecipients(limit = 10): Promise<RecentGiftRecipient[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('kudo_recipients')
    .select('created_at, profiles!kudo_recipients_recipient_id_fkey(id, full_name, avatar_url, departments(name))')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (!data) return [];
  const rows = data as unknown as Array<{
    profiles: { id: string; full_name: string; avatar_url: string | null; departments: { name: string } | { name: string }[] | null } | Array<{ id: string; full_name: string; avatar_url: string | null; departments: { name: string } | { name: string }[] | null }> | null;
  }>;
  const seen = new Set<string>();
  const result: RecentGiftRecipient[] = [];
  for (const row of rows) {
    const p = Array.isArray(row.profiles) ? row.profiles[0] : row.profiles;
    if (!p || seen.has(p.id)) continue;
    seen.add(p.id);
    const dept = Array.isArray(p.departments) ? p.departments[0]?.name : p.departments?.name;
    result.push({
      name: p.full_name || 'Unknown',
      department: dept ?? '',
      avatarUrl: p.avatar_url ?? DEFAULT_AVATAR(p.id),
    });
  }
  return result;
}

export async function fetchTotalKudosCount(): Promise<number> {
  const supabase = await createClient();
  const { count } = await supabase
    .from('kudos')
    .select('id', { count: 'exact', head: true })
    .is('deleted_at', null);
  return count ?? 0;
}

export async function fetchSpotlightNames(limit = 20): Promise<string[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('profiles')
    .select('full_name')
    .is('deleted_at', null)
    .limit(limit);
  return (data ?? []).map((p) => p.full_name).filter((n): n is string => Boolean(n));
}
