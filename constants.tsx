
import { Article, Category, ArticleStatus } from './types';

export const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Hội nghị thượng đỉnh toàn cầu đạt thỏa thuận lịch sử về hành động khí hậu',
    subtitle: 'Các nhà lãnh đạo thế giới đã cam kết thực hiện lộ trình mới đầy quyết liệt cho mục tiêu trung hòa carbon.',
    content: 'Tại hội nghị thượng đỉnh vừa diễn ra, các quốc gia đã đạt được một bước tiến quan trọng...',
    category: Category.World,
    author: {
      name: 'Sarah Jenkins',
      role: 'Phóng viên Chính trị cao cấp',
      avatar: 'https://picsum.photos/seed/sarah/100/100'
    },
    publishDate: '23/10/2023',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCg4MMwxvFaFrzzp0p5Svm7rMqkjqCouL2Nv86H8Yi5QYnCny_--T8JipXGYB1MxstzvznDbPAU_qaKo38HtfOoZvEiqzQGs-dx1YCSSB7mv8t5j9Yf8BbfXZoGFqHyaM67611meDwoA7tb34jNsPAFNO5mXPZ5yCDrthW54-JQR0B8faAf1RZdgqkbJz8wkoVniKmCkWump4MkvwB0WO-5CNchmBm0c1lHTVvK9Muvf7OD2RNDW3bg6j5A1pbOgvTHoVq3j-Xf0Uj3',
    readTime: '15 phút trước',
    status: ArticleStatus.Published,
    views: 15201
  },
  {
    id: '2',
    title: 'Tương lai của kiến trúc bền vững trong môi trường đô thị',
    subtitle: 'Kiến trúc bền vững không còn chỉ là xu hướng; đó là một sự cần thiết tất yếu.',
    content: 'Thách thức nằm ở việc cân bằng giữa sự phát triển này với trách nhiệm sinh thái...',
    category: Category.Architecture,
    author: {
      name: 'Sarah Jenkins',
      role: 'Biên tập viên thiết kế',
      avatar: 'https://picsum.photos/seed/sarah/100/100'
    },
    publishDate: '24/10/2023',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBg7xiwOOzYCO_QrSGDjqvpVb6BHlPiLJzkyANILAR442VHK-4Y0jF6iD_T_PNN1QlIJ1m6gTlokYnUbwTRwlJUMQEdtEdbG_gTkFndTS0sOR5_ubbyh-_7swC9Dm8T8Hc1itCKd9QWwQVGO8kh_BS-pcJ5FH69sPmEL2fls29X03gRNQx5-LUjKeuDSqVnDvskzJ7Q2FOx1YsHQGqsg3TiFyG5apuHxyz76blG-LqW3vsH1Um7PIOaZptw_Iz5pSZd2xP-6hSxiA5h',
    readTime: '8 phút đọc',
    status: ArticleStatus.Published,
    views: 8200
  },
  {
    id: '3',
    title: 'Các gã khổng lồ công nghệ công bố quy định AI mới',
    category: Category.Tech,
    author: { name: 'Mike Ross', role: 'BTV Công nghệ', avatar: 'https://picsum.photos/seed/mike/100/100' },
    publishDate: '25/10/2023',
    image: 'https://picsum.photos/seed/tech/400/300',
    readTime: '2 giờ trước',
    content: '',
    status: ArticleStatus.Pending,
    views: 4500
  },
  {
    id: '4',
    title: 'Thị trường nội địa chứng kiến đợt tăng trưởng bất ngờ',
    category: Category.Business,
    author: { name: 'John Doe', role: 'BTV Kinh tế', avatar: 'https://picsum.photos/seed/john/100/100' },
    publishDate: '25/10/2023',
    image: 'https://picsum.photos/seed/business/400/300',
    readTime: '4 giờ trước',
    content: '',
    status: ArticleStatus.Draft,
    views: 3100
  }
];
