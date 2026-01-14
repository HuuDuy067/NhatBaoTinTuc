
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_ARTICLES } from '../constants';
import { GoogleGenAI } from "@google/genai";

const ArticleDetail: React.FC = () => {
  const { id } = useParams();
  const article = MOCK_ARTICLES.find(a => a.id === id) || MOCK_ARTICLES[1];
  
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  const handleGenerateSummary = async () => {
    setIsSummarizing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Hãy tóm tắt bài báo sau đây thành 3 gạch đầu dòng ngắn gọn, súc tích bằng tiếng Việt: 
        Tiêu đề: ${article.title}
        Nội dung: ${article.content || "Kiến trúc bền vững đang định hình lại bộ mặt các đô thị hiện đại..."}`
      });
      setAiSummary(response.text || "Không thể tạo tóm tắt vào lúc này.");
    } catch (error) {
      console.error("AI Summary Error:", error);
      setAiSummary("Đã xảy ra lỗi khi kết nối với AI. Vui lòng thử lại sau.");
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <main className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
        {/* Floating Share Bar */}
        <aside className="hidden lg:block lg:col-span-1">
          <div className="sticky top-28 flex flex-col items-center gap-4">
            <div className="flex flex-col gap-2 bg-white dark:bg-zinc-900 p-2 rounded-full border border-gray-100 dark:border-zinc-800 shadow-sm">
              <button className="p-3 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors" title="Chia sẻ">
                <span className="material-symbols-outlined !text-[20px]">share</span>
              </button>
              <button className="p-3 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors" title="Lưu">
                <span className="material-symbols-outlined !text-[20px]">bookmark</span>
              </button>
              <div className="h-px w-6 bg-gray-200 dark:bg-zinc-700 mx-auto"></div>
              <button className="p-3 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors" title="Cỡ chữ">
                <span className="material-symbols-outlined !text-[20px]">text_fields</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Article Body */}
        <article className="lg:col-span-7 xl:col-span-8">
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 text-xs font-black uppercase text-primary bg-primary/10 rounded-full">{article.category}</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{article.readTime}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-6 tracking-tight">
              {article.title}
            </h1>
            <div className="flex items-center justify-between border-y border-gray-100 dark:border-zinc-800 py-6">
              <div className="flex items-center gap-4">
                <img src={article.author.avatar} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-black">{article.author.name}</p>
                  <p className="text-xs text-gray-500">{article.author.role}</p>
                </div>
              </div>
              <time className="text-sm font-bold text-gray-400">{article.publishDate}</time>
            </div>
          </header>

          {/* AI Summary Section */}
          <section className="mb-10 bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-2xl p-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary fill">auto_awesome</span>
                <h3 className="font-black uppercase text-sm tracking-wider text-primary">Tóm tắt nhanh bằng AI</h3>
              </div>
              {!aiSummary && !isSummarizing && (
                <button 
                  onClick={handleGenerateSummary}
                  className="text-xs font-bold bg-primary text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                >
                  Tạo tóm tắt
                </button>
              )}
            </div>
            
            {isSummarizing && (
              <div className="space-y-3">
                <div className="h-4 bg-primary/10 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-primary/10 rounded w-full animate-pulse"></div>
                <div className="h-4 bg-primary/10 rounded w-5/6 animate-pulse"></div>
              </div>
            )}

            {aiSummary && (
              <div className="text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line font-medium italic">
                {aiSummary}
              </div>
            )}

            {!aiSummary && !isSummarizing && (
              <p className="text-sm text-zinc-500 italic">Bạn bận rộn? Hãy để AI giúp bạn nắm bắt những ý chính chỉ trong vài giây.</p>
            )}
          </section>

          <figure className="mb-12">
            <img src={article.image} className="w-full aspect-video object-cover rounded-2xl shadow-xl" />
            <figcaption className="mt-4 text-center text-sm text-gray-500 italic">
              Kiến trúc bền vững đang định hình lại bộ mặt các đô thị hiện đại. Ảnh: Kiến Trúc Digest.
            </figcaption>
          </figure>

          <div className="prose prose-lg dark:prose-invert max-w-none font-serif leading-relaxed prose-headings:font-sans prose-headings:font-black">
            <p className="text-2xl font-normal text-gray-600 dark:text-zinc-300 mb-10 leading-snug">
              Kiến trúc bền vững không còn chỉ là một xu hướng; đó là một nhu cầu thiết yếu. Khi dân số đô thị bùng nổ, nhu cầu về nhà ở và cơ sở hạ tầng tăng cao, gây áp lực khủng khiếp lên môi trường.
            </p>
            <p>
              Thách thức nằm ở việc cân bằng giữa sự phát triển này với trách nhiệm sinh thái. Các kiến trúc sư ngày nay đang chuyển hướng sang các vật liệu sáng tạo và thiết kế ưa sinh học để giảm dấu chân carbon và cải thiện chất lượng cuộc sống cho cư dân thành phố.
            </p>
            <blockquote className="border-l-4 border-primary pl-8 my-10 bg-primary/5 py-6 italic text-2xl font-medium">
              "Chúng ta không chỉ xây dựng những cấu trúc để con người trú ngụ; chúng ta đang xây dựng những hệ sinh thái cộng sinh với chúng ta."
            </blockquote>
            <h3>Vai trò của Công nghệ Thông minh</h3>
            <p>
              Bên cạnh sự kết hợp sinh học, phong trào thành phố thông minh đang nhúng trí thông minh vào chính các khối bê tông. Các cảm biến theo dõi sức khỏe cấu trúc, hệ thống kiểm soát khí hậu tự động được cung cấp bởi AI đang trở thành tiêu chuẩn.
            </p>
            <img src="https://picsum.photos/seed/interior/1200/800" className="rounded-2xl shadow-lg my-12" />
            <p>
              Tuy nhiên, con đường phía trước không phải không có trở ngại. Chi phí vật liệu bền vững vẫn còn cao so với bê tông và thép truyền thống. Các khung pháp lý ở nhiều quốc gia đang phát triển vẫn chưa bắt kịp tốc độ đổi mới.
            </p>
          </div>

          {/* Related */}
          <section className="mt-20 pt-12 border-t border-gray-100 dark:border-zinc-800">
            <h3 className="text-2xl font-black mb-8">Bài viết liên quan</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="group cursor-pointer">
                  <img src={`https://picsum.photos/seed/rel${i}/400/300`} className="w-full aspect-[4/3] object-cover rounded-xl mb-3" />
                  <span className="text-[10px] font-black uppercase text-primary">Công nghệ</span>
                  <h4 className="font-bold leading-tight group-hover:text-primary transition-colors mt-1">Cách mạng hóa năng lượng tái tạo tại Việt Nam</h4>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="sticky top-28 space-y-8">
            <div className="bg-gray-100 dark:bg-zinc-900 p-6 rounded-2xl border border-gray-200 dark:border-zinc-800">
              <h3 className="font-bold mb-4">Bản tin hàng tuần</h3>
              <p className="text-sm text-gray-500 dark:text-zinc-400 mb-6">Nhận những tin tức hay nhất về kiến trúc và thiết kế.</p>
              <input className="w-full h-10 px-4 rounded-lg dark:bg-zinc-800 mb-2 text-sm border-gray-200 dark:border-zinc-700" placeholder="Email của bạn" />
              <button className="w-full h-10 bg-primary text-white font-bold rounded-lg hover:bg-red-600 transition-colors">Đăng ký</button>
            </div>

            <div>
              <h3 className="font-black text-lg mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">trending_up</span>
                Đang thịnh hành
              </h3>
              <div className="space-y-6">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex gap-4 items-start group">
                    <span className="text-2xl font-black text-gray-200 dark:text-zinc-800 group-hover:text-primary leading-none transition-colors">0{i}</span>
                    <div>
                      <h4 className="text-sm font-bold leading-snug group-hover:text-primary transition-colors">Gã khổng lồ công nghệ đối mặt quy định mới từ EU</h4>
                      <span className="text-xs text-gray-400">Thế giới • 4 giờ trước</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default ArticleDetail;
