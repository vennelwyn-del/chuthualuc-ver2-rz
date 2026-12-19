/**
 * QUẢN LÝ DARK/LIGHT SWEEP, GATE + VIDEO NỀN, RADIO FM & VOICE + EQ
 */
document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.SITE_CONFIG || {};

  // --- 1. Đồng bộ link từ config/links.js ---
  const setHref = (id, url) => {
    const el = document.getElementById(id);
    if (el && url) el.href = url;
  };
  setHref("navMainLink", cfg.links?.mainWebsite);
  setHref("drawerMainLink", cfg.links?.mainWebsite);
  setHref("footerMainLink", cfg.links?.mainWebsite);
  setHref("heroAiLink", cfg.links?.aiStudio);
  setHref("guideAiLink", cfg.links?.aiStudio);

  const loadImg = (imgId, src) => {
    const img = document.getElementById(imgId);
    if (!img || !src) return;
    img.src = src;
    img.onload = () => {
      img.classList.add("loaded");
      const ph = img.parentElement.querySelector(".portrait-placeholder, .frame-placeholder");
      if (ph) ph.style.display = "none";
    };
  };

  loadImg("heroPortraitImg", cfg.media?.heroPortrait);
  // Đồng bộ ảnh chính Chu Thừa Lục lên Gate Avatar & nền kính mờ của Gate Card
  const gatePortraitSrc = cfg.media?.heroPortrait;
  if (gatePortraitSrc) {
    const gateAvatarImg = document.getElementById("gateAvatarImg");
    const gateCardBg = document.getElementById("gateCardBg");
    if (gateAvatarImg) {
      gateAvatarImg.src = gatePortraitSrc;
      gateAvatarImg.onload = () => {
        gateAvatarImg.classList.add("loaded");
        const fb = gateAvatarImg.parentElement?.querySelector(".gate-avatar-fallback");
        if (fb) fb.style.display = "none";
        if (gateCardBg) {
          gateCardBg.style.backgroundImage = `url("${gatePortraitSrc}")`;
          gateCardBg.classList.add("loaded");
        }
      };
    }
  }
  loadImg("wardrobeSuitImg", cfg.wardrobeImages?.suit);
  loadImg("wardrobeHakamaImg", cfg.wardrobeImages?.hakama);
  loadImg("wardrobeCoatImg", cfg.wardrobeImages?.coat);
  loadImg("wardrobeRingImg", cfg.wardrobeImages?.ring);
  loadImg("locPeakImg", cfg.locationImages?.peak);
  loadImg("locDojoImg", cfg.locationImages?.dojo);
  loadImg("locKowloonImg", cfg.locationImages?.kowloon);
  loadImg("locClinicImg", cfg.locationImages?.clinic);
  loadImg("npcLaoGiaImg", cfg.npcImages?.laoGia);
  loadImg("npcMinhKhaiImg", cfg.npcImages?.minhKhai);
  loadImg("npcNhiThucImg", cfg.npcImages?.nhiThuc);
  loadImg("npcAKietImg", cfg.npcImages?.aKiet);
  loadImg("npcOnDuImg", cfg.npcImages?.onDu);
  loadImg("npcDongCaImg", cfg.npcImages?.dongCa);
  loadImg("npcLyKinhThamImg", cfg.npcImages?.lyKinhTham);

  const bgVideo = document.getElementById("bgVideo");
  if (bgVideo && cfg.media?.bgVideo) {
    bgVideo.src = cfg.media.bgVideo;
    bgVideo.classList.add("has-src");
    bgVideo.play().catch(() => {});
  }

  // --- 2. Dark / Light Mode + Hiệu ứng sóng quét ---
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const themeSweep = document.getElementById("themeSweep");
  const savedTheme = localStorage.getItem("ctl_theme") || "dark";
  root.setAttribute("data-theme", savedTheme);
  if (themeBtn) themeBtn.textContent = savedTheme === "dark" ? "☾" : "☀";

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ctl_theme", next);
    themeBtn.textContent = next === "dark" ? "☾" : "☀";
    if (themeSweep) {
      themeSweep.classList.remove("active");
      void themeSweep.offsetWidth;
      themeSweep.classList.add("active");
    }
  });

  // --- 3. Radio FM Player ---
  const radioAudio = new Audio();
  const tracks = cfg.radio || [];
  let trackIdx = 0;
  let isPlaying = false;

  const radioTitle = document.getElementById("radioTitle");
  const radioSub = document.getElementById("radioSub");
  const miniTitle = document.getElementById("miniTrackTitle");
  const radioPlayBtn = document.getElementById("radioPlayBtn");
  const miniPlayBtn = document.getElementById("miniPlayBtn");
  const eqBars = document.getElementById("heroEqBars");
  const radioProgress = document.getElementById("radioProgress");
  const radioCurrent = document.getElementById("radioCurrent");
  const radioDuration = document.getElementById("radioDuration");

  const formatTime = (sec) => {
    if (!sec || Number.isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const syncPlayUI = () => {
    const symbol = isPlaying ? "❚❚" : "▶";
    if (radioPlayBtn) radioPlayBtn.textContent = symbol;
    if (miniPlayBtn) miniPlayBtn.textContent = symbol;
    eqBars?.classList.toggle("playing", isPlaying);
  };

  const loadTrack = (idx) => {
    if (!tracks.length) return;
    trackIdx = (idx + tracks.length) % tracks.length;
    const t = tracks[trackIdx];
    if (radioTitle) radioTitle.textContent = t.title;
    if (radioSub) radioSub.textContent = t.subtitle;
    if (miniTitle) miniTitle.textContent = t.title;
    radioAudio.src = t.src || "";
  };

  const toggleRadio = () => {
    const current = tracks[trackIdx];
    if (!current || !current.src) {
      window.showToast?.("Chưa gắn file nhạc MP3 trong config/links.js.");
      return;
    }
    if (isPlaying) {
      radioAudio.pause();
      isPlaying = false;
    } else {
      radioAudio.play().catch(() => {});
      isPlaying = true;
    }
    syncPlayUI();
  };

  loadTrack(0);
  radioPlayBtn?.addEventListener("click", toggleRadio);
  miniPlayBtn?.addEventListener("click", toggleRadio);
  document.getElementById("radioPrev")?.addEventListener("click", () => {
    loadTrack(trackIdx - 1);
    if (isPlaying && tracks[trackIdx]?.src) radioAudio.play().catch(() => {});
  });
  document.getElementById("radioNext")?.addEventListener("click", () => {
    loadTrack(trackIdx + 1);
    if (isPlaying && tracks[trackIdx]?.src) radioAudio.play().catch(() => {});
  });

  radioAudio.addEventListener("timeupdate", () => {
    if (!radioAudio.duration) return;
    if (radioProgress) radioProgress.value = (radioAudio.currentTime / radioAudio.duration) * 100;
    if (radioCurrent) radioCurrent.textContent = formatTime(radioAudio.currentTime);
    if (radioDuration) radioDuration.textContent = formatTime(radioAudio.duration);
  });

  radioProgress?.addEventListener("input", () => {
    if (radioAudio.duration) {
      radioAudio.currentTime = (radioProgress.value / 100) * radioAudio.duration;
    }
  });

  const radioPopover = document.getElementById("radioPopover");
  document.getElementById("radioToggleBtn")?.addEventListener("click", () => radioPopover?.classList.toggle("open"));
  document.getElementById("radioCloseBtn")?.addEventListener("click", () => radioPopover?.classList.remove("open"));

  const videoMuteBtn = document.getElementById("videoMuteBtn");
  videoMuteBtn?.addEventListener("click", () => {
    if (!bgVideo || !bgVideo.src) {
      window.showToast?.("Chưa cấu hình video nền trong config/links.js.");
      return;
    }
    bgVideo.muted = !bgVideo.muted;
    videoMuteBtn.textContent = bgVideo.muted ? "🔇 Video: Tắt" : "🔊 Video: Bật";
  });

  // --- 4. Gate Shutter Split (Cho phép Video chạy xuyên suốt ở Gate) ---
  const gate = document.getElementById("gateOverlay");
  if (gate && !gate.classList.contains("hidden")) {
    document.body.classList.add("gate-locked");
  }

  const enterPage = (withMusic) => {
    if (!gate) return;
    document.body.classList.remove("gate-locked");
    gate.classList.add("splitting");
    setTimeout(() => {
      gate.classList.add("hidden");
    }, 700);
    if (withMusic && tracks[trackIdx]?.src && !isPlaying) toggleRadio();
  };

  document.getElementById("enterWithMusic")?.addEventListener("click", () => enterPage(true));
  document.getElementById("enterSilent")?.addEventListener("click", () => enterPage(false));
  document.getElementById("reopenGateBtn")?.addEventListener("click", () => {
    document.body.classList.add("gate-locked");
    gate?.classList.remove("hidden", "splitting");
  });

  // --- 5. Voice Archive + Sóng EQ trực tiếp ---
  const voiceAudio = new Audio();
  const voiceListEl = document.getElementById("voiceList");
  const voices = cfg.voices || [];
  let activeVoiceIdx = -1;
  let playSequential = false;

  const renderVoices = () => {
    if (!voiceListEl) return;
    voiceListEl.innerHTML = voices
      .map((v, i) => {
        const isActive = i === activeVoiceIdx;
        return `
      <button type="button" class="voice-item ${isActive ? "active" : ""}" data-idx="${i}">
        <div>
          <strong>${v.title}</strong>
          <span>${v.caption}</span>
        </div>
        <div style="display:flex; align-items:center; gap:10px; white-space:nowrap;">
          ${isActive ? `<span class="eq-bars playing"><span></span><span></span><span></span><span></span></span>` : ""}
          <span style="font-size:0.78rem; color:var(--accent-neon);">▶ ${v.duration}</span>
        </div>
      </button>`;
      })
      .join("");

    voiceListEl.querySelectorAll(".voice-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        playSequential = false;
        playVoiceAt(Number(btn.dataset.idx));
      });
    });
  };

  const playVoiceAt = (idx) => {
    const v = voices[idx];
    if (!v) return;
    activeVoiceIdx = idx;
    renderVoices();
    if (!v.src) {
      window.showToast?.("Chưa gắn file MP3 giọng nói trong config/links.js.");
      return;
    }
    if (isPlaying) toggleRadio();
    voiceAudio.src = v.src;
    voiceAudio.play().catch(() => {});
  };

  voiceAudio.addEventListener("ended", () => {
    if (playSequential && activeVoiceIdx + 1 < voices.length) {
      playVoiceAt(activeVoiceIdx + 1);
    } else {
      activeVoiceIdx = -1;
      playSequential = false;
      renderVoices();
    }
  });

  document.getElementById("voicePlayAll")?.addEventListener("click", () => {
    playSequential = true;
    playVoiceAt(0);
  });

  document.getElementById("voiceStop")?.addEventListener("click", () => {
    voiceAudio.pause();
    voiceAudio.currentTime = 0;
    playSequential = false;
    activeVoiceIdx = -1;
    renderVoices();
  });

  renderVoices();
});