import React, { useState } from 'react';
import { User, Mail, Lock, Shield, LogOut, CheckCircle } from 'lucide-react';

function AuthPortal({ currentUser, onAuthSuccess, onLogout }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('agent'); // 'individual', 'agent', 'enterprise'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (isRegister && !name)) {
      alert("Vui lòng điền đầy đủ các thông tin!");
      return;
    }

    const userData = {
      email,
      name: isRegister ? name : email.split('@')[0],
      role,
      plan: 'free',
      dateJoined: new Date().toLocaleDateString()
    };

    onAuthSuccess(userData);
  };

  const getRoleLabel = (r) => {
    if (r === 'enterprise') return '🏢 Doanh Nghiệp';
    if (r === 'agent') return '💼 Nhà Môi Giới';
    return '👤 Khách Hàng Cá Nhân';
  };

  const getPlanLabel = (p) => {
    if (p === 'enterprise') return '💎 Enterprise VIP';
    if (p === 'pro') return '⭐ Broker Pro';
    return '🌱 Free Member';
  };

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col justify-center py-6">
      {currentUser ? (
        // Logged-in profile view
        <div className="panel-premium space-y-5 text-left animate-fade-in">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-base font-extrabold text-white flex items-center gap-1.5">
              <User className="w-5 h-5 text-indigo-400" />
              Tài Khoản Thành Viên
            </h3>
            <button
              onClick={onLogout}
              className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1 bg-red-500/10 px-2.5 py-1 rounded-lg border border-red-500/20 transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              Đăng xuất
            </button>
          </div>

          {/* Profile details */}
          <div className="space-y-4">
            <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 space-y-3">
              <div>
                <span className="text-[10px] text-slate-500 block uppercase font-bold">Họ và Tên</span>
                <span className="text-sm font-extrabold text-white">{currentUser.name}</span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Email liên kết</span>
                  <span className="text-xs font-bold text-slate-300 truncate block">{currentUser.email}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Ngày tham gia</span>
                  <span className="text-xs font-bold text-slate-300 block">{currentUser.dateJoined}</span>
                </div>
              </div>
            </div>

            {/* Role & Gói Dịch vụ */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-slate-900/40 border border-slate-800 p-3.5 rounded-2xl">
                <span className="text-[9px] text-slate-500 block uppercase font-bold">Phân loại</span>
                <span className="text-xs font-extrabold text-indigo-400 mt-1 block">{getRoleLabel(currentUser.role)}</span>
              </div>
              <div className="bg-slate-900/40 border border-slate-800 p-3.5 rounded-2xl">
                <span className="text-[9px] text-slate-500 block uppercase font-bold">Gói dịch vụ</span>
                <span className="text-xs font-extrabold text-emerald-400 mt-1 block">{getPlanLabel(currentUser.plan)}</span>
              </div>
            </div>

            {/* Premium badge promotion */}
            {currentUser.plan === 'free' && (
              <div className="bg-gradient-to-r from-indigo-950/40 to-slate-900/40 p-4 rounded-2xl border border-indigo-500/25 flex items-center gap-3">
                <div className="text-xl">💎</div>
                <div className="flex-1">
                  <span className="text-xs font-extrabold text-indigo-400 block">Nâng cấp Doanh Nghiệp?</span>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5 leading-relaxed">Đăng tin VIP không giới hạn, tự động đẩy tin bằng AI và hiện banner quảng cáo.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        // Login / Register Form
        <div className="panel-premium space-y-5 text-left animate-fade-in">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-black text-white uppercase tracking-wide">
              {isRegister ? 'Đăng Ký Thành Viên' : 'Đăng Nhập Hệ Thống'}
            </h3>
            <p className="text-[11px] text-slate-400 font-medium">
              {isRegister ? 'Tham gia mạng lưới bất động sản LandVibe' : 'Quản lý tài khoản đăng tin của bạn'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Họ và Tên:</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Họ tên của bạn..."
                    className="input-premium pl-9 text-xs"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Địa chỉ Email:</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="input-premium pl-9 text-xs"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Mật khẩu:</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  className="input-premium pl-9 text-xs"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              </div>
            </div>

            {isRegister && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Bạn là ai?</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ['individual', '👤 Cá nhân'],
                    ['agent', '💼 Môi giới'],
                    ['enterprise', '🏢 C.ty']
                  ].map(([id, label]) => (
                    <button
                      type="button"
                      key={id}
                      onClick={() => setRole(id)}
                      className={`py-1.5 text-[10px] font-bold rounded-xl border-2 transition-all ${
                        role === id 
                          ? 'bg-indigo-500/20 border-indigo-400 text-indigo-400' 
                          : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn-premium w-full py-2.5 text-xs font-bold"
            >
              {isRegister ? 'TẠO TÀI KHOẢN MỚI' : 'ĐĂNG NHẬP NGAY'}
            </button>
          </form>

          <div className="text-center pt-2 border-t border-slate-800/60">
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-[11px] font-semibold text-slate-400 hover:text-indigo-400 underline"
            >
              {isRegister ? 'Đã có tài khoản? Đăng nhập tại đây' : 'Chưa có tài khoản? Tạo tài khoản mới'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AuthPortal;
