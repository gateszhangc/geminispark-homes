(() => {
  const palette = {
    dark: "#0b0f1a",
    panel: "#111827",
    blue: "#4285f4",
    blueLight: "#6ea8fe",
    purple: "#8b5cf6",
    violet: "#a78bfa",
    cyan: "#22d3ee",
    gold: "#fbbf24",
    white: "#f8fafc",
    border: "rgba(66, 133, 244, 0.35)",
  };

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawSparkLogo(ctx, size) {
    const s = size / 112;
    ctx.save();
    ctx.scale(s, s);
    ctx.clearRect(0, 0, 112, 112);

    roundRect(ctx, 8, 8, 96, 96, 22);
    const bg = ctx.createLinearGradient(0, 0, 112, 112);
    bg.addColorStop(0, "#0f172a");
    bg.addColorStop(1, palette.dark);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const cx = 56;
    const cy = 56;

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const len = i % 2 === 0 ? 34 : 26;
      const grad = ctx.createLinearGradient(
        cx,
        cy,
        cx + Math.cos(angle) * len,
        cy + Math.sin(angle) * len
      );
      grad.addColorStop(0, palette.blueLight);
      grad.addColorStop(1, palette.purple);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.stroke();
    }

    const core = ctx.createRadialGradient(cx - 4, cy - 4, 0, cx, cy, 18);
    core.addColorStop(0, palette.white);
    core.addColorStop(0.35, palette.cyan);
    core.addColorStop(0.7, palette.blue);
    core.addColorStop(1, palette.purple);
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fillStyle = core;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx - 3, cy - 3, 4, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fill();

    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2 + 0.4;
      const sx = cx + Math.cos(angle) * 38;
      const sy = cy + Math.sin(angle) * 38;
      ctx.beginPath();
      ctx.arc(sx, sy, 2, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? palette.gold : palette.cyan;
      ctx.fill();
    }

    ctx.restore();
  }

  function scaleCanvas(canvas, logicalW, logicalH) {
    const ratio = window.devicePixelRatio || 1;
    const w = Math.round(logicalW * ratio);
    const h = Math.round(logicalH * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return ctx;
  }

  function drawBrand() {
    const canvas = document.getElementById("brand-canvas");
    if (!canvas) return;
    const ctx = scaleCanvas(canvas, 32, 32);
    ctx.clearRect(0, 0, 32, 32);
    drawSparkLogo(ctx, 32);
  }

  function drawHeroBg() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(rect.width, 400);
    const h = Math.max(rect.height, 400);
    const ctx = scaleCanvas(canvas, w, h);
    ctx.clearRect(0, 0, w, h);

    const spots = [
      { x: w * 0.3, y: h * 0.35, r: w * 0.25, c: "rgba(66, 133, 244, 0.06)" },
      { x: w * 0.7, y: h * 0.55, r: w * 0.2, c: "rgba(139, 92, 246, 0.05)" },
    ];
    spots.forEach(({ x, y, r, c }) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, c);
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    for (let i = 0; i < 6; i++) {
      const x = w * (0.15 + i * 0.14);
      const y = h * (0.25 + (i % 3) * 0.2);
      ctx.save();
      ctx.translate(x, y);
      drawSparkLogo(ctx, 48 + (i % 2) * 12);
      ctx.globalAlpha = 0.12 + (i % 2) * 0.04;
      ctx.restore();
    }
  }

  function installFavicon() {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    drawSparkLogo(ctx, 64);

    let link = document.getElementById("dynamic-favicon");
    if (!link) {
      link = document.querySelector("link[rel='icon']") || document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.id = "dynamic-favicon";
    link.type = "image/png";
    link.href = canvas.toDataURL("image/png");

    const apple = document.querySelector("link[rel='apple-touch-icon']");
    if (apple) apple.href = link.href;
  }

  function init() {
    drawBrand();
    drawHeroBg();
    installFavicon();
  }

  function safeInit() {
    if (document.getElementById("brand-canvas")) {
      init();
    } else {
      requestAnimationFrame(safeInit);
    }
  }

  window.addEventListener("resize", () => {
    drawHeroBg();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", safeInit);
  } else {
    safeInit();
  }
})();
