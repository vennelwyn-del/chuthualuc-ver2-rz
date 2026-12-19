/**
 * TƯƠNG TÁC GIAO DIỆN: MENU TRƯỢT, TAB LỌC, 6 MẪU LỆNH, LIGHTBOX & NAV TRACKER
 */
document.addEventListener("DOMContentLoaded", () => {
  // --- Toast Helper ---
  let toastTimer = null;
  window.showToast = (msg) => {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  };

  // --- Drawer Menu ---
  const drawer = document.getElementById("navDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const closeDrawer = () => {
    drawer?.classList.remove("open");
    backdrop?.classList.remove("open");
  };
  document.getElementById("drawerOpenBtn")?.addEventListener("click", () => {
    drawer?.classList.add("open");
    backdrop?.classList.add("open");
  });
  document.getElementById("drawerCloseBtn")?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);
  drawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

  // --- Highlight Active Nav Section ---
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && navLinks.length) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }

  // --- Lọc Tab Diện mạo & Trang phục ---
  const filterBtns = document.querySelectorAll("[data-wardrobe-filter]");
  const wardrobeCards = document.querySelectorAll(".wardrobe-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.wardrobeFilter;
      wardrobeCards.forEach((card) => {
        const match = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("hidden-item", !match);
      });
    });
  });

  // --- Tab Lời thoại ---
  const QUOTES = {
    duty: {
      text: "“Đường cũ có chốt kiểm tra rồi. Tôi rẽ sang lối Kwai Chung, chậm mười phút nhưng sạch đuôi.”",
      meta: "Khoang xe chống đạn · Cửu Long — Chu Thừa Lục",
    },
    strict: {
      text: "“Cậu muốn chết thì chọn ngày tôi không còn đứng cạnh. Còn bây giờ, đi theo tôi.”",
      meta: "Khi phá vỡ vòng bảo vệ — Chu Thừa Lục",
    },
    boundary: {
      text: "“Nếu đó là điều cậu chủ muốn, tôi sẽ không từ chối. Nhưng cậu chủ nên nhớ rõ tôi là gì trong căn nhà này.”",
      meta: "Ranh giới chủ – tớ — Chu Thừa Lục",
    },
    daily: {
      text: "“Sương trên Đỉnh Thái Bình xuống dày rồi, trà Phổ Nhĩ vừa ấm, cậu chủ uống một chén cho đỡ lạnh.”",
      meta: "Tư dinh Đỉnh Thái Bình — Chu Thừa Lục",
    },
  };

  const quoteTextEl = document.getElementById("quoteText");
  const quoteMetaEl = document.getElementById("quoteMeta");
  document.querySelectorAll("[data-quote-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-quote-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const item = QUOTES[btn.dataset.quoteTab];
      if (item && quoteTextEl && quoteMetaEl) {
        quoteTextEl.textContent = item.text;
        quoteMetaEl.textContent = item.meta;
      }
    });
  });

  // --- Mẫu hiển thị 6 Lệnh tương tác (Đồng bộ Ver 2 Final) ---
  const CMD_SAMPLES = {
    tinnhan: `╭──────────────────────────╮
│ 📱 ĐƯỜNG DÂY MÃ HÓA      │
│    ĐIỆN THOẠI CÁ NHÂN    │
╰──────────────────────────╯
◈ TIN NHẮN CHƯA ĐỌC / GẦN NHẤT
▸ Chu Thừa Lục  •  23:15
  “ Xe đã chờ dưới hầm bãi đỗ. Đường hầm Tây đang kẹt, tôi đi lối cũ. ”
▸ A Kiệt  •  22:40
  “ Võ quán vừa thu dọn xong, chưa thấy người lạ lảng vảng quanh cổng. ”
────────────
◈ NHÓM BẢO MẬT & NHẬT KÝ GỌI
• Nhóm Cận vệ: “Đã đổi lịch trực ca đêm tại Đỉnh Thái Bình.”
• Nhật ký gọi: Không có cuộc gọi nhỡ
────────────────────────────`,

    tinmat: `🗞️ HƯƠNG CẢNG — MẶT NỔI & MẠNG LƯỚI TÌNH BÁO NGẦM
──────────────────────────
📰 BÁO MẠNG CÔNG KHAI HỒNG KÔNG
• ◈ Cảng Kwai Chung siết kiểm tra đêm • 21:30
  “ Lực lượng tuần tra tăng cường rà soát tàu hàng ra vào do sương muối dày. ”
• ◈ Đường hầm vượt Duy Cảng • 22:10
  “ Đường hầm Hồng Khám ùn ứ cục bộ hướng sang Cửu Long. ”

🕶️ KÊNH TÌNH BÁO NGẦM & THẢO LUẬN GIỚI
• ▸ @Tai_Mắt_Cửu_Long • [Cảng Kwai Chung]
  “ Người của Hòa Hưng Xã đang rục rịch đổi tuyến tàu ma qua Ma Cao. ”
  ↳ @Kẻ_Đưa_Tin_Đường_Khẩu • [Nội khu]
    “ Phe Khải Thiếu vừa hẹn kiểm toán sổ sách đầu tuần tới. ”
    ↳ @Ẩn_Danh_Trung_Hoàn • [Ghi nhận Tổ O]
      “ Xe của Thanh tra Lý vừa rẽ qua đoạn dốc Bán Sơn lúc chập tối. ”`,

    bando: `╭──────────────────────────╮
│ 🗺️ ĐỊNH VỊ HƯƠNG CẢNG    │
│    TRẠNG THÁI AN NINH    │
╰──────────────────────────╯
◈ Đang ở: Đỉnh Thái Bình · Tư dinh Gia tộc
◈ Thời tiết: Mưa đêm rải rác, sương muối dày
◈ Cảnh báo: Yên ắng
◈ Lộ trình: Đổ dốc xuống Bán Sơn / Trung Hoàn (~15–20 phút lái xe)
────────────────────────────`,

    skip: `╭──────────────────────────╮
│ ⏩ TUA NHANH THỜI GIAN   │
│    LỆNH !skip            │
╰──────────────────────────╯
◈ Cú pháp: !skip [thời gian] [hoạt động]
▸ Ví dụ: !skip 3 tiếng nghỉ ngơi tại tư dinh
────────────
• Tự động cập nhật đồng hồ HUD, ca trực cận vệ và mức hồi phục vết thương.
• Hệ thống sẽ dừng ngay tại biến cố nếu giữa chừng có phục kích hoặc triệu tập.`,

    tomtat: `╭──────────────────────────╮
│ 🗂️ HỒ SƠ MẬT             │
│    TÓM TẮT TIẾN TRÌNH    │
╰──────────────────────────╯
◈ Mốc hiện tại: Turn X | [Giờ, Ngày/Tháng] | [Địa điểm]
────────────
◈ DIỄN BIẾN CỐT LÕI
▸ Ghi lại ngắn gọn các cột mốc chính bạn đã trực tiếp trải qua.
────────────
◈ CỤC DIỆN & QUAN HỆ
• Chu Thừa Lục: Khoảng cách chủ–tớ, xưng hô & chuyển biến đã thấy
• Thế lực: Lão Gia / Minh Khải / Hòa Hưng Xã / Tổ O hiện tại
• Manh mối ĐÃ TỰ PHÁT HIỆN: Chỉ ghi chi tiết bạn đã tự tay kiểm tra
────────────────────────────`,

    ooc: `╭──────────────────────────╮
│ 🛠️ ĐIỀU CHỈNH OOC        │
│    LỆNH /ooc [yêu cầu]   │
╰──────────────────────────╯
◈ Cú pháp: /ooc [yêu cầu chỉnh sửa nhịp truyện hoặc bối cảnh]
▸ Ví dụ: /ooc Chỉnh lại lúc này đang ở hậu sảnh võ quán thay vì trên xe
────────────
• Nếu hợp lệ: Đồng bộ và viết lại mượt mà.
• Nếu ép phá vỡ diễn biến tự nhiên hoặc đòi mở khóa sớm bí mật chưa tới lúc: Hệ thống sẽ đề xuất hướng nhập vai phù hợp.`,
  };

  const cmdPreviewEl = document.getElementById("cmdPreview");
  document.querySelectorAll("[data-cmd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cmd]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (cmdPreviewEl) cmdPreviewEl.textContent = CMD_SAMPLES[btn.dataset.cmd] || "";
    });
  });

  // --- Lightbox ---
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  document.querySelectorAll(".zoomable-frame").forEach((frame) => {
    frame.addEventListener("click", () => {
      const img = frame.querySelector("img.loaded");
      if (!img) return;
      if (lightboxImg) lightboxImg.src = img.src;
      lightbox?.classList.add("open");
    });
  });
  document.getElementById("lightboxClose")?.addEventListener("click", () => lightbox?.classList.remove("open"));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });
});