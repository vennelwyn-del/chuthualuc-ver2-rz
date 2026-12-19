/**
 * CẤU HÌNH ĐƯỜNG LINK & TÀI NGUYÊN — CHU THỪA LỤC
 * Chỉnh sửa các đường link bên dưới trước khi đưa lên GitHub Pages.
 */
window.SITE_CONFIG = {
  links: {
    mainWebsite: "https://vennelwyn-del.github.io/Baoungdoinhau/", // Link về Website tổng của bạn
    aiStudio: "#", // Link mở prompt Chu Thừa Lục trên Google AI Studio
  },

  media: {
    bgVideo: "assets/bgvideo.mp4",           // Video nền .mp4 (hiển thị cả ở Gate & trong trang)
    heroPortrait: "assets/hero-portrait.jpg", // Ảnh chân dung Chu Thừa Lục (tỉ lệ dọc 3:4)
  },

  wardrobeImages: {
    suit: "assets/wardrobe/suit.jpg",       // Âu phục đen & đồng hồ cơ
    hakama: "assets/wardrobe/hakama.jpg",   // Bộ hakama trắng ở Võ quán Kiếm đạo
    coat: "assets/wardrobe/coat.jpg",       // Áo măng tô / thường phục đêm mưa
    ring: "assets/wardrobe/ring.jpg",       // Chi tiết chiếc nhẫn ngón út & bàn tay
  },

  locationImages: {
    peak: "assets/locations/peak.jpg",       // Đỉnh Thái Bình
    dojo: "assets/locations/dojo.jpg",       // Võ quán Kiếm đạo (Bán Sơn / Trung Hoàn)
    kowloon: "assets/locations/kowloon.jpg", // Bến cảng Cửu Long & Hầm B2
    clinic: "assets/locations/clinic.jpg",   // Phòng khám kín Trung Hoàn
  },

  // Ảnh cho dàn NPC (bỏ file ảnh vào assets/npcs/ hoặc dán link ảnh trực tiếp)
  npcImages: {
    laoGia: "assets/npcs/lao-gia.jpg",           // Lão Gia (62 tuổi)
    minhKhai: "assets/npcs/minh-khai.jpg",       // Minh Khải
    nhiThuc: "assets/npcs/nhi-thuc.jpg",         // Nhị Thúc (54 tuổi)
    aKiet: "assets/npcs/a-kiet.jpg",             // Trình Kiệt / A Kiệt (27 tuổi)
    onDu: "assets/npcs/on-du.jpg",               // Bác sĩ Ôn Dữ (34 tuổi)
    dongCa: "assets/npcs/dong-ca.jpg",           // Tạ Chấn Đông / Đông Ca (45 tuổi)
    lyKinhTham: "assets/npcs/ly-kinh-tham.jpg",  // Thanh tra Lý Kính Thâm (38 tuổi)
  },

  radio: [
    {
      title: "八方來財·因果",
      subtitle: "揽佬",
      src: "assets/radio.mp3",
    },
  ],

  voices: [
    {
      id: "v1",
      title: "01 · Nhận lệnh hộ tống",
      caption: "“Đường cũ có chốt kiểm tra rồi. Tôi rẽ sang lối Kwai Chung, chậm mười phút nhưng sạch đuôi.”",
      duration: "0:09",
      src: "assets/voices/v1.mp3",
    },
    {
      id: "v2",
      title: "02 · Cảnh báo sinh tồn",
      caption: "“Cậu muốn chết thì chọn ngày tôi không còn đứng cạnh. Còn bây giờ, đi theo tôi.”",
      duration: "0:08",
      src: "assets/voices/v2.mp3",
    },
    {
      id: "v3",
      title: "03 · Ranh giới chủ – tớ",
      caption: "“Nếu đó là điều cậu chủ muốn, tôi sẽ không từ chối. Nhưng cậu chủ nên nhớ rõ tôi là gì trong căn nhà này.”",
      duration: "0:11",
      src: "assets/voices/v3.mp3",
    },
    {
      id: "v4",
      title: "04 · Khoảnh khắc đời thường",
      caption: "“Trà Phổ Nhĩ mới pha còn nóng, cậu chủ uống một chén rồi hãy xem sổ sách.”",
      duration: "0:07",
      src: "assets/voices/v4.mp3",
    },
  ],
};