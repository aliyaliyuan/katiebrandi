/* =========================================================
   Katie Brandi — site script
   1. Home hero: neon line-art train on an elevated track,
      running endlessly past a twinkling city skyline.
      Each car carries a destination sign; click a car to ride there.
   2. Page chrome: scroll progress, reveal-on-scroll, year.
   ========================================================= */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 2. page chrome ---------- */
(function chrome() {
  const bar = document.getElementById("page-progress");
  if (bar) {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
  const els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add("in"));
  }
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

/* ---------- 1. the train ---------- */
(function train() {
  const canvas = document.getElementById("train-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const LINES = [
    { name: "Research",  href: "research.html",  color: "#ff8fbf" },
    { name: "Education", href: "education.html", color: "#ff5d72" },
    { name: "Teaching",  href: "teaching.html",  color: "#6b93ff" },
    { name: "Service",   href: "service.html",   color: "#ffb547" },
  ];
  const STEEL = "126,150,255";      // elevated structure
  const SKY = "164,147,255";        // skyline outlines
  const WARM = "255,190,120";       // lit windows
  const FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif';

  let W, H, dpr, s, trackY, carH, carW, gap, pitch, buildings = [], speed;
  let offset = 0, last = performance.now(), running = !reduceMotion;
  let hover = null;

  // small seeded random so each car / building looks the same every frame
  const rand = (seed) => { const x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x); };

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mobile = W < 900;
    carH = Math.max(110, Math.min(mobile ? H * 0.19 : H * 0.21, 220));
    carW = carH * 2.7;
    gap = carH * 0.09;
    pitch = carW + gap;
    s = carH / 200;                           // stroke/detail scale
    trackY = H * (mobile ? 0.86 : 0.87);
    speed = carH * 0.55;                      // px per second

    // skyline
    buildings = [];
    let x = -20, i = 0;
    while (x < W + 40) {
      const bw = (40 + rand(i * 3.1) * 90) * Math.max(s, 0.7);
      const bh = Math.min(H, 1000) * (0.16 + rand(i * 7.7) * 0.42) * (rand(i * 1.3) > 0.9 ? 1.35 : 1);
      const stepped = rand(i * 5.3) > 0.72;
      buildings.push({ x, w: bw, h: bh, stepped, seed: i });
      x += bw + 4 + rand(i * 2.2) * 18;
      i++;
    }
  }

  function glow(color, blur) { ctx.shadowColor = color; ctx.shadowBlur = blur; }
  function noGlow() { ctx.shadowBlur = 0; }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* ----- background: skyline with twinkling windows ----- */
  function drawSkyline(t) {
    const base = trackY + carH * 0.25;
    ctx.lineWidth = 1;
    for (const b of buildings) {
      const top = base - b.h;
      ctx.strokeStyle = `rgba(${SKY},.22)`;
      ctx.fillStyle = "rgba(6,4,14,.9)";
      ctx.beginPath();
      if (b.stepped) {
        const sw = b.w * 0.22;
        ctx.moveTo(b.x, base); ctx.lineTo(b.x, top + b.h * 0.18);
        ctx.lineTo(b.x + sw, top + b.h * 0.18); ctx.lineTo(b.x + sw, top);
        ctx.lineTo(b.x + b.w - sw, top); ctx.lineTo(b.x + b.w - sw, top + b.h * 0.1);
        ctx.lineTo(b.x + b.w, top + b.h * 0.1); ctx.lineTo(b.x + b.w, base);
        // antenna
        ctx.moveTo(b.x + b.w / 2, top); ctx.lineTo(b.x + b.w / 2, top - b.h * 0.08);
      } else {
        ctx.moveTo(b.x, base); ctx.lineTo(b.x, top); ctx.lineTo(b.x + b.w, top); ctx.lineTo(b.x + b.w, base);
      }
      ctx.fill(); ctx.stroke();

      // windows
      const cols = Math.max(2, Math.floor(b.w / 13));
      const rows = Math.floor(b.h / 15);
      const cw = b.w / cols;
      for (let r = 1; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const k = b.seed * 1000 + r * 37 + c;
          const on = rand(k);
          if (on < 0.62) continue;
          const tw = 0.5 + 0.5 * Math.sin(t * (0.4 + rand(k + 1) * 1.6) + k);
          const a = on > 0.96 ? 0.25 + 0.6 * tw : 0.1 + 0.12 * tw;
          ctx.fillStyle = on > 0.985 ? `rgba(${SKY},${a})` : `rgba(${WARM},${a})`;
          ctx.fillRect(b.x + c * cw + cw * 0.3, base - b.h + r * 15, Math.max(2, cw * 0.38), 4);
        }
      }
    }
  }

  /* ----- elevated 'L' structure ----- */
  function drawStructure() {
    const deckTop = trackY + 4 * s;
    const deckH = carH * 0.16;
    ctx.lineWidth = 1.2;
    glow(`rgba(${STEEL},.6)`, 6);
    ctx.strokeStyle = `rgba(${STEEL},.5)`;

    // columns + bracing
    const span = carH * 1.6;
    for (let x = -span + 30; x < W + span; x += span) {
      ctx.beginPath();
      ctx.moveTo(x, deckTop + deckH); ctx.lineTo(x, H);
      ctx.moveTo(x + 10 * s, deckTop + deckH); ctx.lineTo(x + 10 * s, H);
      ctx.moveTo(x - span * 0.22, deckTop + deckH); ctx.lineTo(x, deckTop + deckH + span * 0.22);
      ctx.moveTo(x + 10 * s + span * 0.22, deckTop + deckH); ctx.lineTo(x + 10 * s, deckTop + deckH + span * 0.22);
      ctx.stroke();
    }
    // girder with lattice
    ctx.fillStyle = "rgba(4,4,12,.95)";
    ctx.fillRect(0, deckTop, W, deckH);
    ctx.beginPath();
    ctx.moveTo(0, deckTop); ctx.lineTo(W, deckTop);
    ctx.moveTo(0, deckTop + deckH); ctx.lineTo(W, deckTop + deckH);
    const step = deckH * 1.1;
    for (let x = 0; x < W + step; x += step) {
      ctx.moveTo(x, deckTop); ctx.lineTo(x + step / 2, deckTop + deckH);
      ctx.lineTo(x + step, deckTop);
    }
    ctx.stroke();
    // rails
    ctx.strokeStyle = `rgba(${STEEL},.9)`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, trackY); ctx.lineTo(W, trackY); ctx.stroke();
    noGlow();
  }

  /* ----- one car ----- */
  function drawCar(x, k, t, isHover) {
    const line = LINES[((k % 4) + 4) % 4];
    const wheelR = carH * 0.075;
    const bodyBottom = trackY - wheelR * 1.9;
    const y = bodyBottom - carH;
    const sway = reduceMotion ? 0 : Math.sin(t * 2.2 + k * 1.7) * 0.8 * s;
    const top = y + sway;
    const lw = Math.max(1.4, 2.2 * s);
    const outline = line.color;

    // body
    roundRect(x, top, carW, carH, 12 * s);
    const g = ctx.createLinearGradient(0, top, 0, top + carH);
    g.addColorStop(0, "rgba(30,12,30,.96)");
    g.addColorStop(1, "rgba(10,5,14,.98)");
    ctx.fillStyle = g; ctx.fill();
    glow(outline, isHover ? 30 : 14);
    ctx.lineWidth = isHover ? lw * 1.6 : lw;
    ctx.strokeStyle = outline; ctx.stroke();

    // roof + belt lines
    ctx.lineWidth = lw * 0.6;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(x + 6 * s, top + carH * 0.1); ctx.lineTo(x + carW - 6 * s, top + carH * 0.1);
    ctx.moveTo(x + 6 * s, top + carH * 0.8); ctx.lineTo(x + carW - 6 * s, top + carH * 0.8);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // doors: two pairs
    const doorW = carW * 0.15, doorH = carH * 0.82, doorTop = top + carH * 0.14;
    for (const dx of [carW * 0.07, carW * 0.78]) {
      ctx.lineWidth = lw;
      roundRect(x + dx, doorTop, doorW, doorH, 10 * s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + dx + doorW / 2, doorTop); ctx.lineTo(x + dx + doorW / 2, doorTop + doorH); ctx.stroke();
      for (const wx of [dx + doorW * 0.1, dx + doorW * 0.58]) {
        roundRect(x + wx, doorTop + doorH * 0.1, doorW * 0.32, doorH * 0.4, 8 * s);
        ctx.fillStyle = `rgba(${WARM},.16)`; ctx.fill(); ctx.stroke();
      }
    }
    noGlow();

    // lit passenger windows with silhouettes
    const winTop = top + carH * 0.22, winH = carH * 0.36;
    const winX0 = x + carW * 0.27, winW = carW * 0.46;
    const panes = 3, paneW = (winW - (panes - 1) * 8 * s) / panes;
    for (let p = 0; p < panes; p++) {
      const px = winX0 + p * (paneW + 8 * s);
      roundRect(px, winTop, paneW, winH, 9 * s);
      const wg = ctx.createLinearGradient(0, winTop, 0, winTop + winH);
      wg.addColorStop(0, `rgba(${WARM},.42)`);
      wg.addColorStop(1, `rgba(${WARM},.14)`);
      ctx.fillStyle = wg; ctx.fill();
      ctx.save(); ctx.clip();
      // passengers
      const n = Math.floor(rand(k * 13 + p) * 3);
      for (let q = 0; q < n; q++) {
        const cx = px + paneW * (0.2 + rand(k * 7 + p * 3 + q) * 0.6);
        const hr = winH * (0.12 + rand(k + q * 5 + p) * 0.03);
        const standing = rand(k * 3 + q + p * 11) > 0.5;
        const headY = winTop + winH * (standing ? 0.38 : 0.62);
        ctx.fillStyle = "rgba(20,8,24,.85)";
        ctx.beginPath(); ctx.arc(cx, headY, hr, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx, headY + hr * 2.6, hr * 1.9, hr * 1.7, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      roundRect(px, winTop, paneW, winH, 9 * s);
      glow(outline, 10);
      ctx.strokeStyle = outline; ctx.lineWidth = lw; ctx.stroke();
      noGlow();
    }

    // car number + flag
    const numY = top + carH * 0.73;
    ctx.fillStyle = "rgba(255,240,248,.9)";
    ctx.font = `700 ${Math.round(carH * 0.1)}px ${FONT}`;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(String(9462 + (((k % 40) + 40) % 40)), winX0, numY);
    const fx = winX0 + carH * 0.34, fy = numY - carH * 0.075, fw = carH * 0.15, fh = carH * 0.08;
    ctx.strokeStyle = "rgba(255,240,248,.7)"; ctx.lineWidth = 1;
    ctx.strokeRect(fx, fy, fw, fh);
    for (let r = 1; r < 5; r++) { ctx.beginPath(); ctx.moveTo(fx + fw * 0.4, fy + (fh * r) / 5); ctx.lineTo(fx + fw, fy + (fh * r) / 5); ctx.stroke(); }
    ctx.fillStyle = "rgba(255,240,248,.35)"; ctx.fillRect(fx, fy, fw * 0.4, fh * 0.55);

    // destination sign
    const label = line.name.toUpperCase();
    ctx.font = `700 ${Math.round(carH * 0.068)}px ${FONT}`;
    const tw = ctx.measureText(label).width;
    const sx = winX0 + winW - tw - carH * 0.2, sy = top + carH * 0.6, sh = carH * 0.1;
    roundRect(sx - carH * 0.05, sy, tw + carH * 0.1 + sh, sh, sh / 2);
    ctx.fillStyle = "rgba(0,0,0,.85)"; ctx.fill();
    glow(line.color, isHover ? 18 : 8);
    ctx.strokeStyle = line.color; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = line.color;
    ctx.beginPath(); ctx.arc(sx + sh * 0.35, sy + sh / 2, sh * 0.22, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(label, sx + sh * 0.75, sy + sh * 0.74);
    noGlow();

    // trucks + wheels
    ctx.strokeStyle = `rgba(${STEEL},.85)`;
    ctx.lineWidth = Math.max(1, 1.6 * s);
    const ang = offset / wheelR;
    for (const tx of [carW * 0.14, carW * 0.86]) {
      ctx.beginPath();
      ctx.moveTo(x + tx - wheelR * 2.2, bodyBottom + wheelR * 0.4);
      ctx.lineTo(x + tx + wheelR * 2.2, bodyBottom + wheelR * 0.4);
      ctx.stroke();
      for (const wx of [-wheelR * 1.2, wheelR * 1.2]) {
        const cx = x + tx + wx, cy = trackY - wheelR;
        ctx.fillStyle = "#06060c";
        ctx.beginPath(); ctx.arc(cx, cy, wheelR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath();
        for (let sp = 0; sp < 3; sp++) {
          const a = ang + (sp * Math.PI) / 3;
          ctx.moveTo(cx - Math.cos(a) * wheelR * 0.8, cy - Math.sin(a) * wheelR * 0.8);
          ctx.lineTo(cx + Math.cos(a) * wheelR * 0.8, cy + Math.sin(a) * wheelR * 0.8);
        }
        ctx.stroke();
      }
    }
    // coupler
    ctx.beginPath();
    ctx.moveTo(x + carW, bodyBottom - carH * 0.12); ctx.lineTo(x + carW + gap, bodyBottom - carH * 0.12);
    ctx.stroke();

    return { x, y: top, w: carW, h: carH, line, idx: k };
  }

  /* ----- frame ----- */
  let boxes = [];
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (running) offset += speed * dt;
    const t = now / 1000;

    ctx.clearRect(0, 0, W, H);
    // faint horizon glow
    const hz = ctx.createRadialGradient(W * 0.68, trackY - carH, 0, W * 0.68, trackY - carH, Math.max(W, H) * 0.7);
    hz.addColorStop(0, "rgba(120,60,140,.22)");
    hz.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = hz; ctx.fillRect(0, 0, W, H);

    drawSkyline(t);
    drawStructure();

    // train moves left → right
    boxes = [];
    // car k sits at x = k * pitch + offset
    for (let k = Math.floor(-offset / pitch) - 1; k * pitch + offset < W; k++) {
      const idx = k; // labels read Research → Service from left to right
      boxes.push(drawCar(k * pitch + offset, idx, t, idx === hover));
    }

    if (!reduceMotion || !drawn) requestAnimationFrame(frame);
    drawn = true;
  }
  let drawn = false;

  /* ----- click a car to ride to that page ----- */
  function hit(e) {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const b = boxes.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    return b || null;
  }
  const hero = canvas.parentElement;
  hero.addEventListener("pointermove", (e) => {
    const b = hit(e);
    const prev = hover;
    hover = b ? b.idx : null;
    canvas.style.cursor = b ? "pointer" : "default";
    if (reduceMotion && prev !== hover) { drawn = false; requestAnimationFrame(frame); }
  });
  hero.addEventListener("pointerleave", () => { hover = null; canvas.style.cursor = "default"; });
  hero.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    const b = hit(e);
    if (b) location.href = b.line.href;
  });

  const toggle = document.getElementById("motion-toggle");
  if (toggle) {
    if (reduceMotion) toggle.hidden = true;
    toggle.addEventListener("click", () => {
      running = !running;
      toggle.textContent = running ? "Pause train" : "Start train";
      toggle.setAttribute("aria-pressed", String(!running));
    });
  }

  addEventListener("resize", () => { resize(); if (reduceMotion) { drawn = false; requestAnimationFrame(frame); } });
  resize();
  requestAnimationFrame(frame);
})();
