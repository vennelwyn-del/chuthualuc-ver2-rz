/**
 * ENGINE HIỆU ỨNG ĐA NỀN TẢNG 60FPS (PC / LAPTOP / iOS / ANDROID)
 */
document.addEventListener("DOMContentLoaded", () => {
  const isTouchDevice = window.matchMedia("(hover: none)").matches || window.innerWidth < 900;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- 1. Thanh tiến trình lưỡi kiếm ---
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

  // --- 2. Scroll Reveal & Stagger Cascade ---
  const revealTargets = document.querySelectorAll("[data-reveal], .stagger-grid");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("reveal-visible"));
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
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // --- 3. Hiệu ứng chỉ bật trên PC/Laptop (Tránh lag cảm ứng mobile) ---
  if (!isTouchDevice && !prefersReduced) {
    // Spotlight theo chuột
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

    // 3D Tilt cho Portrait Card
    const tiltCard = document.getElementById("heroTiltCard");
    if (tiltCard) {
      tiltCard.addEventListener(
        "mousemove",
        (e) => {
          const rect = tiltCard.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          tiltCard.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
        },
        { passive: true }
      );
      tiltCard.addEventListener("mouseleave", () => {
        tiltCard.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    // Nút bấm hút nam châm nhẹ
    document.querySelectorAll(".btn-magnetic").forEach((btn) => {
      btn.addEventListener(
        "mousemove",
        (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
          const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
          btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        },
        { passive: true }
      );
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  // --- 4. Canvas Đêm Mưa Hồng Kông: Bokeh Neon + Mưa Chéo + Gợn Sóng ---
  const canvas = document.getElementById("rainCanvas");
  if (!canvas || prefersReduced) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let drops = [];
  let ripples = [];
  let bokehs = [];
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

    const dropCount = isTouchDevice ? 32 : 70;
    drops = Array.from({ length: dropCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 12 + Math.random() * 18,
      speed: 5 + Math.random() * 4.5,
      isNeon: Math.random() > 0.72,
    }));

    const rippleCount = isTouchDevice ? 3 : 6;
    ripples = Array.from({ length: rippleCount }, () => ({
      x: Math.random() * w,
      y: h * (0.7 + Math.random() * 0.26),
      r: Math.random() * 20,
      maxR: 20 + Math.random() * 26,
      color: Math.random() > 0.45 ? "247, 10, 75" : "45, 108, 223",
    }));

    const bokehCount = isTouchDevice ? 5 : 10;
    bokehs = Array.from({ length: bokehCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 18 + Math.random() * 34,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.25,
      color: Math.random() > 0.45 ? "247, 10, 75" : "14, 50, 107",
      alpha: 0.04 + Math.random() * 0.05,
    }));
  };

  const renderRain = () => {
    ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    // Lớp 1: Bokeh ánh đèn neon trôi nhẹ
    if (!isLight) {
      for (const b of bokehs) {
        ctx.fillStyle = `rgba(${b.color}, ${b.alpha})`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        b.x += b.vx;
        b.y += b.vy;
        if (b.y < -b.r) {
          b.y = h + b.r;
          b.x = Math.random() * w;
        }
      }
    }

    // Lớp 2: Hạt mưa xanh đêm & hạt đỏ đèn lồng
    ctx.lineWidth = 1;
    ctx.strokeStyle = isLight ? "rgba(14, 50, 107, 0.16)" : "rgba(147, 184, 255, 0.22)";
    ctx.beginPath();
    for (const d of drops) {
      if (!d.isNeon) {
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 2.2, d.y + d.len);
      }
      d.y += d.speed;
      d.x -= 0.65;
      if (d.y > h) {
        d.y = -22;
        d.x = Math.random() * (w + 45);
      }
    }
    ctx.stroke();

    ctx.strokeStyle = isLight ? "rgba(209, 8, 63, 0.2)" : "rgba(247, 10, 75, 0.34)";
    ctx.beginPath();
    for (const d of drops) {
      if (d.isNeon) {
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 2.2, d.y + d.len);
      }
    }
    ctx.stroke();

    // Lớp 3: Gợn sóng vũng nước dưới đáy
    for (const rp of ripples) {
      const alpha = Math.max(0, (1 - rp.r / rp.maxR) * (isLight ? 0.22 : 0.36));
      ctx.strokeStyle = `rgba(${rp.color}, ${alpha})`;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
      rp.r += 0.32;
      if (rp.r >= rp.maxR) {
        rp.r = 1;
        rp.x = Math.random() * w;
        rp.y = h * (0.7 + Math.random() * 0.26);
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
    if (document.hidden) cancelAnimationFrame(animId);
    else renderRain();
  });
});