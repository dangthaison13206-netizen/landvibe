import React, { useState } from 'react';
import { Check, ShieldAlert, Award, Star, Zap } from 'lucide-react';

function PricingPlans({ currentUser, onUpgradePlan, onGoToAuth }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      id: 'free',
      name: 'Thành Viên Thường',
      price: '0 đ',
      period: 'trọn đời',
      features: [
        'Đăng tối đa 3 bài viết',
        'Tin rao hiển thị tiêu chuẩn',
        'Duyệt tin thường (24h)',
        'Đẩy tin 1 lần/tuần'
      ],
      color: 'slate',
      icon: <Award className="w-5 h-5 text-slate-400" />
    },
    {
      id: 'pro',
      name: 'Broker Pro',
      price: '499.000 đ',
      period: 'tháng',
      features: [
        'Đăng tối đa 20 bài viết',
        'Duyệt tin tự động ngay lập tức',
        'Được gắn tối đa 5 tin VIP nổi bật',
        'Huy hiệu "Môi giới Xác thực" uy tín',
        'Đẩy tin tự động 1 lần/ngày'
      ],
      color: 'indigo',
      icon: <Star className="w-5 h-5 text-indigo-400" />
    },
    {
      id: 'enterprise',
      name: 'Enterprise VIP',
      price: '1.990.000 đ',
      period: 'tháng',
      features: [
        'Đăng bài viết không giới hạn',
        'Ưu tiên toàn bộ tin đăng dạng VIP',
        'Đẩy tin tự động lên đầu hằng giờ bằng AI',
        'Banner quảng cáo lớn ngoài trang chủ',
        'Hỗ trợ cào & đồng bộ tin từ nguồn khác',
        'Phân tích chỉ số giá chuyên sâu độc quyền'
      ],
      color: 'emerald',
      icon: <Zap className="w-5 h-5 text-emerald-400" />
    }
  ];

  const handleUpgradeClick = (plan) => {
    if (!currentUser) {
      alert("Vui lòng đăng nhập tài khoản để thực hiện nâng cấp!");
      onGoToAuth();
      return;
    }
    setSelectedPlan(plan);
    setShowCheckout(true);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    onUpgradePlan(selectedPlan.id);
    setShowCheckout(false);
    alert(`Thanh toán hoàn tất! Tài khoản của bạn đã được nâng cấp lên gói ${selectedPlan.name}.`);
  };

  return (
    <div className="space-y-6 w-full animate-fade-in text-left">
      <div className="text-center space-y-1">
        <h3 className="text-lg font-black text-white uppercase tracking-wide">BẢNG GIÁ DỊCH VỤ ĐĂNG TIN</h3>
        <p className="text-xs text-slate-400 font-semibold">Tối ưu hóa lượt tiếp cận khách hàng tiềm năng và chốt giao dịch nhanh gấp 3 lần</p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {plans.map((p) => {
          const isCurrent = currentUser?.plan === p.id || (!currentUser?.plan && p.id === 'free');
          const isVip = p.id === 'enterprise';

          return (
            <div 
              key={p.id}
              className={`pricing-card flex flex-col justify-between ${isVip ? 'pricing-card-vip' : ''}`}
            >
              <div className="space-y-4">
                {/* Header card */}
                <div className="flex justify-between items-center">
                  <h4 className="font-extrabold text-sm text-white">{p.name}</h4>
                  <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                    {p.icon}
                  </div>
                </div>

                {/* Price display */}
                <div className="py-2">
                  <span className="text-2xl font-black text-white">{p.price}</span>
                  <span className="text-[10px] text-slate-500 font-bold ml-1">/ {p.period}</span>
                </div>

                {/* Features list */}
                <ul className="space-y-2 pt-2 border-t border-slate-800/60 text-xs text-slate-300 font-medium">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-auto">
                {isCurrent ? (
                  <button
                    disabled
                    className="btn-premium btn-premium-sec w-full py-2.5 text-xs font-bold opacity-60 cursor-default"
                  >
                    GÓI HIỆN TẠI CỦA BẠN
                  </button>
                ) : (
                  <button
                    onClick={() => handleUpgradeClick(p)}
                    className="btn-premium w-full py-2.5 text-xs font-bold"
                    style={p.id === 'enterprise' ? { background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', boxShadow: '0 4px 14px rgba(16, 185, 129, 0.3)' } : {}}
                  >
                    NÂNG CẤP NGAY
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Checkout Sim Modal */}
      {showCheckout && selectedPlan && (
        <div className="modal-overlay z-50">
          <div className="modal-content p-6 space-y-4 max-w-sm">
            <h4 className="font-extrabold text-slate-800 text-center text-sm">💳 THANH TOÁN GÓI DỊCH VỤ</h4>
            <div className="bg-slate-50 p-4 rounded-2xl space-y-2.5 text-xs font-medium text-slate-600 border border-slate-200">
              <div className="flex justify-between">
                <span>Gói nâng cấp:</span>
                <strong className="text-slate-800">{selectedPlan.name}</strong>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-slate-800 font-extrabold text-sm">
                <span>Tổng chi phí:</span>
                <span className="text-indigo-600">{selectedPlan.price} / tháng</span>
              </div>
            </div>

            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider text-left">Phương thức thanh toán:</label>
                <select className="glass-input-premium w-full py-2 px-3 text-xs bg-white text-slate-800 border-slate-300">
                  <option>🏦 Chuyển khoản QR ngân hàng (Nhanh nhất)</option>
                  <option>💳 Thẻ Visa/Mastercard</option>
                  <option>📱 Ví điện tử MoMo/ZaloPay</option>
                </select>
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                  className="btn-premium btn-premium-sec flex-1 py-2 text-xs shadow-none border justify-center"
                  style={{ background: 'transparent', color: '#64748b', borderColor: '#cbd5e1' }}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="btn-premium flex-1 py-2 text-xs justify-center"
                >
                  Hoàn tất
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default PricingPlans;
