
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_ARTICLES } from '../constants';
import { Category } from '../types';

const Home: React.FC = () => {
  const featured = MOCK_ARTICLES[0];
  const latest = MOCK_ARTICLES.slice(1, 4);

  return (
    <main className="max-w-[1200px] mx-auto px-4 lg:px-8 py-8">
      {/* Hero Section */}
      <section className="mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          <Link to={`/article/${featured.id}`} className="lg:w-3/5 group overflow-hidden rounded-3xl shadow-2xl">
            <img 
              src={featured.image} 
              alt={featured.title} 
              className="w-full h-[400px] lg:h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </Link>
          <div className="lg:w-2/5 flex flex-col justify-center gap-4">
            <span className="bg-primary/10 text-primary px-3 py-1 text-xs font-bold uppercase w-fit rounded-full">Tin tiêu điểm</span>
            <Link to={`/article/${featured.id}`}>
              <h2 className="text-4xl lg:text-5xl font-black leading-tight hover:text-primary transition-colors decoration-primary/30 underline-offset-4 hover:underline">
                {featured.title}
              </h2>
            </Link>
            <p className="text-lg text-gray-500 dark:text-zinc-400 leading-relaxed font-serif">
              {featured.subtitle}
            </p>
            <div className="flex items-center gap-3 pt-6 border-t border-gray-100 dark:border-zinc-800 mt-2">
              <img src={featured.author.avatar} className="w-12 h-12 rounded-full ring-2 ring-primary/20 p-0.5" alt={featured.author.name} />
              <div>
                <p className="font-bold text-sm">{featured.author.name}</p>
                <p className="text-xs text-gray-400 font-medium">{featured.author.role} • {featured.readTime}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Latest News */}
        <div className="lg:col-span-8">
          <div className="flex justify-between items-end mb-8 border-b border-gray-100 dark:border-zinc-800 pb-4">
            <h3 className="text-2xl font-black flex items-center gap-2">
              <span className="w-2 h-8 bg-primary rounded-full"></span>
              Tin mới nhất
            </h3>
            <a href="#" className="text-sm font-bold text-primary hover:underline transition-all">Tất cả bài viết</a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latest.map(item => (
              <Link to={`/article/${item.id}`} key={item.id} className="group flex flex-col gap-3">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 dark:bg-zinc-800 shadow-md">
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-black text-primary uppercase tracking-wider">{item.category}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span className="text-[10px] text-gray-400 font-bold">{item.readTime}</span>
                  </div>
                  <h4 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>

          {/* Secondary Sections */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-lg font-black uppercase border-b-2 border-primary pb-2 mb-8 flex justify-between items-center">
                Thể thao
                <span className="material-symbols-outlined text-primary">sports_soccer</span>
              </h3>
              <div className="space-y-8">
                {[1, 2].map(i => (
                  <div key={i} className="flex gap-4 group cursor-pointer animate-in fade-in duration-500">
                    <img src={`https://picsum.photos/seed/sports${i}/300/300`} className="w-24 h-24 rounded-2xl object-cover shadow-sm ring-1 ring-black/5" alt="sports" />
                    <div>
                      <h4 className="font-bold leading-snug group-hover:text-primary transition-colors">V-League 2023: Cuộc đua vô địch nóng bỏng giữa các CLB top đầu</h4>
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2 font-serif italic">Những diễn biến bất ngờ trên sân cỏ đang khiến người hâm mộ đứng ngồi không yên...</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-black uppercase border-b-2 border-primary pb-2 mb-8 flex justify-between items-center">
                Công nghệ
                <span className="material-symbols-outlined text-primary">devices</span>
              </h3>
              <div className="space-y-8">
                {[1, 2].map(i => (
                  <div key={i} className="flex gap-4 group cursor-pointer animate-in fade-in duration-500">
                    <img src={`https://picsum.photos/seed/tech${i}/300/300`} className="w-24 h-24 rounded-2xl object-cover shadow-sm ring-1 ring-black/5" alt="tech" />
                    <div>
                      <h4 className="font-bold leading-snug group-hover:text-primary transition-colors">Việt Nam bứt phá trong cuộc đua chip bán dẫn toàn cầu</h4>
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2 font-serif italic">Nhiều gã khổng lồ công nghệ đang nhắm đến Việt Nam như một cứ điểm sản xuất chiến lược mới...</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Sidebar */}
        <aside className="lg:col-span-4 space-y-12">
          <div className="bg-white dark:bg-zinc-900/50 p-8 rounded-[2rem] border border-gray-100 dark:border-zinc-800 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
            <h3 className="text-xl font-black flex items-center gap-2 mb-8 relative">
              <span className="material-symbols-outlined text-primary animate-pulse">trending_up</span>
              Xu hướng hiện nay
            </h3>
            <div className="space-y-8 relative">
              {[
                "Quy hoạch TP.HCM đến năm 2040: Những điểm mới cần biết",
                "Thị trường bất động sản bắt đầu có dấu hiệu tan băng",
                "Chuyển đổi số: Chìa khóa cho các doanh nghiệp vừa và nhỏ",
                "Cà phê Việt Nam chinh phục các thị trường khó tính nhất",
                "Startup Việt gọi vốn thành công 50 triệu USD trong vòng Series B"
              ].map((text, i) => (
                <a key={i} className="flex gap-5 items-baseline group/item" href="#">
                  <span className="text-4xl font-black text-primary/10 group-hover/item:text-primary transition-colors duration-300">{(i+1).toString().padStart(2, '0')}</span>
                  <div>
                    <h4 className="font-bold leading-tight group-hover/item:text-primary transition-colors">{text}</h4>
                    <span className="text-[10px] font-black text-gray-400 mt-2 block uppercase tracking-widest">Kinh tế • 12k lượt đọc</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="bg-primary p-10 rounded-[2.5rem] text-center text-white shadow-2xl shadow-primary/30 relative overflow-hidden">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)]"></div>
            <span className="material-symbols-outlined !text-[56px] mb-6 relative">mark_email_unread</span>
            <h3 className="text-2xl font-black mb-3 relative">Đừng bỏ lỡ tin tức!</h3>
            <p className="text-white/80 mb-8 text-sm font-medium relative leading-relaxed">Đăng ký nhận bản tin hàng ngày từ các chuyên gia hàng đầu của chúng tôi.</p>
            <div className="relative">
              <input className="w-full h-14 px-6 rounded-2xl border-none text-zinc-900 mb-4 text-sm focus:ring-2 focus:ring-white/50 shadow-inner" placeholder="Nhập email của bạn..." />
              <button className="w-full bg-zinc-900 text-white font-black h-14 rounded-2xl hover:bg-black transition-all shadow-lg active:scale-95">Đăng ký miễn phí</button>
            </div>
            <p className="text-[10px] mt-4 text-white/50 font-bold uppercase tracking-widest relative">Hủy đăng ký bất cứ lúc nào</p>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Home;
