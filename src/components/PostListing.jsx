import React, { useState } from 'react';
import { PlusCircle, FileText, DollarSign, Layers, MapPin, Phone, User, AlertCircle } from 'lucide-react';

function PostListing({ currentUser, onAddListing, myListingsCount, onGoToAuth }) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('apartment');
  const [price, setPrice] = useState('');
  const [area, setArea] = useState('');
  const [location, setLocation] = useState('TP. Hồ Chí Minh');
  const [district, setDistrict] = useState('');
  const [desc, setDesc] = useState('');
  const [contactName, setContactName] = useState(currentUser?.name || '');
  const [contactPhone, setContactPhone] = useState('');

  // Enforce plan limits
  const isLimitReached = currentUser?.plan === 'free' && myListingsCount >= 3;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!currentUser) {
      alert("Vui lòng đăng nhập để đăng tin!");
      return;
    }

    if (isLimitReached) {
      alert("Bé/Bạn đã đạt giới hạn 3 tin đăng miễn phí. Vui lòng nâng cấp gói để tiếp tục đăng tin!");
      return;
    }

    if (!title || !price || !area || !district || !contactPhone) {
      alert("Vui lòng điền đầy đủ thông tin bắt buộc!");
      return;
    }

    // Default stock images based on property type
    const defaultImages = {
      apartment: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&auto=format&fit=crop&q=60',
      villa: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=60',
      shophouse: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=60',
      land: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&auto=format&fit=crop&q=60',
      house: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=60'
    };

    const newListing = {
      id: `bds-${Date.now()}`,
      title,
      type,
      location,
      district,
      price,
      priceVal: parseFloat(price) * 1e9 || 0, // Simplified value calculation
      area: parseInt(area) || 0,
      status: 'selling',
      vip: false,
      image: defaultImages[type] || defaultImages.apartment,
      desc,
      contactName: contactName || currentUser.name,
      contactPhone,
      dateAdded: new Date().toLocaleDateString()
    };

    onAddListing(newListing);

    // Reset Form
    setTitle('');
    setPrice('');
    setArea('');
    setDistrict('');
    setDesc('');
    setContactPhone('');
    
    alert("Đăng tin rao bán bất động sản thành công! Tin đăng của bạn đang hiển thị ngoài trang chủ.");
  };

  if (!currentUser) {
    return (
      <div className="panel-premium max-w-md mx-auto text-center py-10 space-y-4 animate-fade-in">
        <div className="text-4xl">🔒</div>
        <h3 className="text-base font-extrabold text-white">YÊU CẦU ĐĂNG NHẬP</h3>
        <p className="text-xs text-slate-400 font-semibold leading-relaxed">
          Bạn cần đăng nhập tài khoản môi giới hoặc thành viên cá nhân để có thể đăng tin rao bán bất động sản trên LandVibe.
        </p>
        <button 
          onClick={onGoToAuth}
          className="btn-premium px-8 py-2.5 text-xs font-bold mt-2"
        >
          Đăng nhập ngay
        </button>
      </div>
    );
  }

  return (
    <div className="panel-premium max-w-lg mx-auto text-left space-y-4 animate-fade-in">
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <h3 className="text-base font-extrabold text-white flex items-center gap-1.5">
          <PlusCircle className="w-5 h-5 text-indigo-400" />
          Đăng Tin Rao Bán Mới
        </h3>
        <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
          Hạn mức: {myListingsCount} / {currentUser.plan === 'free' ? '3' : '∞'} tin
        </span>
      </div>

      {isLimitReached && (
        <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 p-3 rounded-xl flex items-start gap-2.5 text-xs font-medium">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Bạn đã sử dụng hết 3 tin đăng miễn phí. Vui lòng chuyển qua mục **Gói Dịch Vụ** để nâng cấp tài khoản đăng tin không giới hạn.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title input */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Tiêu đề tin đăng (Bắt buộc):</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Ví dụ: Bán đất nền Hòa Xuân hướng Đông Nam 100m2..."
              className="input-premium pl-9 text-xs"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isLimitReached}
            />
            <FileText className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
          </div>
        </div>

        {/* Grid type + price + area */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Loại BĐS:</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="input-premium py-2 px-2 text-xs"
              disabled={isLimitReached}
            >
              <option value="apartment">🏢 Căn hộ</option>
              <option value="villa">🏰 Biệt thự</option>
              <option value="house">🏡 Nhà phố</option>
              <option value="shophouse">🏪 Shophouse</option>
              <option value="land">🏞️ Đất nền</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Giá bán (ví dụ: 3.5 tỷ):</label>
            <div className="relative">
              <input
                type="text"
                placeholder="3.5 tỷ..."
                className="input-premium pl-9 text-xs"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                disabled={isLimitReached}
              />
              <DollarSign className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Diện tích (m2):</label>
            <div className="relative">
              <input
                type="number"
                placeholder="100..."
                className="input-premium pl-9 text-xs"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                disabled={isLimitReached}
              />
              <Layers className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
            </div>
          </div>
        </div>

        {/* Grid city + district */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Thành Phố / Tỉnh:</label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="input-premium py-2 px-2 text-xs"
              disabled={isLimitReached}
            >
              <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
              <option value="Hà Nội">Hà Nội</option>
              <option value="Đà Nẵng">Đà Nẵng</option>
              <option value="Bình Dương">Bình Dương</option>
              <option value="Kiên Giang">Kiên Giang</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Quận / Huyện (Bắt buộc):</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ví dụ: Quận 2, Tây Hồ..."
                className="input-premium pl-9 text-xs"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                disabled={isLimitReached}
              />
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
            </div>
          </div>
        </div>

        {/* Description textarea */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Mô tả chi tiết:</label>
          <textarea
            placeholder="Nội dung mô tả cụ thể về vị trí, tiện ích, tình trạng pháp lý (sổ đỏ)..."
            rows="3"
            className="input-premium text-xs"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            disabled={isLimitReached}
          />
        </div>

        {/* Contact information */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Tên người liên hệ:</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Họ tên người bán..."
                className="input-premium pl-9 text-xs"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                disabled={isLimitReached}
              />
              <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Số điện thoại:</label>
            <div className="relative">
              <input
                type="text"
                placeholder="09xx.xxx.xxx"
                className="input-premium pl-9 text-xs"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                disabled={isLimitReached}
              />
              <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn-premium w-full py-3 text-xs font-bold"
          disabled={isLimitReached}
        >
          ĐĂNG BÀI RAO BÁN BẤT ĐỘNG SẢN MỚI
        </button>
      </form>

    </div>
  );
}

export default PostListing;
