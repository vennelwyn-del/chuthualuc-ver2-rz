/**
 * CẤU HÌNH ĐƯỜNG LINK & TÀI NGUYÊN — CHU THỪA LỤC
 * Chỉnh sửa các đường link bên dưới trước khi đưa lên GitHub Pages.
 */
window.SITE_CONFIG = {
  links: {
    mainWebsite: "https://vennelwyn-del.github.io/Baoungdoinhau/", // Link về Website tổng của bạn
    aiStudio: "https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221J4mIV0etd67DenZAfTArnsGihzKSeI3t%22%5D,%22action%22:%22open%22,%22userId%22:%22114854970864132339618%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing", // Link mở prompt Chu Thừa Lục trên Google AI Studio
  },

  media: {
    bgVideo: "assets/bgvideo.mp4",           // Video nền .mp4 (hiển thị cả ở Gate & trong trang)
    heroPortrait: "assets/hero-portrait.png", // Ảnh chân dung Chu Thừa Lục (tỉ lệ dọc 3:4)
  },

  wardrobeImages: {
    suit: "assets/suit.png",       // Âu phục đen & đồng hồ cơ
    hakama: "assets/hakama.png",   // Bộ hakama trắng ở Võ quán Kiếm đạo
    coat: "assets/coat.png",       // Áo măng tô / thường phục đêm mưa
    ring: "assets/ring.png",       // Chi tiết chiếc nhẫn ngón út & bàn tay
  },

  locationImages: {
    peak: "assets/peak.png",       // Đỉnh Thái Bình
    dojo: "assets/dojo.png",       // Võ quán Kiếm đạo (Bán Sơn / Trung Hoàn)
    kowloon: "assets/kowloon.png", // Bến cảng Cửu Long & Hầm B2
    clinic: "assets/clinic.png",   // Phòng khám kín Trung Hoàn
  },

  // Ảnh cho dàn NPC (bỏ file ảnh vào assets/npcs/ hoặc dán link ảnh trực tiếp)
  npcImages: {
    laoGia: "assets/lao-gia.png",           // Lão Gia (62 tuổi)
    minhKhai: "assets/minh-khai.png",       // Minh Khải
    nhiThuc: "assets/nhi-thuc.png",         // Nhị Thúc (54 tuổi)
    aKiet: "assets/a-kiet.png",             // Trình Kiệt / A Kiệt (27 tuổi)
    onDu: "assets/on-du.png",               // Bác sĩ Ôn Dữ (34 tuổi)
    dongCa: "assets/dong-ca.png",           // Tạ Chấn Đông / Đông Ca (45 tuổi)
    lyKinhTham: "assets/ly-kinh-tham.png",  // Thanh tra Lý Kính Thâm (38 tuổi)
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
      caption: "“Cậu chủ, ngoài trời đang mưa, đừng vội, khoác thêm áo rồi hãy xuống xe. Đường tôi xem hết rồi, không sao đâu.”",
      duration: "0:08",
      src: "assets/v1.mp3",
    },
    {
      id: "v2",
      title: "02 · Chột dạ",
      caption: "“Không, tôi đâu có nhìn. Cổ áo cậu bị lệch thôi… đừng để ý.”",
      duration: "0:07",
      src: "assets/v2.mp3",
    },
    {
      id: "v3",
      title: "03 · Nhẹ nhõm, trêu đùa",
      caption: "“Cuối cùng cũng tạnh mưa rồi. Cậu chủ, giờ này vẫn chưa ngủ, đói bụng rồi à? Quán mì hoành thánh đầu phố vẫn còn mở, xuống làm một bát nóng không?”",
      duration: "0:11",
      src: "assets/v3.mp3",
    },
    {
      id: "v4",
      title: "04 · 18+",
      caption: "“Mm… khoan đã… Đã bảo đừng cắn lên cổ rồi mà… để lại dấu đấy…”",
      duration: "0:10",
      src: "assets/v4.mp3",
    },
  ],
};