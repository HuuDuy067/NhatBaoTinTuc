
import React from 'react';

interface WelcomeModalProps {
  onClose: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-[0_35px_60px_-15px_rgba(231,77,60,0.3)] overflow-hidden animate-in fade-in zoom-in slide-in-from-bottom-8 duration-500">
        <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-gray-400 hover:text-primary transition-colors bg-gray-100 dark:bg-zinc-800 rounded-full"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="p-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-3xl text-primary mb-8">
            <span className="material-symbols-outlined !text-[40px] fill">waving_hand</span>
          </div>

          <h3 className="text-sm font-black text-primary uppercase tracking-[0.3em] mb-4">Chào mừng bạn đến với</h3>
          <h2 className="text-3xl font-black mb-8 leading-tight">
            Dự án Nhật báo Tin tức
          </h2>
          
          <div className="bg-gray-50 dark:bg-zinc-800/50 p-8 rounded-3xl border border-gray-100 dark:border-zinc-800 mb-8">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Sinh viên thực hiện</p>
            <p className="text-2xl font-black text-primary mb-1">Nguyễn Hữu Duy</p>
            <p className="text-lg font-bold text-gray-600 dark:text-zinc-300">MSSV: 2274802010117</p>
          </div>

          <button 
            onClick={onClose}
            className="w-full h-14 bg-zinc-900 dark:bg-primary text-white font-black rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-black/10 dark:shadow-primary/20"
          >
            Bắt đầu trải nghiệm
          </button>
          
          <p className="mt-6 text-xs text-gray-400 font-medium italic">
            Hệ thống quản trị tin tức tích hợp Trí tuệ nhân tạo (AI)
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
