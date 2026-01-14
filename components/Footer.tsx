
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#1a0f0d] border-t border-[#f3e9e8] dark:border-zinc-800 pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary p-1 rounded text-white">
                <span className="material-symbols-outlined !text-[18px]">newspaper</span>
              </div>
              <h2 className="text-lg font-black uppercase">Nhật báo Tin tức</h2>
            </div>
            <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed max-w-xs">
              Cung cấp tin tức chính xác, kịp thời và toàn diện từ khắp nơi trên thế giới kể từ năm 1995.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Chuyên mục</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-zinc-400">
              <li><a href="#" className="hover:text-primary">Thế giới</a></li>
              <li><a href="#" className="hover:text-primary">Chính trị</a></li>
              <li><a href="#" className="hover:text-primary">Công nghệ</a></li>
              <li><a href="#" className="hover:text-primary">Khoa học</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Về chúng tôi</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-zinc-400">
              <li><a href="#" className="hover:text-primary">Câu chuyện</a></li>
              <li><a href="#" className="hover:text-primary">Tuyển dụng</a></li>
              <li><a href="#" className="hover:text-primary">Liên hệ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Pháp lý</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-zinc-400">
              <li><a href="#" className="hover:text-primary">Quyền riêng tư</a></li>
              <li><a href="#" className="hover:text-primary">Điều khoản</a></li>
              <li><a href="#" className="hover:text-primary">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-100 dark:border-zinc-800 text-center text-xs text-gray-400">
          <p>© 2024 Nhật báo Tin tức Inc. Bảo lưu mọi quyền.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
