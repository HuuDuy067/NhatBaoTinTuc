
export enum Category {
  World = 'Thế giới',
  Politics = 'Chính trị',
  Business = 'Kinh doanh',
  Tech = 'Công nghệ',
  Science = 'Khoa học',
  Health = 'Sức khỏe',
  Sports = 'Thể thao',
  Architecture = 'Kiến trúc',
}

export enum ArticleStatus {
  Published = 'Đã xuất bản',
  Pending = 'Đang chờ',
  Draft = 'Bản nháp',
}

export interface Author {
  name: string;
  role: string;
  avatar: string;
}

export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  category: Category;
  author: Author;
  publishDate: string;
  image: string;
  readTime: string;
  status: ArticleStatus;
  views?: number;
}
