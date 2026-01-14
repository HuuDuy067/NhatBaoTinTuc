
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthModal from './AuthModal';

interface HeaderProps {
  toggleDarkMode: () => void;
  isDarkMode: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleDarkMode, isDarkMode }) => {
  const location = useLocation();
  const [showAuth, setShowAuth] = useState(false);
  const [currentDate, setCurrentDate] = useState('');
  
  const isCms = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/editor');

  useEffect(() => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric' };
    setCurrentDate(now.toLocaleDateString('vi-VN', options));
  }, []);

  if (isCms) return null;

  return (
    <>
      <div className="sticky top-0 z-50 bg-[#f8f6f6] dark:bg-[#1a0f0d] border-b border-[#f3e9e8] dark:border-zinc-800">
        {/* Top Bar */}
        <div className="hidden sm:block border-b border-[#f3e9e8] dark:border-zinc-800/50">
          <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-2 flex justify-between items-center text-xs font-medium text-gray-500 dark:text-zinc-400">
            <div className="flex gap-4">
              <span className="capitalize">{currentDate}</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined !text-[14px]">sunny</span>
                32°C TP. Hồ Chí Minh
              </span>
            </div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors">Hỗ trợ</a>
              <a href="#" className="hover:text-primary transition-colors">Bản tin</a>
              <Link to="/dashboard" className="hover:text-primary font-bold transition-colors">Vào CMS</Link>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <header className="max-w-[1200px] mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg text-white">
                <span className="material-symbols-outlined !text-[20px]">newspaper</span>
              </div>
              <h1 className="text-xl font-black tracking-tighter">Nhật báo Tin tức</h1>
            </Link>
            
            <nav className="hidden lg:flex gap-6 text-sm font-medium text-gray-600 dark:text-zinc-400">
              <Link to="/" className={`hover:text-primary transition-colors ${location.pathname === '/' ? 'text-black dark:text-white font-bold' : ''}`}>Trang chủ</Link>
              <a href="#" className="hover:text-primary transition-colors">Thế giới</a>
              <a href="#" className="hover:text-primary transition-colors">Chính trị</a>
              <a href="#" className="hover:text-primary transition-colors">Công nghệ</a>
              <a href="#" className="hover:text-primary transition-colors">Văn hóa</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-500 dark:text-zinc-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button 
              onClick={toggleDarkMode}
              className="p-2 text-gray-500 dark:text-zinc-400 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <button 
              onClick={() => setShowAuth(true)}
              className="hidden md:block bg-primary text-white text-sm font-bold px-6 py-2 rounded-lg hover:bg-red-600 transition-all shadow-md active:scale-95"
            >
              Đăng ký
            </button>
          </div>
        </header>
      </div>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
};

export default Header;
