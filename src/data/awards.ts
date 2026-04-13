export interface Award {
  slug: string;
  title: string;
  description: string;
  imageSrc: string;
  nameImageSrc: string;
}

export const AWARDS: Award[] = [
  {
    slug: 'top-talent',
    title: 'Top Talent',
    description:
      'Vinh danh những cá nhân xuất sắc nhất, thể hiện tài năng vượt trội và đóng góp nổi bật cho tổ chức.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-top-talent.png',
  },
  {
    slug: 'top-project',
    title: 'Top Project',
    description:
      'Giải thưởng dành cho dự án tiêu biểu nhất, mang lại giá trị vượt trội và tạo ảnh hưởng tích cực.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-top-project.png',
  },
  {
    slug: 'top-project-leader',
    title: 'Top Project Leader',
    description:
      'Tôn vinh những nhà lãnh đạo dự án xuất sắc, dẫn dắt đội ngũ đạt được thành tích nổi bật.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-top-project-leader.png',
  },
  {
    slug: 'best-manager',
    title: 'Best Manager',
    description:
      'Giải thưởng dành cho nhà quản lý tốt nhất, truyền cảm hứng và phát triển đội ngũ vượt bậc.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-best-manager.png',
  },
  {
    slug: 'signature-2025-creator',
    title: 'Signature 2025 Creator',
    description:
      'Vinh danh người sáng tạo Signature 2025, mang đến những ý tưởng đột phá và độc đáo.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-signature-2025.png',
  },
  {
    slug: 'mvp',
    title: 'MVP',
    description:
      'Giải thưởng Most Valuable Player, dành cho cá nhân có đóng góp giá trị nhất trong năm.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-mvp.png',
  },
];
