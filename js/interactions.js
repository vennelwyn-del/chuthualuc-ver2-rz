/**
 * TƯƠNG TÁC GIAO DIỆN: MENU TRƯỢT, TAB LỌC, MẪU LỆNH, LIGHTBOX & NAV TRACKER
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
      meta: "Kích hoạt cưỡng chế an ninh — Chu Thừa Lục",
    },
    boundary: {
      text: "“Nếu đó là điều cậu chủ muốn, tôi sẽ không từ chối. Nhưng cậu chủ nên nhớ rõ tôi là gì trong căn nhà này.”",
      meta: "Ranh giới chủ – tớ — Chu Thừa Lục",
    },
    daily: {
      text: "“Sương trên đỉnh xuống dày rồi, trà Phổ Nhĩ vừa ấm, cậu chủ uống một chén cho đỡ lạnh.”",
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

  // --- Mẫu hiển thị Lệnh tương tác ---
  const CMD_SAMPLES = {
    tinnhan: `📱 SIGNAL ENCRYPTED — ĐIỆN THOẠI CÁ NHÂN
━━━━━━━━━━━━
🔒 [TIN NHẮN GẦN NHẤT]
▸ Chu Thừa Lục | 23:15
  “Xe đã chờ dưới hầm B2. Đường hầm vượt cảng phía tây đang kẹt, đi lối cũ.”
▸ A Kiệt | 22:40
  “Bên võ quán vừa thu dọn xong, chưa thấy người lạ lảng vảng quanh cổng.”`,
    bando: `🗺️ ĐỊNH VỊ HỒNG KÔNG — TRẠNG THÁI AN NINH
━━━━━━━━━━━━
▸ Đang ở: Đỉnh Thái Bình · Tư dinh Gia tộc
▸ Thời tiết & Tầm nhìn: Mưa đêm rải rác, sương mù dày
▸ Mức cảnh báo bề mặt: Yên ắng
▸ Lộ trình gần nhất: Xuống dốc Trung Hoàn (~15–20 phút lái xe)`,
    tinmat: `🗞️ HƯƠNG CẢNG — MẶT NỔI & TÌNH BÁO NGẦM
━━━━━━━━━━━━
📰 Báo mạng Hồng Kông:
• “Cảng Kwai Chung tăng cường kiểm tra hải quan đêm nay do thời tiết xấu.”
🕶️ Kênh giới ngầm:
• “Phía Hòa Hưng Xã đang rục rịch đổi tuyến hàng qua Ma Cao cuối tuần này.”`,
    skip: `⏩ TUA NHANH THỜI GIAN (!skip)
━━━━━━━━━━━━
Cú pháp: !skip [Khoảng thời gian] [Việc làm nền]
Ví dụ: !skip 3 tiếng nghỉ ngơi tại tư dinh
→ Hệ thống tự đồng bộ đồng hồ HUD và trạng thái vết thương; tự động ngắt ngay nếu phát sinh biến cố.`,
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