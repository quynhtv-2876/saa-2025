export interface Award {
  slug: string;
  title: string;
  description: string;
  imageSrc: string;
  nameImageSrc: string;
  fullDescription: string;
  quantity: string;
  unit: string;
  prizeValue: string;
  prizeNote: string;
  prizeValue2?: string;
  prizeNote2?: string;
}

export const AWARDS: Award[] = [
  {
    slug: 'top-talent',
    title: 'Top Talent',
    description:
      'Vinh danh những cá nhân xuất sắc nhất, thể hiện tài năng vượt trội và đóng góp nổi bật cho tổ chức.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-top-talent.png',
    fullDescription:
      'Top Talent là giải thưởng cao quý dành cho những cá nhân xuất sắc nhất tại Sun*, những người đã thể hiện tài năng vượt trội và có đóng góp nổi bật cho tổ chức trong suốt năm qua. Giải thưởng vinh danh những nhân tài đã không ngừng nỗ lực, sáng tạo và mang lại giá trị thiết thực cho công ty, đồng nghiệp và khách hàng. Đây là sự ghi nhận xứng đáng cho những cá nhân luôn tiên phong, dám nghĩ dám làm và truyền cảm hứng cho cộng đồng Sun*.',
    quantity: '10',
    unit: 'Đơn vị',
    prizeValue: '7.000.000 VNĐ',
    prizeNote: 'cho mỗi giải thưởng',
  },
  {
    slug: 'top-project',
    title: 'Top Project',
    description:
      'Giải thưởng dành cho dự án tiêu biểu nhất, mang lại giá trị vượt trội và tạo ảnh hưởng tích cực.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-top-project.png',
    fullDescription:
      'Top Project vinh danh những dự án tiêu biểu nhất trong năm, những dự án đã mang lại giá trị vượt trội cho khách hàng và tạo ảnh hưởng tích cực trong toàn tổ chức. Giải thưởng ghi nhận sự phối hợp xuất sắc của cả tập thể, từ khâu lên kế hoạch, triển khai đến hoàn thành dự án. Các dự án được đề cử phải chứng minh được hiệu quả về chất lượng, tiến độ và sự hài lòng của khách hàng.',
    quantity: '02',
    unit: 'Tập thể',
    prizeValue: '15.000.000 VNĐ',
    prizeNote: 'cho mỗi giải thưởng',
  },
  {
    slug: 'top-project-leader',
    title: 'Top Project Leader',
    description:
      'Tôn vinh những nhà lãnh đạo dự án xuất sắc, dẫn dắt đội ngũ đạt được thành tích nổi bật.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-top-project-leader.png',
    fullDescription:
      'Top Project Leader tôn vinh những nhà lãnh đạo dự án xuất sắc nhất, những người đã dẫn dắt đội ngũ vượt qua thử thách và đạt được thành tích nổi bật. Giải thưởng đánh giá cao khả năng quản lý, tầm nhìn chiến lược và năng lực truyền cảm hứng của người lãnh đạo. Các ứng viên được đề cử là những người đã chứng minh khả năng điều phối nguồn lực, giải quyết vấn đề và đưa dự án đến thành công.',
    quantity: '03',
    unit: 'Cá nhân',
    prizeValue: '7.000.000 VNĐ',
    prizeNote: 'cho mỗi giải thưởng',
  },
  {
    slug: 'best-manager',
    title: 'Best Manager',
    description:
      'Giải thưởng dành cho nhà quản lý tốt nhất, truyền cảm hứng và phát triển đội ngũ vượt bậc.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-best-manager.png',
    fullDescription:
      'Best Manager là giải thưởng dành cho nhà quản lý xuất sắc nhất, người đã truyền cảm hứng và phát triển đội ngũ vượt bậc trong năm qua. Giải thưởng ghi nhận những nhà quản lý có khả năng xây dựng văn hóa đội nhóm tích cực, tạo môi trường làm việc hiệu quả và phát huy tối đa tiềm năng của từng thành viên. Đây là sự tôn vinh cho những người luôn đặt sự phát triển của đội ngũ lên hàng đầu.',
    quantity: '01',
    unit: 'Cá nhân',
    prizeValue: '10.000.000 VNĐ',
    prizeNote: 'cho mỗi giải thưởng',
  },
  {
    slug: 'signature-2025-creator',
    title: 'Signature 2025 Creator',
    description:
      'Vinh danh người sáng tạo Signature 2025, mang đến những ý tưởng đột phá và độc đáo.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-signature-2025.png',
    fullDescription:
      'Signature 2025 Creator vinh danh những cá nhân hoặc tập thể đã mang đến những ý tưởng đột phá và sáng tạo độc đáo, góp phần định hình bản sắc của Sun* trong năm 2025. Giải thưởng tìm kiếm những tác phẩm, sản phẩm hoặc sáng kiến mang dấu ấn riêng, thể hiện tinh thần đổi mới và khát vọng vươn xa. Đây là cơ hội để tôn vinh sự sáng tạo không giới hạn của cộng đồng Sun*.',
    quantity: '01',
    unit: 'Cá nhân/Tập thể',
    prizeValue: '5.000.000 VNĐ',
    prizeNote: 'cho cá nhân',
    prizeValue2: '8.000.000 VNĐ',
    prizeNote2: 'cho tập thể',
  },
  {
    slug: 'mvp',
    title: 'MVP',
    description:
      'Giải thưởng Most Valuable Player, dành cho cá nhân có đóng góp giá trị nhất trong năm.',
    imageSrc: '/assets/home/award-bg.png',
    nameImageSrc: '/assets/home/award-mvp.png',
    fullDescription:
      'MVP - Most Valuable Player là giải thưởng danh giá nhất dành cho cá nhân có đóng góp giá trị nhất trong năm. Giải thưởng vinh danh người đã tạo ra ảnh hưởng lớn nhất đến sự phát triển của Sun*, không chỉ về mặt chuyên môn mà còn về tinh thần, văn hóa và sự đổi mới. MVP là biểu tượng của sự cống hiến xuất sắc, là tấm gương sáng truyền cảm hứng cho toàn bộ tổ chức.',
    quantity: '01',
    unit: '',
    prizeValue: '15.000.000 VNĐ',
    prizeNote: 'cho mỗi giải thưởng',
  },
];
