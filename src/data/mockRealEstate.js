// Dữ liệu mẫu các tin đăng bất động sản cao cấp tại Việt Nam
export const initialListings = [
  {
    id: 'bds-1',
    title: 'Căn hộ Duplex Vinhomes Golden River - Quận 1',
    type: 'apartment',
    location: 'TP. Hồ Chí Minh',
    district: 'Quận 1',
    price: '28.5 tỷ',
    priceVal: 28500000000,
    area: 120,
    status: 'selling',
    vip: true,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&auto=format&fit=crop&q=60',
    desc: 'Căn hộ Duplex sang trọng bậc nhất Sài Gòn, view trực diện sông Sài Gòn và bán đảo Thủ Thiêm. Full nội thất nhập khẩu cao cấp từ Đức.',
    contactName: 'Trần Minh Quân',
    contactPhone: '0901.234.567',
    dateAdded: '02/06/2026'
  },
  {
    id: 'bds-2',
    title: 'Biệt thự Đơn lập Ciputra Nam Thăng Long - Tây Hồ',
    type: 'villa',
    location: 'Hà Nội',
    district: 'Tây Hồ',
    price: '65.0 tỷ',
    priceVal: 65000000000,
    area: 350,
    status: 'selling',
    vip: true,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=60',
    desc: 'Biệt thự sang trọng nằm trong khu đô thị Ciputra Tây Hồ. Sân vườn rộng rãi, hồ bơi riêng, nằm sát sân golf nội khu.',
    contactName: 'Nguyễn Hương Giang',
    contactPhone: '0988.765.432',
    dateAdded: '01/06/2026'
  },
  {
    id: 'bds-3',
    title: 'Shophouse Địa Trung Hải Sun Premier Land - Nam Phú Quốc',
    type: 'shophouse',
    location: 'Kiên Giang',
    district: 'Phú Quốc',
    price: '18.2 tỷ',
    priceVal: 18200000000,
    area: 95,
    status: 'selling',
    vip: false,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=60',
    desc: 'Shophouse view biển trực diện nằm trong tổ hợp Sunset Town. Tiềm năng kinh doanh homestay, nhà hàng hoặc spa cực lớn.',
    contactName: 'Lê Hoài Nam',
    contactPhone: '0912.888.999',
    dateAdded: '02/06/2026'
  },
  {
    id: 'bds-4',
    title: 'Căn Hộ Masteri Thảo Điền - Tòa T5 View Sông',
    type: 'apartment',
    location: 'TP. Hồ Chí Minh',
    district: 'Quận 2',
    price: '5.2 tỷ',
    priceVal: 5200000000,
    area: 76,
    status: 'selling',
    vip: false,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&auto=format&fit=crop&q=60',
    desc: 'Căn hộ 2 phòng ngủ view sông Sài Gòn lộng gió. Đầy đủ tiện ích hồ bơi, phòng gym, trung tâm thương mại Vincom Mega Mall sát bên.',
    contactName: 'Nguyễn Văn Hùng',
    contactPhone: '0933.111.222',
    dateAdded: '30/05/2026'
  },
  {
    id: 'bds-5',
    title: 'Đất Nền Ven Biển Hòa Xuân - Ngũ Hành Sơn',
    type: 'land',
    location: 'Đà Nẵng',
    district: 'Ngũ Hành Sơn',
    price: '4.8 tỷ',
    priceVal: 4800000000,
    area: 100,
    status: 'selling',
    vip: false,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&auto=format&fit=crop&q=60',
    desc: 'Lô đất nền sạch đẹp, hướng Đông Nam lộng gió. Hạ tầng điện nước âm hoàn chỉnh, đường rộng 7.5m lề đường 4m.',
    contactName: 'Phạm Thanh Thảo',
    contactPhone: '0905.999.888',
    dateAdded: '29/05/2026'
  },
  {
    id: 'bds-6',
    title: 'Nhà Phố Mặt Tiền Đường Nguyễn Trãi - Quận 5',
    type: 'house',
    location: 'TP. Hồ Chí Minh',
    district: 'Quận 5',
    price: '42.0 tỷ',
    priceVal: 42000000000,
    area: 80,
    status: 'selling',
    vip: true,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=60',
    desc: 'Vị trí đắc địa kinh doanh sầm uất, nhà 1 trệt 3 lầu kiên cố. Đang cho thương hiệu thời trang thuê 80 triệu/tháng.',
    contactName: 'Hoàng Quốc Việt',
    contactPhone: '0909.888.777',
    dateAdded: '02/06/2026'
  }
];

// Dữ liệu tin tức cào mẫu về thị trường Bất động sản Việt Nam
export const initialNews = [
  {
    id: 'news-1',
    title: 'TP.HCM duyệt quy hoạch chi tiết Khu đô thị sáng tạo Thủ Đức',
    source: 'CafeF',
    summary: 'Chủ tịch UBND TP.HCM vừa chính thức ký duyệt đồ án quy hoạch phân khu tỷ lệ 1/2000 khu đô thị sáng tạo phía Đông, thúc đẩy các dự án căn hộ công nghệ cao tại Quận 9 và Thủ Đức.',
    url: '#',
    date: '02/06/2026'
  },
  {
    id: 'news-2',
    title: 'Lãi suất vay mua nhà giảm sâu kỷ lục, kích thích dòng tiền quay lại BĐS',
    source: 'VnExpress',
    summary: 'Nhóm ngân hàng quốc doanh (Big 4) tiếp tục hạ lãi suất cho vay mua nhà ưu đãi năm đầu tiên xuống chỉ còn 4.8 - 5.2%/năm, mức thấp nhất trong vòng 10 năm trở lại đây.',
    url: '#',
    date: '01/06/2026'
  },
  {
    id: 'news-3',
    title: 'Thị trường đất nền ven biển Đà Nẵng - Quảng Nam ghi nhận giao dịch tăng mạnh',
    source: 'Batdongsan.com.vn',
    summary: 'Sau nhiều tháng đi ngang, phân khúc đất nền sổ đỏ quanh sông Cổ Cò và trục đường ven biển Võ Nguyên Giáp bất ngờ ghi nhận thanh khoản cải thiện với lượng hồ sơ công chứng tăng 35%.',
    url: '#',
    date: '31/05/2026'
  },
  {
    id: 'news-4',
    title: 'Hà Nội đẩy nhanh tiến độ hoàn thành đường Vành đai 4 vào cuối năm nay',
    source: 'Nhịp Sống Thị Trường',
    summary: 'Dự án giao thông trọng điểm Vành đai 4 - Vùng Thủ đô đang được tăng tốc thi công 3 ca liên tục, kéo theo làn sóng đầu tư đất nền vùng ven như Hoài Đức, Mê Linh, Sóc Sơn.',
    url: '#',
    date: '30/05/2026'
  }
];

// Chỉ số giá bất động sản lịch sử (Triệu VND / m2) tại 3 thành phố lớn
export const priceIndexData = {
  months: ['Tháng 12', 'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5'],
  hanoi: [42.5, 43.8, 45.2, 47.0, 46.5, 48.5],
  hcm: [68.0, 69.5, 71.0, 72.8, 72.2, 74.5],
  danang: [28.5, 29.0, 29.8, 30.5, 30.0, 31.8]
};
