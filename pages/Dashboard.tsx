
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_ARTICLES } from '../constants';
import { ArticleStatus } from '../types';

const Dashboard: React.FC = () => {
  return (
    <div className="h-screen flex bg-gray-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col shrink-0">
        <div className="p-6 border-b border-gray-200 dark:border-zinc-800 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">newsmode</span>
          <span className="text-xl font-black">NewsCMS</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <div className="px-2 py-2 text-[10px] font-black uppercase text-gray-400 tracking-widest">Menu</div>
          <Link to="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-primary/10 text-primary font-bold">
            <span className="material-symbols-outlined fill text-[20px]">dashboard</span> Tổng quan
          </Link>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800">
            <span className="material-symbols-outlined text-[20px]">article</span> Bài viết của tôi
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800">
            <span className="material-symbols-outlined text-[20px]">photo_library</span> Thư viện media
          </a>
          <div className="px-2 py-2 mt-6 text-[10px] font-black uppercase text-gray-400 tracking-widest">Quản lý</div>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800">
            <span className="material-symbols-outlined text-[20px]">group</span> Người dùng
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800">
            <span className="material-symbols-outlined text-[20px]">settings</span> Cài đặt
          </a>
        </nav>
        <div className="p-4 border-t border-gray-200 dark:border-zinc-800">
          <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-bold text-gray-500 hover:text-primary">
            <span className="material-symbols-outlined text-[18px]">open_in_new</span> Xem trang chủ
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 px-10 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black">Bảng điều khiển biên tập</h1>
            <p className="text-sm text-gray-400 font-medium">Quản lý nội dung, theo dõi hiệu suất và phối hợp cùng đội ngũ.</p>
          </div>
          <Link to="/editor" className="bg-primary text-white font-black px-6 py-2.5 rounded-xl flex items-center gap-2 hover:bg-red-600 shadow-lg shadow-primary/20 transition-all">
            <span className="material-symbols-outlined">add</span> Bài viết mới
          </Link>
        </header>

        <div className="flex-1 overflow-y-auto p-10">
          <div className="flex flex-col xl:flex-row gap-10">
            {/* Table Area */}
            <div className="flex-1 space-y-8">
              {/* Toolbar */}
              <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-gray-200 dark:border-zinc-800 flex flex-wrap gap-4 items-center">
                <div className="flex-1 relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                  <input className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-zinc-800 border-none rounded-xl text-sm" placeholder="Tìm kiếm bài viết, tác giả..." />
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-gray-50 dark:bg-zinc-800 rounded-xl text-xs font-bold flex items-center gap-2">Trạng thái: Tất cả <span className="material-symbols-outlined text-[16px]">expand_more</span></button>
                  <button className="px-4 py-2 bg-gray-50 dark:bg-zinc-800 rounded-xl text-xs font-bold flex items-center gap-2">Danh mục <span className="material-symbols-outlined text-[16px]">expand_more</span></button>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800 overflow-hidden shadow-sm">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 dark:bg-zinc-800/50 text-[10px] font-black uppercase text-gray-400">
                    <tr>
                      <th className="px-6 py-4">Tiêu đề</th>
                      <th className="px-6 py-4">Tác giả</th>
                      <th className="px-6 py-4">Danh mục</th>
                      <th className="px-6 py-4">Chỉnh sửa cuối</th>
                      <th className="px-6 py-4">Trạng thái</th>
                      <th className="px-6 py-4 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                    {MOCK_ARTICLES.map(article => (
                      <tr key={article.id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors">
                        <td className="px-6 py-5">
                          <p className="font-bold text-sm hover:text-primary transition-colors cursor-pointer">{article.title}</p>
                          <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-widest">{article.id}</p>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <img src={article.author.avatar} className="w-6 h-6 rounded-full" />
                            <span className="text-sm">{article.author.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                            article.category === 'Chính trị' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                            article.category === 'Công nghệ' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                            'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                          }`}>
                            {article.category}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-xs text-gray-400">{article.publishDate}</td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${
                              article.status === ArticleStatus.Published ? 'bg-emerald-500' :
                              article.status === ArticleStatus.Pending ? 'bg-amber-500' : 'bg-gray-400'
                            }`}></span>
                            <span className={`text-xs font-bold ${
                               article.status === ArticleStatus.Published ? 'text-emerald-600' :
                               article.status === ArticleStatus.Pending ? 'text-amber-600' : 'text-gray-500'
                            }`}>{article.status}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <Link to={`/editor/${article.id}`} className="text-gray-400 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-[20px]">edit</span>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="p-4 border-t border-gray-100 dark:border-zinc-800 flex justify-between items-center text-xs font-bold text-gray-400">
                  <span>Hiển thị 1-5 trên 48 bài viết</span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 hover:bg-gray-100">Trước</button>
                    <button className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 hover:bg-gray-100">Sau</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Sidebar */}
            <aside className="w-full xl:w-80 space-y-6">
              <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest">Thống kê nhanh</h3>
              
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <p className="text-xs font-bold text-gray-400 uppercase">Lượt xem trang</p>
                  <span className="bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full text-[10px] font-black">+12%</span>
                </div>
                <p className="text-4xl font-black mb-4">45,201</p>
                <div className="h-12 w-full flex items-end gap-1">
                  {[40, 60, 45, 70, 55, 85, 65, 95].map((h, i) => (
                    <div key={i} className="flex-1 bg-primary/20 rounded-t" style={{height: `${h}%`}}></div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm">
                <p className="text-xs font-bold text-gray-400 uppercase mb-4">Thời gian đọc trung bình</p>
                <p className="text-3xl font-black">4m 12s</p>
                <div className="w-full h-1.5 bg-gray-100 dark:bg-zinc-800 rounded-full mt-4 overflow-hidden">
                  <div className="h-full bg-blue-500 w-[65%] rounded-full"></div>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 font-bold">+0.5% so với tuần trước</p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/10 p-5 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                <div className="flex gap-3">
                  <span className="material-symbols-outlined text-blue-600">info</span>
                  <div>
                    <p className="text-xs font-black text-blue-900 dark:text-blue-300">Cập nhật hệ thống</p>
                    <p className="text-[11px] text-blue-600/80 dark:text-blue-400 leading-tight mt-1">Lịch bảo trì vào 02:00 sáng mai. Dịch vụ có thể bị gián đoạn.</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
