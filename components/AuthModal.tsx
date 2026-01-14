
import React, { useState } from 'react';

interface AuthModalProps {
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="bg-primary p-2 rounded-xl text-white">
              <span className="material-symbols-outlined !text-[32px]">newspaper</span>
            </div>
          </div>

          <h2 className="text-2xl font-black text-center mb-2">
            {isLogin ? 'Chào mừng trở lại' : 'Tham gia cùng chúng tôi'}
          </h2>
          <p className="text-center text-sm text-gray-500 dark:text-zinc-400 mb-8">
            {isLogin 
              ? 'Đăng nhập để cập nhật những tin tức nóng hổi nhất.' 
              : 'Tạo tài khoản để lưu bài viết và cá nhân hóa bảng tin của bạn.'}
          </p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {!isLogin && (
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Họ và tên</label>
                <input 
                  type="text" 
                  className="w-full h-12 px-4 rounded-xl border-gray-100 dark:border-zinc-800 dark:bg-zinc-800 focus:ring-primary focus:border-primary transition-all"
                  placeholder="Nguyễn Văn A"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Email</label>
              <input 
                type="email" 
                className="w-full h-12 px-4 rounded-xl border-gray-100 dark:border-zinc-800 dark:bg-zinc-800 focus:ring-primary focus:border-primary transition-all"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Mật khẩu</label>
              <input 
                type="password" 
                className="w-full h-12 px-4 rounded-xl border-gray-100 dark:border-zinc-800 dark:bg-zinc-800 focus:ring-primary focus:border-primary transition-all"
                placeholder="••••••••"
              />
            </div>
            
            <button className="w-full h-12 bg-primary text-white font-black rounded-xl hover:bg-red-600 transition-all shadow-lg shadow-primary/20 mt-4 active:scale-[0.98]">
              {isLogin ? 'Đăng nhập' : 'Tạo tài khoản'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-zinc-800 text-center">
            <p className="text-sm text-gray-500 dark:text-zinc-400">
              {isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 font-black text-primary hover:underline"
              >
                {isLogin ? 'Đăng ký ngay' : 'Đăng nhập ngay'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
