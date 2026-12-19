/**
 * TRÌNH ĐIỀN & SAO CHÉP MẪU HỒ SƠ THIẾU GIA (TURN 0 — TỰ DO ĐIỀN BỐI CẢNH)
 */
document.addEventListener("DOMContentLoaded", () => {
  const fieldsBox = document.getElementById("profileFields");
  const previewBox = document.getElementById("templatePreview");
  const modeToggleBtn = document.getElementById("toggleFormMode");
  const resetBtn = document.getElementById("resetFormBtn");
  const copyBtn = document.getElementById("copyProfileBtn");
  const openingChips = document.querySelectorAll("[data-opening-preset]");

  const inputs = {
    fullName: document.getElementById("fFullName"),
    clanName: document.getElementById("fClanName"),
    age: document.getElementById("fAge"),
    pronoun: document.getElementById("fPronoun"),
    addressing: document.getElementById("fAddressing"),
    rank: document.getElementById("fRank"),
    build: document.getElementById("fBuild"),
    face: document.getElementById("fFace"),
    scent: document.getElementById("fScent"),
    personality: document.getElementById("fPersonality"),
    nsfwMode: document.getElementById("fNsfwMode"),
    secret: document.getElementById("fSecret"),
    opening: document.getElementById("fOpening"),
  };

  const DEFAULTS = {
    fullName: "Thẩm Duật Thần",
    clanName: "Thẩm gia",
    age: "24",
    pronoun: "cậu",
    addressing: "Tôi - Anh / Lục",
    rank: "Con thứ quản lý Võ quán & tuyến cảng đêm, giằng co với Anh hai Minh Khải và Nhị Thúc",
    build: "Cao 1m81, vóc dáng cân đối rắn rỏi",
    face: "Ánh mắt sắc lạnh khó đoán, thần thái điềm nhiên đầy áp lực",
    scent: "Whisky khói, thuốc lá nhẹ, gỗ đàn hương",
    personality: "Thâm trầm với kẻ thù, với Lục mang tính kiểm soát/chiếm hữu cao, thích thăm dò ranh giới và có chút S nhẹ",
    nsfwMode: "[1] Tiết chế / Điện ảnh Noir",
    secret: "Tự động",
    opening: "Tự động",
  };

  const valOrPlaceholder = (el, fallback) => {
    const v = el?.value?.trim();
    return v ? v : fallback;
  };

  const syncOpeningChips = () => {
    const cur = inputs.opening?.value?.trim() || "";
    openingChips.forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.openingPreset === cur);
    });
  };

  const buildTemplateText = () => {
    return `‿̩͙⊱༒︎༻𐙚 HỒ SƠ THIẾU GIA 𐙚༺༒︎⊰‿̩͙

,˚˙✧˖° I. ĐỊNH DANH THIẾU GIA 𓂃 ࣪ ִֶָ🪽་༘࿐

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Họ và tên đầy đủ: ${valOrPlaceholder(inputs.fullName, "[Nhập họ tên]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Tên Gia tộc Mafia: ${valOrPlaceholder(inputs.clanName, "[Nhập Họ/Tên Gia tộc]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Tuổi (Bắt buộc 18–35 tuổi): ${valOrPlaceholder(inputs.age, "[18–35]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Giới tính & Vị trí: Nam | Mặc định Top (Công — Niên hạ)

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Đại từ ngôi thứ 3 dùng trong lời dẫn & HUD: ${valOrPlaceholder(inputs.pronoun, "cậu")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Cách xưng hô với Chu Thừa Lục: ${valOrPlaceholder(inputs.addressing, "Tôi - Anh / Lục")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Vị thế tranh quyền thừa kế: ${valOrPlaceholder(inputs.rank, "[Tự động]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Ngoại hình, Hình thể & Mùi hương:
   ▸ Chiều cao & Vóc dáng: ${valOrPlaceholder(inputs.build, "[Tự động]")}
   ▸ Gương mặt & Thần thái: ${valOrPlaceholder(inputs.face, "[Tự động]")}
   ▸ Mùi hương đặc trưng: ${valOrPlaceholder(inputs.scent, "[Tự động]")}

˚────୨ৎ────ִֶָ

,｡ꫂ᭪݁｡ II. TÍNH CÁCH, GU 18+ & MỞ MÀN ,,🪽་༘

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Tính cách & Cách đối xử với Chu Thừa Lục: ${valOrPlaceholder(inputs.personality, "[Tự động]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Gu ngôn ngữ cảnh 18+: ${inputs.nsfwMode?.value || "[1] Tiết chế / Điện ảnh Noir"}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Bí mật cá nhân & Thân phận ẩn: ${valOrPlaceholder(inputs.secret, "Tự động")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Bối cảnh Mở màn: ${valOrPlaceholder(inputs.opening, "Tự động")}

˚────୨ৎ────ִֶָ`;
  };

  const syncPreview = () => {
    if (previewBox) previewBox.textContent = buildTemplateText();
    syncOpeningChips();
  };

  const applyDefaults = () => {
    Object.keys(DEFAULTS).forEach((k) => {
      if (inputs[k]) inputs[k].value = DEFAULTS[k];
    });
    syncPreview();
  };

  // Bấm gợi ý nhanh để điền vào ô tự do Bối cảnh Mở màn
  openingChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      if (inputs.opening) {
        inputs.opening.value = chip.dataset.openingPreset || "Tự động";
        inputs.opening.focus();
      }
      syncPreview();
    });
  });

  let isFormVisible = true;
  modeToggleBtn?.addEventListener("click", () => {
    isFormVisible = !isFormVisible;
    fieldsBox?.classList.toggle("hidden", !isFormVisible);
    previewBox?.classList.toggle("active", !isFormVisible);
    modeToggleBtn.textContent = isFormVisible ? "👁 Xem văn bản mẫu" : "✎ Điền trực tiếp";
    syncPreview();
  });

  Object.values(inputs).forEach((el) => {
    el?.addEventListener("input", syncPreview);
    el?.addEventListener("change", syncPreview);
  });

  resetBtn?.addEventListener("click", () => {
    applyDefaults();
    window.showToast?.("Đã khôi phục mẫu gợi ý mặc định.");
  });

  copyBtn?.addEventListener("click", async () => {
    const ageNum = Number(inputs.age?.value);
    if (!ageNum || ageNum < 18 || ageNum >= 36) {
      window.showToast?.("Lưu ý: Tuổi nhân vật bắt buộc từ 18 đến 35 (nhỏ hơn Chu Thừa Lục 36 tuổi).");
      inputs.age?.focus();
      return;
    }
    const text = buildTemplateText();
    try {
      await navigator.clipboard.writeText(text);
      window.showToast?.("Đã sao chép Hồ sơ Thiếu gia! Dán vào khung chat để mở Turn 1.");
    } catch {
      window.showToast?.("Không thể tự sao chép, hãy chuyển sang 'Xem văn bản mẫu' để copy thủ công.");
    }
  });

  applyDefaults();
});