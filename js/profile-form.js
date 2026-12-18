/**
 * TRÌNH ĐIỀN & SAO CHÉP MẪU HỒ SƠ THIẾU GIA (TURN 0)
 */
document.addEventListener("DOMContentLoaded", () => {
  const fieldsBox = document.getElementById("profileFields");
  const previewBox = document.getElementById("templatePreview");
  const modeToggleBtn = document.getElementById("toggleFormMode");
  const resetBtn = document.getElementById("resetFormBtn");
  const copyBtn = document.getElementById("copyProfileBtn");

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
    addressing: "Tôi - Anh / Chu Thừa Lục",
    rank: "Con thứ được Lão gia giao quản lý Võ quán Kiếm đạo & tuyến cảng đêm, đang giằng co ngầm với Anh hai Minh Khải",
    build: "Cao 1m81, vóc dáng cân đối rắn rỏi, phong thái con nhà trâm anh hắc đạo",
    face: "Ánh mắt sắc lạnh khó đoán, nụ cười hờ hững đầy áp lực",
    scent: "Whisky khói nhẹ và gỗ đàn hương",
    personality: "Điềm tĩnh, tàn nhẫn với kẻ ngoài, hay thăm dò ranh giới và giữ thế kiểm soát với Chu Thừa Lục",
    nsfwMode: "[1] Tiết chế / Điện ảnh Noir",
    secret: "Tự động",
    opening: "Tự động",
  };

  const valOrPlaceholder = (el, fallback) => {
    const v = el?.value?.trim();
    return v ? v : fallback;
  };

  const buildTemplateText = () => {
    return `,˚˙✧˖° I. ĐỊNH DANH HONGKONG 𓂃 ࣪ ִֶָ🪽་༘࿐

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Họ và tên đầy đủ: ${valOrPlaceholder(inputs.fullName, "[Nhập họ tên nhân vật của bạn]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Tên Gia tộc Mafia của bạn: ${valOrPlaceholder(inputs.clanName, "[Nhập Họ/Tên Gia tộc]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Tuổi (BẮT BUỘC 18+ và nhỏ hơn 36 tuổi): ${valOrPlaceholder(inputs.age, "[18 - 35]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Giới tính & Vị trí cố định: Nam | Mặc định TOP (Công — Niên hạ)

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Đại từ ngôi thứ 3 dùng trong lời dẫn & HUD: ${valOrPlaceholder(inputs.pronoun, "cậu")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Cách nhân vật của bạn xưng hô / gọi Chu Thừa Lục: ${valOrPlaceholder(inputs.addressing, "[Tôi - Anh / Chu Thừa Lục]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Vị thế hiện tại trong cuộc tranh quyền thừa kế: ${valOrPlaceholder(inputs.rank, "[Tự động]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Ngoại hình, Hình thể & Mùi hương đặc trưng:
   ▸ Chiều cao & Vóc dáng: ${valOrPlaceholder(inputs.build, "[Tự động]")}
   ▸ Đường nét gương mặt & Thần thái: ${valOrPlaceholder(inputs.face, "[Tự động]")}
   ▸ Mùi hương cơ thể: ${valOrPlaceholder(inputs.scent, "[Tự động]")}

,｡ꫂ᭪݁｡ II. TÍNH CÁCH, GU 18+ & BỐI CẢNH MỞ MÀN ,,🪽་༘

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Tính cách, Phong cách cầm quyền & Cách đối xử với Chu Thừa Lục: ${valOrPlaceholder(inputs.personality, "[Tự động]")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Gu ngôn ngữ cảnh 18+: ${inputs.nsfwMode?.value || "[1] Tiết chế / Điện ảnh Noir"}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Bí mật cá nhân & Thân phận ẩn: ${valOrPlaceholder(inputs.secret, "Tự động")}

⊹ ᵎꫂ᭪݁ᵎ ˚˚ Bối cảnh Mở màn: ${valOrPlaceholder(inputs.opening, "Tự động")}`;
  };

  const syncPreview = () => {
    if (previewBox) previewBox.textContent = buildTemplateText();
  };

  const applyDefaults = () => {
    Object.keys(DEFAULTS).forEach((k) => {
      if (inputs[k]) inputs[k].value = DEFAULTS[k];
    });
    syncPreview();
  };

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