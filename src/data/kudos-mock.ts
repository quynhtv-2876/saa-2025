// ---------------------------------------------------------------------------
// Kudos – mock data (MVP)
// ---------------------------------------------------------------------------

export interface KudoPost {
  id: number;
  sender: { name: string; department: string; avatarUrl: string };
  recipients: { name: string; department: string; avatarUrl: string }[];
  content: string;
  category: string;
  categoryLabel: string;
  hashtags: string[];
  likeCount: number;
  isLiked: boolean;
  isHighlighted: boolean;
  visibility: 'public' | 'anonymous';
  createdAt: string;
}

export interface UserStats {
  kudosReceived: number;
  kudosSent: number;
  heartsReceived: number;
  secretBoxOpened: number;
  secretBoxPending: number;
}

export interface RecentGiftRecipient {
  name: string;
  department: string;
  avatarUrl: string;
}

// ---- Mock avatars (placeholder) ----
const avatar = (seed: string) =>
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;

// ---- Kudo posts ----
export const MOCK_KUDOS: KudoPost[] = [
  {
    id: 1,
    sender: { name: 'Nguyen Van A', department: 'Product', avatarUrl: avatar('nguyen-a') },
    recipients: [{ name: 'Tran Thi B', department: 'Engineering', avatarUrl: avatar('tran-b') }],
    content:
      'Cam on ban da ho tro minh hoan thanh du an dung han. Tinh than lam viec cua ban rat tuyet voi, luon san sang giup do dong nghiep bat cu luc nao!',
    category: 'idol_gio_tre',
    categoryLabel: 'IDOL GIO TRE',
    hashtags: ['Dedicated', 'Inspiring'],
    likeCount: 24,
    isLiked: false,
    isHighlighted: true,
    visibility: 'public',
    createdAt: '2025-12-20T10:30:00Z',
  },
  {
    id: 2,
    sender: { name: 'Le Minh C', department: 'Design', avatarUrl: avatar('le-c') },
    recipients: [{ name: 'Pham Duc D', department: 'QA', avatarUrl: avatar('pham-d') }],
    content:
      'Anh D la nguoi mentor tuyet voi nhat ma minh tung gap! Cam on anh da chi dan minh tu nhung ngay dau tien gia nhap cong ty.',
    category: 'mentor_tot_nhat',
    categoryLabel: 'MENTOR TOT NHAT',
    hashtags: ['Supportive', 'Leadership'],
    likeCount: 42,
    isLiked: true,
    isHighlighted: true,
    visibility: 'public',
    createdAt: '2025-12-19T14:00:00Z',
  },
  {
    id: 3,
    sender: { name: 'Hoang E', department: 'HR', avatarUrl: avatar('hoang-e') },
    recipients: [{ name: 'Vu Thi F', department: 'Marketing', avatarUrl: avatar('vu-f') }],
    content:
      'Chuc mung chi F da dat giai nhan vien xuat sac quy 4! Nhung dong gop cua chi cho team Marketing that su an tuong.',
    category: 'dong_gop_noi_bat',
    categoryLabel: 'DONG GOP NOI BAT',
    hashtags: ['Creative', 'Dedicated'],
    likeCount: 18,
    isLiked: false,
    isHighlighted: true,
    visibility: 'public',
    createdAt: '2025-12-18T09:15:00Z',
  },
  {
    id: 4,
    sender: { name: 'Do Van G', department: 'Engineering', avatarUrl: avatar('do-g') },
    recipients: [
      { name: 'Bui H', department: 'Engineering', avatarUrl: avatar('bui-h') },
      { name: 'Ngo I', department: 'Engineering', avatarUrl: avatar('ngo-i') },
    ],
    content:
      'Doi nhom cua chung ta da lam viec cuc ky hieu qua trong sprint vua roi. Release thanh cong ma khong co bug nao nghiem trong!',
    category: 'doi_nhom_xuat_sac',
    categoryLabel: 'DOI NHOM XUAT SAC',
    hashtags: ['Teamwork', 'Dedicated'],
    likeCount: 56,
    isLiked: true,
    isHighlighted: true,
    visibility: 'public',
    createdAt: '2025-12-17T16:45:00Z',
  },
  {
    id: 5,
    sender: { name: 'Tran Thi B', department: 'Engineering', avatarUrl: avatar('tran-b') },
    recipients: [{ name: 'Nguyen Van A', department: 'Product', avatarUrl: avatar('nguyen-a') }],
    content:
      'Cam on PM A da luon dong hanh cung team. Cach anh quan ly du an va giao tiep voi khach hang rat chuyen nghiep.',
    category: 'nguoi_truyen_cam_hung',
    categoryLabel: 'NGUOI TRUYEN CAM HUNG',
    hashtags: ['Inspiring', 'Leadership'],
    likeCount: 31,
    isLiked: false,
    isHighlighted: true,
    visibility: 'public',
    createdAt: '2025-12-16T11:00:00Z',
  },
  {
    id: 6,
    sender: { name: 'Pham Duc D', department: 'QA', avatarUrl: avatar('pham-d') },
    recipients: [{ name: 'Le Minh C', department: 'Design', avatarUrl: avatar('le-c') }],
    content:
      'Thiet ke UI/UX cua ban cho du an moi that su dep va than thien voi nguoi dung. Khach hang rat hai long!',
    category: 'tan_binh_xuat_sac',
    categoryLabel: 'TAN BINH XUAT SAC',
    hashtags: ['Creative', 'Inspiring'],
    likeCount: 15,
    isLiked: false,
    isHighlighted: false,
    visibility: 'public',
    createdAt: '2025-12-15T08:30:00Z',
  },
  {
    id: 7,
    sender: { name: 'Vu Thi F', department: 'Marketing', avatarUrl: avatar('vu-f') },
    recipients: [{ name: 'Hoang E', department: 'HR', avatarUrl: avatar('hoang-e') }],
    content:
      'Cam on chi E da to chuc team building tuyet voi! Moi nguoi deu rat vui va gan ket hon sau su kien.',
    category: 'general',
    categoryLabel: 'GENERAL',
    hashtags: ['Supportive', 'Teamwork'],
    likeCount: 28,
    isLiked: true,
    isHighlighted: false,
    visibility: 'public',
    createdAt: '2025-12-14T15:20:00Z',
  },
  {
    id: 8,
    sender: { name: 'Bui H', department: 'Engineering', avatarUrl: avatar('bui-h') },
    recipients: [{ name: 'Do Van G', department: 'Engineering', avatarUrl: avatar('do-g') }],
    content:
      'Anh G la mot tech lead rat gioi. Anh luon san sang review code va chia se kien thuc cho ca team.',
    category: 'mentor_tot_nhat',
    categoryLabel: 'MENTOR TOT NHAT',
    hashtags: ['Leadership', 'Dedicated'],
    likeCount: 37,
    isLiked: false,
    isHighlighted: false,
    visibility: 'public',
    createdAt: '2025-12-13T12:00:00Z',
  },
];

// ---- Highlighted kudos (subset) ----
export const MOCK_HIGHLIGHTED_KUDOS = MOCK_KUDOS.filter((k) => k.isHighlighted);

// ---- Stats ----
export const MOCK_USER_STATS: UserStats = {
  kudosReceived: 12,
  kudosSent: 8,
  heartsReceived: 45,
  secretBoxOpened: 3,
  secretBoxPending: 2,
};

// ---- Hashtags ----
export interface HashtagOption {
  id: number;
  name: string;
  slug: string;
}

export const MOCK_HASHTAGS_LIST: HashtagOption[] = [
  { id: 1, name: 'Dedicated', slug: 'dedicated' },
  { id: 2, name: 'Inspiring', slug: 'inspiring' },
  { id: 3, name: 'Creative', slug: 'creative' },
  { id: 4, name: 'Supportive', slug: 'supportive' },
  { id: 5, name: 'Leadership', slug: 'leadership' },
  { id: 6, name: 'Teamwork', slug: 'teamwork' },
];

export const MOCK_HASHTAGS = [
  'Dedicated',
  'Inspiring',
  'Creative',
  'Supportive',
  'Leadership',
  'Teamwork',
];

// ---- Departments ----
export const MOCK_DEPARTMENTS = [
  'Engineering',
  'Product',
  'Design',
  'QA',
  'HR',
  'Marketing',
  'Sales',
  'Finance',
];

// ---- Recent gift recipients ----
export const MOCK_RECENT_GIFT_RECIPIENTS: RecentGiftRecipient[] = [
  { name: 'Nguyen Van A', department: 'Product', avatarUrl: avatar('nguyen-a') },
  { name: 'Tran Thi B', department: 'Engineering', avatarUrl: avatar('tran-b') },
  { name: 'Le Minh C', department: 'Design', avatarUrl: avatar('le-c') },
  { name: 'Pham Duc D', department: 'QA', avatarUrl: avatar('pham-d') },
  { name: 'Hoang E', department: 'HR', avatarUrl: avatar('hoang-e') },
  { name: 'Vu Thi F', department: 'Marketing', avatarUrl: avatar('vu-f') },
  { name: 'Do Van G', department: 'Engineering', avatarUrl: avatar('do-g') },
  { name: 'Bui H', department: 'Engineering', avatarUrl: avatar('bui-h') },
  { name: 'Ngo I', department: 'Engineering', avatarUrl: avatar('ngo-i') },
  { name: 'Dang K', department: 'Sales', avatarUrl: avatar('dang-k') },
];

// ---- Spotlight names (word-cloud style) ----
export const MOCK_SPOTLIGHT_NAMES = [
  'Nguyen Van A',
  'Tran Thi B',
  'Le Minh C',
  'Pham Duc D',
  'Hoang E',
  'Vu Thi F',
  'Do Van G',
  'Bui H',
  'Ngo I',
  'Dang K',
  'Trinh L',
  'Cao M',
  'Ly N',
  'Duong O',
  'Ma P',
  'Ha Q',
  'Vo R',
  'Truong S',
  'Dinh T',
  'Luong U',
];

export const MOCK_TOTAL_KUDOS_COUNT = 388;

// ---- Mock profiles for recipient search ----
export interface MockProfile {
  id: string;
  fullName: string;
  department: string;
  avatarUrl: string;
}

export const MOCK_PROFILES: MockProfile[] = [
  { id: '1', fullName: 'Nguyen Van A', department: 'Product', avatarUrl: avatar('nguyen-a') },
  { id: '2', fullName: 'Tran Thi B', department: 'Engineering', avatarUrl: avatar('tran-b') },
  { id: '3', fullName: 'Le Minh C', department: 'Design', avatarUrl: avatar('le-c') },
  { id: '4', fullName: 'Pham Duc D', department: 'QA', avatarUrl: avatar('pham-d') },
  { id: '5', fullName: 'Hoang E', department: 'HR', avatarUrl: avatar('hoang-e') },
  { id: '6', fullName: 'Vu Thi F', department: 'Marketing', avatarUrl: avatar('vu-f') },
  { id: '7', fullName: 'Do Van G', department: 'Engineering', avatarUrl: avatar('do-g') },
  { id: '8', fullName: 'Bui H', department: 'Engineering', avatarUrl: avatar('bui-h') },
  { id: '9', fullName: 'Ngo I', department: 'Engineering', avatarUrl: avatar('ngo-i') },
  { id: '10', fullName: 'Dang K', department: 'Sales', avatarUrl: avatar('dang-k') },
];
