
import React, { useState, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MOCK_ARTICLES } from '../constants';
import { GoogleGenAI } from "@google/genai";

const Editor: React.FC = () => {
  const { id } = useParams();
  const article = MOCK_ARTICLES.find(a => a.id === id);
  const [title, setTitle] = useState(article?.title || 'Tiêu đề bài viết của bạn');
  const [subtitle, setSubtitle] = useState(article?.subtitle || 'Khám phá những góc nhìn mới...');
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleAiAction = async (type: 'title' | 'summary' | 'fix') => {
    setIsAiProcessing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const currentContent = contentRef.current?.innerText || "";
      
      let prompt = "";
      if (type === 'title') {
        prompt = `Dựa trên nội dung sau, hãy gợi ý 3 tiêu đề báo chí hấp dẫn, sành điệu và lôi cuốn bằng tiếng Việt. 
        Chỉ trả về danh sách tiêu đề, không thêm lời dẫn.
        Nội dung: ${currentContent}`;
      } else if (type === 'summary') {
        prompt = `Hãy viết một đoạn tóm tắt (subtitle) ngắn gọn khoảng 20-30 từ cho bài báo có nội dung sau.
        Nội dung: ${currentContent}`;
      } else if (type === 'fix') {
        prompt = `Hãy kiểm tra lỗi chính tả và ngữ pháp, đồng thời làm cho văn phong chuyên nghiệp hơn cho đoạn văn sau. Trả về đoạn văn đã sửa.
        Đoạn văn: ${currentContent}`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt
      });

      const result = response.text;
      if (type === 'title') {
        // Just take the first suggestion for simplicity in this demo
        const suggestions = result?.split('\n').filter(s => s.trim().length > 0);
        if (suggestions && suggestions.length > 0) {
          setTitle(suggestions[0].replace(/^\d+\.\s*/, ''));
        }
      } else if (type === 'summary') {
        setSubtitle(result?.trim() || subtitle);
      } else if (type === 'fix' && contentRef.current) {
        contentRef.current.innerText = result?.trim() || currentContent;
      }
    } catch (error) {
      console.error("AI Action Error:", error);
      alert("Đã có lỗi xảy ra khi gọi Trợ lý AI.");
    } finally {
      setIsAiProcessing(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#f8f6f6] dark:bg-[#1a0f0d] overflow-hidden font-sans">
      {/* Editor Header */}
      <header className="h-16 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-1">
            <span className="material-symbols-outlined">arrow_back</span>
            <span className="text-sm font-bold">Bảng điều khiển</span>
          </Link>
          <div className="h-6 w-px bg-gray-200 dark:bg-zinc-800 mx-2"></div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">edit_document</span>
            <span className="font-black">Trình soạn thảo</span>
            {isAiProcessing ? (
              <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded ml-2 animate-pulse">AI ĐANG XỬ LÝ...</span>
            ) : (
              <span className="text-[10px] font-bold text-gray-400 bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 rounded ml-2">ĐÃ LƯU</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-primary">Xem trước</button>
          <button className="px-6 py-2 bg-primary text-white text-sm font-black rounded-xl hover:bg-red-600 transition-all shadow-lg shadow-primary/20">Xuất bản</button>
          <button className="p-2 text-gray-400 hover:text-primary"><span className="material-symbols-outlined">more_vert</span></button>
        </div>
      </header>

      {/* Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Writing Canvas */}
        <main className="flex-1 overflow-y-auto p-10 flex justify-center bg-gray-50 dark:bg-zinc-950">
          <div className="w-full max-w-4xl bg-white dark:bg-zinc-900 min-h-full rounded-2xl shadow-xl border border-gray-100 dark:border-zinc-800 flex flex-col">
            {/* Formatting Toolbar */}
            <div className="sticky top-0 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur p-4 border-b border-gray-100 dark:border-zinc-800 flex justify-between items-center rounded-t-2xl">
              <div className="flex items-center gap-1">
                {['format_bold', 'format_italic', 'format_underlined', 'title', 'format_quote', 'format_list_bulleted', 'link', 'image'].map((icon, i) => (
                  <React.Fragment key={icon}>
                    <button className="p-2 text-gray-500 hover:text-primary hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                      <span className="material-symbols-outlined text-[20px]">{icon}</span>
                    </button>
                    { [2, 5].includes(i) && <div className="w-px h-6 bg-gray-200 dark:bg-zinc-800 mx-1"></div> }
                  </React.Fragment>
                ))}
                
                <div className="w-px h-6 bg-gray-200 dark:bg-zinc-800 mx-2"></div>
                
                {/* AI Assistant Menu */}
                <div className="relative group">
                  <button className="flex items-center gap-1 px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-black hover:bg-primary/20 transition-colors">
                    <span className="material-symbols-outlined text-[18px] fill">auto_awesome</span>
                    TRỢ LÝ AI
                  </button>
                  <div className="absolute left-0 top-full pt-2 hidden group-hover:block z-50">
                    <div className="bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 rounded-xl shadow-xl p-2 w-56">
                      <button 
                        onClick={() => handleAiAction('title')}
                        className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-gray-50 dark:hover:bg-zinc-700 rounded-lg flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[16px]">title</span> Gợi ý tiêu đề hấp dẫn
                      </button>
                      <button 
                        onClick={() => handleAiAction('summary')}
                        className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-gray-50 dark:hover:bg-zinc-700 rounded-lg flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[16px]">short_text</span> Viết tóm tắt nội dung
                      </button>
                      <button 
                        onClick={() => handleAiAction('fix')}
                        className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-gray-50 dark:hover:bg-zinc-700 rounded-lg flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[16px]">spellcheck</span> Sửa lỗi & Nâng cấp văn phong
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                542 TỪ
              </div>
            </div>

            <div className="flex-1 p-16">
              {/* Cover Placeholder */}
              <div className="w-full h-64 bg-gray-50 dark:bg-zinc-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-zinc-800 flex flex-col items-center justify-center mb-12 cursor-pointer group hover:border-primary/50 transition-colors">
                <span className="material-symbols-outlined text-4xl text-gray-300 group-hover:text-primary transition-colors">add_photo_alternate</span>
                <p className="text-xs font-bold text-gray-400 mt-2">Thêm ảnh bìa</p>
              </div>

              {/* Editable Fields */}
              <textarea 
                className="w-full border-none bg-transparent p-0 text-5xl font-black leading-tight placeholder-gray-200 dark:placeholder-zinc-800 focus:ring-0 resize-none mb-4"
                rows={1}
                placeholder="Tiêu đề bài viết..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea 
                className="w-full border-none bg-transparent p-0 text-xl font-medium text-primary/80 dark:text-primary/60 placeholder-gray-200 dark:placeholder-zinc-800 focus:ring-0 resize-none mb-10"
                rows={2}
                placeholder="Tóm tắt nội dung..."
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
              />

              <div 
                ref={contentRef}
                className="prose prose-lg dark:prose-invert max-w-none font-serif outline-none" 
                contentEditable 
                suppressContentEditableWarning
              >
                <p>Môi trường đô thị đang trải qua một cuộc cách mạng triệt để. Khi cuộc khủng hoảng khí hậu ngày càng gia tăng, các nhà hoạch định thành phố và kiến trúc sư đang hướng tới các giải pháp lấy cảm hứng từ thiên nhiên để tạo ra những không gian kiên cường, đáng sống.</p>
                <p>Một trong những bước tiến hứa hẹn nhất là việc tích hợp <strong>rừng thẳng đứng</strong> vào các khu dân cư mật độ cao. Những cấu trúc sống này không chỉ hấp thụ CO2 mà còn làm giảm đáng kể hiệu ứng đảo nhiệt đô thị.</p>
                <blockquote>"Thành phố tương lai không được xây từ bê tông và thép, mà từ những hệ sinh thái sống động..."</blockquote>
                <p>Bắt đầu viết nội dung của bạn tại đây...</p>
              </div>
            </div>
          </div>
        </main>

        {/* Settings Sidebar */}
        <aside className="w-80 bg-white dark:bg-zinc-900 border-l border-gray-200 dark:border-zinc-800 overflow-y-auto shrink-0 hidden xl:block">
          <div className="p-6">
            <h3 className="text-lg font-black mb-8">Cài đặt bài viết</h3>
            
            <section className="mb-8">
              <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">Xuất bản</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-zinc-800 rounded-xl border border-gray-100 dark:border-zinc-700">
                  <span className="text-sm font-bold flex items-center gap-2"><span className="material-symbols-outlined text-[18px]">public</span> Hiển thị</span>
                  <span className="text-sm font-black text-primary cursor-pointer">Công khai</span>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 mb-2 block">Lịch đăng</label>
                  <input type="datetime-local" className="w-full bg-gray-50 dark:bg-zinc-800 border-gray-100 dark:border-zinc-700 rounded-xl text-sm" />
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">Phân loại</h4>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-400 mb-2 block">Danh mục</label>
                  <select className="w-full bg-gray-50 dark:bg-zinc-800 border-gray-100 dark:border-zinc-700 rounded-xl text-sm">
                    <option>Kiến trúc</option>
                    <option>Công nghệ</option>
                    <option>Thế giới</option>
                    <option>Môi trường</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 mb-2 block">Thẻ (Tags)</label>
                  <div className="flex flex-wrap gap-2 p-3 bg-gray-50 dark:bg-zinc-800 rounded-xl border border-gray-100 dark:border-zinc-700 min-h-[50px]">
                    <span className="bg-white dark:bg-zinc-700 px-2 py-1 rounded text-[10px] font-black text-primary border border-gray-100 dark:border-zinc-600 flex items-center gap-1">
                      Bền vững <span className="material-symbols-outlined text-[12px] cursor-pointer">close</span>
                    </span>
                    <span className="bg-white dark:bg-zinc-700 px-2 py-1 rounded text-[10px] font-black text-primary border border-gray-100 dark:border-zinc-600 flex items-center gap-1">
                      Đô thị <span className="material-symbols-outlined text-[12px] cursor-pointer">close</span>
                    </span>
                    <input className="bg-transparent border-none p-0 text-xs w-20 focus:ring-0" placeholder="Thêm thẻ..." />
                  </div>
                </div>
              </div>
            </section>

            <section className="pt-8 border-t border-gray-100 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <img src="https://picsum.photos/seed/sarah/100/100" className="w-10 h-10 rounded-full" />
                <div>
                  <p className="text-sm font-black">Sarah Jenkins</p>
                  <p className="text-[10px] text-gray-400 font-bold">Biên tập viên trưởng</p>
                </div>
              </div>
            </section>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Editor;
