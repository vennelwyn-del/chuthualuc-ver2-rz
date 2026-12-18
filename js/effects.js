/**
 * ENGINE HIỆU ỨNG TỐI ƯU 60FPS CHO PC, LAPTOP, iOS & ANDROID
 * - Tự động giảm tải cho thiết bị cảm ứng
 * - Capped DPI <= 1.5 cho Retina/AMOLED
 * - Tạm dừng khi ẩn tab
 */
document.addEventListener("DOMContentLoaded", () => {
  const isTouchDevice = window.matchMedia("(hover: none)").matches || window.innerWidth < 900;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- 1. Thanh tiến trình lưỡi kiếm (GPU scaleX) ---
  const progressBar = document.getElementById("bladeProgress");
  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking || !progressBar) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;
        scrollTicking = false;
      });
    },
    { passive: true }
  );

  // --- 2. Scroll Reveal (IntersectionObserver bắn 1 lần rồi giải phóng) ---
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("reveal-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // --- 3. Hiệu ứng PC/Laptop only: Spotlight & Hero 3D Tilt ---
  if (!isTouchDevice && !prefersReduced) {
    const spotlight = document.getElementById("cursorSpotlight");
    let mouseX = -999;
    let mouseY = -999;
    let spotRaf = false;

    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!spotRaf && spotlight) {
          spotRaf = true;
          requestAnimationFrame(() => {
            spotlight.style.opacity = "1";
            spotlight.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
            spotRaf = false;
          });
        }
      },
      { passive: true }
    );

    const tiltCard = document.getElementById("heroTiltCard");
    if (tiltCard) {
      tiltCard.addEventListener(
        "mousemove",
        (e) => {
          const rect = tiltCard.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          tiltCard.style.transform = `rotateY(${px * 9}deg) rotateX(${-py * 9}deg)`;
        },
        { passive: true }
      );
      tiltCard.addEventListener("mouseleave", () => {
        tiltCard.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }
  }

  // --- 4. Canvas Mưa Đêm & Gợn Sóng Neon (Retina Capped & Auto-Pause) ---
  const canvas = document.getElementById("rainCanvas");
  if (!canvas || prefersReduced) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let drops = [];
  let ripples = [];
  let animId = null;

  const initCanvas = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const dropCount = isTouchDevice ? 30 : 68;
    drops = Array.from({ length: dropCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 10 + Math.random() * 16,
      speed: 4.5 + Math.random() * 4.5,
      isNeon: Math.random() > 0.78,
    }));

    const rippleCount = isTouchDevice ? 3 : 6;
    ripples = Array.from({ length: rippleCount }, () => ({
      x: Math.random() * w,
      y: h * (0.72 + Math.random() * 0.25),
      r: Math.random() * 20,
      maxR: 18 + Math.random() * 24,
      color: Math.random() > 0.45 ? "247, 10, 75" : "45, 108, 223",
    }));
  };

  const renderRain = () => {
    ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    ctx.lineWidth = 1;
    // Hạt mưa xanh đêm
    ctx.strokeStyle = isLight ? "rgba(14, 50, 107, 0.14)" : "rgba(147, 184, 255, 0.18)";
    ctx.beginPath();
    for (const d of drops) {
      if (!d.isNeon) {
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 2, d.y + d.len);
      }
      d.y += d.speed;
      d.x -= 0.6;
      if (d.y > h) {
        d.y = -20;
        d.x = Math.random() * (w + 40);
      }
    }
    ctx.stroke();

    // Vài giọt ánh đỏ đèn lồng phản chiếu
    ctx.strokeStyle = isLight ? "rgba(209, 8, 63, 0.16)" : "rgba(247, 10, 75, 0.24)";
    ctx.beginPath();
    for (const d of drops) {
      if (d.isNeon) {
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 2, d.y + d.len);
      }
    }
    ctx.stroke();

    // Gợn sóng vũng nước dưới đáy màn hình
    for (const rp of ripples) {
      const alpha = Math.max(0, (1 - rp.r / rp.maxR) * (isLight ? 0.18 : 0.28));
      ctx.strokeStyle = `rgba(${rp.color}, ${alpha})`;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();
      rp.r += 0.28;
      if (rp.r >= rp.maxR) {
        rp.r = 1;
        rp.x = Math.random() * w;
        rp.y = h * (0.72 + Math.random() * 0.25);
      }
    }

    animId = requestAnimationFrame(renderRain);
  };

  initCanvas();
  renderRain();

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(initCanvas, 180);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animId);
    } else {
      renderRain();
    }
  });
});