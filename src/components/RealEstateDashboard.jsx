import React, { useState } from 'react';
import { Search, MapPin, Maximize, Phone, X, Award, ShieldCheck } from 'lucide-react';

function RealEstateDashboard({ listings, onSelectListing }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');

  // Detail Modal State
  const [selectedListing, setSelectedListing] = useState(null);

  const getPropertyTypeLabel = (t) => {
    switch (t) {
      case 'apartment': return '🏢 Căn hộ';
      case 'villa': return '🏰 Biệt thự';
      case 'shophouse': return '🏪 Shophouse';
      case 'land': return '🏞️ Đất nền';
      case 'house': return '🏡 Nhà phố';
      default: return '🏡 BĐS';
    }
  };

  const filteredListings = listings.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    const matchesLocation = locationFilter === 'all' || item.location === locationFilter;
    return matchesSearch && matchesType && matchesLocation;
  });

  // Sort logic
  const sortedListings = [...filteredListings].sort((a, b) => {
    // Keep VIP listings always first
    if (a.vip && !b.vip) return -1;
    if (!a.vip && b.vip) return 1;

    if (sortOrder === 'newest') return b.id.localeCompare(a.id); // Simple mock newest sorting
    if (sortOrder === 'price-asc') return a.priceVal - b.priceVal;
    if (sortOrder === 'price-desc') return b.priceVal - a.priceVal;
    return 0;
  });

  return (
    <div className="space-y-5 w-full text-left">
      
      {/* Search & Advanced Filters Panel */}
      <div className="panel-premium space-y-4">
        {/* Search bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Tìm kiếm dự án, căn hộ, biệt thự, vị trí..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-premium pl-10 text-xs py-2.5"
          />
          <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-slate-500" />
        </div>

        {/* Triple filter row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 block uppercase">Loại hình:</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="input-premium py-2 px-2 text-xs"
            >
              <option value="all">🌟 Tất cả loại hình</option>
              <option value="apartment">🏢 Căn hộ</option>
              <option value="villa">🏰 Biệt thự</option>
              <option value="house">🏡 Nhà phố</option>
              <option value="shophouse">🏪 Shophouse</option>
              <option value="land">🏞️ Đất nền</option>
            </select>
          </div>

          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 block uppercase">Khu vực:</span>
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="input-premium py-2 px-2 text-xs"
            >
              <option value="all">📍 Toàn quốc</option>
              <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
              <option value="Hà Nội">Hà Nội</option>
              <option value="Đà Nẵng">Đà Nẵng</option>
              <option value="Kiên Giang">Kiên Giang (Phú Quốc)</option>
            </select>
          </div>

          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 block uppercase">Sắp xếp:</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="input-premium py-2 px-2 text-xs"
            >
              <option value="newest">🕒 Tin mới nhất</option>
              <option value="price-asc">💵 Giá: Thấp đến Cao</option>
              <option value="price-desc">💵 Giá: Cao đến Thấp</option>
            </select>
          </div>
        </div>
      </div>

      {/* Promoted Enterprise Sponsor Banner Ad */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950/60 p-4.5 rounded-3xl border border-indigo-500/20 flex flex-col sm:flex-row justify-between items-center gap-3.5 relative overflow-hidden shadow-2xl">
        {/* Glow vector effect */}
        <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500/10 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="space-y-1 flex-1 text-center sm:text-left z-10">
          <span className="text-[9px] bg-indigo-500/20 text-indigo-400 font-extrabold px-2.5 py-0.5 rounded-full border border-indigo-500/30 uppercase tracking-widest">
            Sponsor
          </span>
          <h4 className="text-sm font-extrabold text-white mt-1">DỰ ÁN KHAI THÁC BIỆT THỰ ĐẢO VƯƠNG GIẢ</h4>
          <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
            Gói Doanh Nghiệp giúp phân phối tin rao của công ty trực tiếp lên các vị trí trung tâm ngoài trang chủ.
          </p>
        </div>

        <button 
          onClick={() => alert("Banner quảng cáo dành cho tài khoản nâng cấp Doanh Nghiệp!")}
          className="btn-premium py-2 px-4.5 text-[10.5px] font-extrabold shrink-0"
        >
          Liên hệ đặt chỗ
        </button>
      </div>

      {/* Listing Directory Grid */}
      {sortedListings.length > 0 ? (
        <div className="listing-grid">
          {sortedListings.map((item) => (
            <div 
              key={item.id}
              onClick={() => setSelectedListing(item)}
              className={`listing-card cursor-pointer animate-fade-in ${
                item.vip ? 'border border-amber-500/30 shadow-lg shadow-amber-500/5' : ''
              }`}
            >
              {/* Image Container with Badges */}
              <div className="listing-img-container">
                <img src={item.image} alt={item.title} className="listing-img" />
                {item.vip && <div className="badge-vip">Tin VIP</div>}
                <div className="badge-type">{getPropertyTypeLabel(item.type)}</div>
              </div>

              {/* Main Content */}
              <div className="listing-content">
                <span className="listing-location flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-indigo-400" />
                  {item.district}, {item.location}
                </span>

                <h4 className="listing-title">{item.title}</h4>

                {/* Specs and Pricing footer */}
                <div className="flex justify-between items-center border-t border-slate-800/80 pt-2.5 mt-auto">
                  <div className="text-left">
                    <span className="text-[9px] text-slate-500 font-bold block uppercase">Mức Giá</span>
                    <span className="text-sm font-black text-emerald-400">{item.price}</span>
                  </div>
                  
                  <div className="text-right flex items-center gap-1 text-[11px] font-bold text-slate-300">
                    <Maximize className="w-3.5 h-3.5 text-slate-500" />
                    {item.area} m²
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-900/40 border border-dashed border-slate-800 rounded-3xl p-4">
          <p className="text-xs text-slate-500 font-bold">Không tìm thấy bất động sản nào khớp với bộ lọc! 🏡</p>
          <p className="text-[10px] text-slate-600 mt-1 font-semibold">Bạn hãy thử xóa từ khóa tìm kiếm hoặc đổi địa điểm lọc khác.</p>
        </div>
      )}

      {/* Listing Detail Popup Modal */}
      {selectedListing && (
        <div className="modal-overlay z-50">
          <div className="modal-content p-0 max-w-md bg-[#0f172a] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
            
            {/* Header image cover */}
            <div className="w-full h-44 relative">
              <img src={selectedListing.image} alt={selectedListing.title} className="w-full h-full object-cover" />
              <button 
                onClick={() => setSelectedListing(null)}
                className="absolute top-4 right-4 bg-slate-900/80 border border-slate-800 text-white rounded-full p-2.5 hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              
              {selectedListing.vip && (
                <span className="absolute top-4 left-4 badge-vip" style={{ position: 'absolute' }}>VIP</span>
              )}
            </div>

            {/* Content info */}
            <div className="p-5 space-y-4 text-left">
              <div>
                <span className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-indigo-400" />
                  {selectedListing.district}, {selectedListing.location}
                </span>
                <h3 className="text-base font-extrabold text-white leading-snug mt-1.5">{selectedListing.title}</h3>
              </div>

              {/* Grid specs */}
              <div className="grid grid-cols-3 gap-3 bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800 text-center font-bold">
                <div>
                  <span className="text-[9px] text-slate-500 block uppercase">Phân loại</span>
                  <span className="text-xs text-white block mt-0.5">{getPropertyTypeLabel(selectedListing.type)}</span>
                </div>
                <div className="border-r border-slate-800 h-6 align-self-center my-auto shrink-0" />
                <div>
                  <span className="text-[9px] text-slate-500 block uppercase">Tổng Giá</span>
                  <span className="text-xs text-emerald-400 block mt-0.5">{selectedListing.price}</span>
                </div>
                <div className="border-r border-slate-800 h-6 align-self-center my-auto shrink-0" />
                <div>
                  <span className="text-[9px] text-slate-500 block uppercase">Diện tích</span>
                  <span className="text-xs text-white block mt-0.5">{selectedListing.area} m²</span>
                </div>
              </div>

              {/* Story Description */}
              <p className="text-xs text-slate-400 font-semibold leading-relaxed text-justify">
                {selectedListing.desc}
              </p>

              {/* Contact broker card */}
              <div className="bg-gradient-to-r from-indigo-950/40 to-slate-950/60 p-4 rounded-2xl border border-indigo-500/20 flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center p-1.5">
                    <ShieldCheck className="w-full h-full text-indigo-400" />
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 block uppercase font-bold">Môi giới phụ trách</span>
                    <strong className="text-xs text-white block leading-tight">{selectedListing.contactName}</strong>
                  </div>
                </div>

                <a 
                  href={`tel:${selectedListing.contactPhone}`}
                  className="btn-premium py-2 px-4 text-xs font-bold"
                  onClick={() => alert(`Đang giả lập kết nối cuộc gọi tới môi giới ${selectedListing.contactName}: ${selectedListing.contactPhone}`)}
                >
                  <Phone className="w-3.5 h-3.5" />
                  Gọi điện
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default RealEstateDashboard;
