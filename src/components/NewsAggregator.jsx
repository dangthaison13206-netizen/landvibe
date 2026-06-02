import React, { useState, useEffect, useRef } from 'react';
import { initialNews } from '../data/mockRealEstate';
import { Newspaper, Terminal, Play, Circle, Globe } from 'lucide-react';

function NewsAggregator() {
  const [logs, setLogs] = useState([
    `[${new Date().toLocaleTimeString()}] System: Đang khởi động Bot AI cào tin tức BĐS...`,
    `[${new Date().toLocaleTimeString()}] System: Đang kết nối proxy xoay vòng... Kết nối thành công!`
  ]);

  const [botActive, setBotActive] = useState(true);
  const consoleEndRef = useRef(null);

  // Periodic log output simulator represent crawl actions
  useEffect(() => {
    if (!botActive) return;
    
    const logsPool = [
      "Đang quét dữ liệu dự án mới từ CafeF.vn...",
      "Đang phân tích NLP bài viết: 'Đầu tư hạ tầng Vành đai 4'...",
      "Cào thành công bài đăng: 'Lãi suất mua nhà giảm' từ VnExpress.",
      "Đang so khớp tọa độ dự án mới với bản đồ quy hoạch...",
      "Phát hiện xu hướng tăng giá đất tại Ngũ Hành Sơn, Đà Nẵng (+3.5%)[AI phân tích]",
      "Đang kiểm tra trùng lặp tin rao... Loại bỏ 14 tin rao rác/trùng lặp.",
      "Đang cập nhật chỉ số biến động giá đất nền TP.HCM lên cơ sở dữ liệu...",
      "Đã đồng bộ hóa 8 bài viết mới thành công ngoài trang chủ.",
      "Bot cào tin hoàn tất chu kỳ. Đang ở chế độ ngủ (Chờ quét sau 60s)..."
    ];

    const interval = setInterval(() => {
      const timestamp = new Date().toLocaleTimeString();
      const randMsg = logsPool[Math.floor(Math.random() * logsPool.length)];
      setLogs(prev => [...prev.slice(-30), `[${timestamp}] AI-Bot: ${randMsg}`]); // Cap log history size
    }, 4500);

    return () => clearInterval(interval);
  }, [botActive]);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 w-full text-left animate-fade-in">
      
      {/* Latest news list */}
      <div className="lg:col-span-2 panel-premium space-y-4">
        <h3 className="text-base font-extrabold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <Newspaper className="w-5 h-5 text-indigo-400" />
          Tin Tức Thị Trường & Quy Hoạch Việt Nam
        </h3>

        <div className="space-y-3.5">
          {initialNews.map((news) => (
            <div 
              key={news.id}
              className="bg-slate-900/40 border border-slate-800 hover:border-indigo-500/30 p-4 rounded-2xl transition-all"
            >
              <div className="flex justify-between items-center text-[10px] font-bold">
                <span className="text-indigo-400 uppercase tracking-widest flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" />
                  Nguồn: {news.source}
                </span>
                <span className="text-slate-500">{news.date}</span>
              </div>
              <h4 className="text-sm font-extrabold text-white mt-2 leading-snug">{news.title}</h4>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed mt-2.5">{news.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI Bot control console */}
      <div className="panel-premium space-y-4 flex flex-col justify-between h-[450px]">
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-emerald-400" />
              Báo cáo Bot AI Cào Tin
            </h3>
            
            {/* Status indicator */}
            <div className="flex items-center gap-1.5 bg-slate-900/60 border border-slate-800 px-2.5 py-1 rounded-xl">
              <span className={`w-2.5 h-2.5 rounded-full ${botActive ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">
                {botActive ? 'Cào tin Online' : 'Bot Đang Tắt'}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">
            Hệ thống cào tin tức tự động hoạt động liên tục 24/7 để quét các dự án bất động sản Việt Nam mới nhất, cấu trúc lại bằng mô hình ngôn ngữ lớn AI và tự động đăng tải.
          </p>
        </div>

        {/* Live log output screen */}
        <div className="flex-1 my-3 bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 font-mono text-[9.5px] text-emerald-400 space-y-2 overflow-y-auto scrollbar-none h-44">
          {logs.map((log, idx) => (
            <div key={idx} className="leading-relaxed whitespace-pre-wrap break-all border-l border-emerald-500/10 pl-1">
              {log}
            </div>
          ))}
          <div ref={consoleEndRef} />
        </div>

        {/* Trigger controls */}
        <button
          onClick={() => setBotActive(!botActive)}
          className={`btn-premium w-full py-2.5 text-xs font-bold ${
            botActive 
              ? 'bg-red-600/20 border-red-500/40 text-red-400 hover:bg-red-600/30' 
              : 'bg-emerald-600/20 border-emerald-500/40 text-emerald-400 hover:bg-emerald-600/30'
          }`}
          style={botActive ? { background: 'rgba(239, 68, 68, 0.1)', border: '1.5px solid rgba(239, 68, 68, 0.3)', color: '#f87171', boxShadow: 'none' } : {}}
        >
          <Play className="w-3.5 h-3.5 shrink-0" />
          <span>{botActive ? 'TẠM DỪNG BOT CÀO TIN' : 'KÍCH HOẠT BOT CÀO TIN'}</span>
        </button>
      </div>

    </div>
  );
}

export default NewsAggregator;
