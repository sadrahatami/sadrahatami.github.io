/* ============================================================
   صدرا حاتمی — تجربه اسکرولی | موتور اصلی
   ۱) پرلودر  ۲) ساعت تهران  ۳) منو  ۴) پرتره ذره‌ای WebGL
   ۵) صحنه‌های آیزومتریک (کیس / رک سرور)  ۶) موتور اسکرول فصل‌ها
   ============================================================ */
(() => {
  "use strict";

  window.__errs = [];
  addEventListener("error", (e) => window.__errs.push(String(e.message)));

  const I18N = window.I18N;

  /* ---------- ابزارها ---------- */
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const faNum = (n) => Number(n).toLocaleString("fa-IR");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => innerWidth < 768;

  const state = { vh: innerHeight, time: 0, asm: 0, asmStart: -1, exit: 0, mx: 0, my: 0, tmx: 0, tmy: 0 };

  /* ============================================================
     ۱) پرلودر
     ============================================================ */
  const pre = $("#preloader"), plPct = $("#plPct"), plBar = $("#plBar");
  let plReady = false, plFinished = false;
  addEventListener("load", () => (plReady = true));
  setTimeout(() => (plReady = true), 3200);

  function finishPreloader() {
    if (plFinished) return;
    plFinished = true;
    pre.classList.add("done");
    document.documentElement.classList.add("loaded");
    setTimeout(() => { if (state.asmStart < 0) state.asmStart = performance.now(); }, 500);
    setTimeout(() => document.documentElement.classList.add("settled"), 2000);
  }
  if (reduced) {
    plPct.textContent = I18N.lang === "fa" ? "۱۰۰٪" : "100%";
    finishPreloader();
  } else {
    const plStart = performance.now();
    let plLastTick = performance.now();
    const plTick = (now) => {
      plLastTick = now;
      const t = clamp((now - plStart) / 1500, 0, 1);
      const v = Math.round(easeOut(t) * 100);
      plPct.textContent = (I18N.lang === "fa" ? faNum(v) : String(v)) + (I18N.lang === "fa" ? "٪" : "%");
      plBar.style.width = v + "%";
      if (t >= 1 && plReady) { finishPreloader(); return; }
      requestAnimationFrame(plTick);
    };
    requestAnimationFrame(plTick);
    /* پشتیبان تایمری: اگر rAF تولید نشد (تب مخفی/کامپوزیتور خاموش) پرلودر فریز نشود */
    setInterval(() => {
      const now = performance.now();
      if (!plFinished && now - plLastTick >= 350) plTick(now);
    }, 200);
  }

  /* ============================================================
     ۲) ساعت تهران
     ============================================================ */
  const clockEl = $("#clock");
  function tickClock() {
    try {
      clockEl.textContent = new Intl.DateTimeFormat(
        I18N.lang === "fa" ? "fa-IR" : "en-GB",
        { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tehran" }
      ).format(new Date());
    } catch (e) { clockEl.textContent = ""; }
  }
  tickClock();
  setInterval(tickClock, 30000);

  /* ============================================================
     ۳) هدر / منو / عمومی
     ============================================================ */
  const head = $("#siteHead"), toTop = $("#toTop");
  const onScrollUI = () => {
    head.classList.toggle("scrolled", scrollY > 10);
    toTop.classList.toggle("show", scrollY > 900);
  };
  addEventListener("scroll", onScrollUI, { passive: true });
  onScrollUI();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

  const overlay = $("#menuOverlay"), menuBtn = $("#menuBtn"), menuClose = $("#menuClose");
  function setMenu(open) {
    overlay.classList.toggle("open", open);
    overlay.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  menuBtn.addEventListener("click", () => setMenu(true));
  menuClose.addEventListener("click", () => setMenu(false));
  $$("#menuOverlay a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* reveal عمومی */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* سوالات متداول: تک‌بازشو */
  $$(".faq-item").forEach((d) => d.addEventListener("toggle", () => {
    if (d.open) $$(".faq-item[open]").forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* فرم: تا وقتی Formspree تنظیم نشده */
  const form = $("#orderForm");
  if (form && form.action.includes("YOUR_FORM_ID")) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert(I18N.t("form.alert"));
    });
  }

  /* حرکت ماوس (پارالاکس پرتره) */
  addEventListener("mousemove", (e) => {
    state.tmx = e.clientX / innerWidth - 0.5;
    state.tmy = e.clientY / innerHeight - 0.5;
  }, { passive: true });

  /* ============================================================
     ۴) پرتره ذره‌ای (WebGL)
     ============================================================ */
  const canvas = $("#portrait");
  const Portrait = (() => {
    let gl = null, prog = null, N = 0, cols = 126, rows = 145;
    let U = {}, built = false;
    const VERT = `
      attribute vec2 aScatter; attribute vec2 aTarget; attribute vec3 aColor;
      attribute float aSeed; attribute float aSize;
      uniform vec2 uRes; uniform vec4 uRect; uniform float uTime;
      uniform float uAsm; uniform float uExit; uniform vec2 uMouse; uniform float uAmp; uniform float uDpr;
      varying vec3 vColor; varying float vAlpha;
      void main(){
        float t = clamp(uAsm * 1.35 - aSeed * 0.35, 0.0, 1.0);
        t = t * t * (3.0 - 2.0 * t);
        vec2 tgt = uRect.xy + aTarget * uRect.zw;
        vec2 pos = mix(aScatter * uRes, tgt, t);
        pos.x += sin(uTime * 0.9 + aSeed * 43.0) * uAmp;
        pos.y += cos(uTime * 0.7 + aSeed * 57.0) * uAmp;
        pos += uMouse * (10.0 + aSeed * 34.0);
        pos.y -= uExit * uExit * (uRes.y * 0.5 + aSeed * uRes.y * 0.95);
        pos.x += uExit * (aSeed - 0.5) * uRes.x * 0.55;
        vAlpha = (1.0 - uExit * 1.15) * mix(0.3, 1.0, t);
        vColor = aColor;
        vec2 clip = (pos / uRes) * 2.0 - 1.0;
        gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
        gl_PointSize = aSize * uDpr * (1.0 + uExit * 0.6);
      }`;
    const FRAG = `
      precision mediump float;
      varying vec3 vColor; varying float vAlpha;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float d = max(abs(c.x), abs(c.y));
        if (d > 0.5) discard;
        float edge = smoothstep(0.5, 0.36, d);
        gl_FragColor = vec4(vColor, vAlpha * edge);
      }`;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        window.__errs.push("shader: " + gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    }
    function attrib(name, arr, size) {
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    }

    function build(pts) {
      if (!pts || pts.length < 200) { canvas.style.display = "none"; return; }
      N = pts.length;
      const scatter = [], target = [], color = [], seed = [], size = [];
      for (const p of pts) {
        scatter.push(-0.15 + Math.random() * 1.3, -0.2 + Math.random() * 1.35);
        target.push(p.x, p.y);
        color.push(Math.min(1, p.r * 1.12 + 0.03), Math.min(1, p.g * 1.12 + 0.03), Math.min(1, p.b * 1.12 + 0.04));
        seed.push(Math.random());
        size.push(1.9 + Math.random() * 2.6);
      }
      attrib("aScatter", scatter, 2);
      attrib("aTarget", target, 2);
      attrib("aColor", color, 3);
      attrib("aSeed", seed, 1);
      attrib("aSize", size, 1);
      built = true;
    }

    function init() {
      try { gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false }); }
      catch (e) { gl = null; }
      if (!gl) { canvas.style.display = "none"; return; }
      const vs = compile(gl.VERTEX_SHADER, VERT), fs = compile(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) { gl = null; canvas.style.display = "none"; return; }
      prog = gl.createProgram();
      gl.attachShader(prog, vs); gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        window.__errs.push("link: " + gl.getProgramInfoLog(prog));
        gl = null; canvas.style.display = "none"; return;
      }
      gl.useProgram(prog);
      ["uRes", "uRect", "uTime", "uAsm", "uExit", "uMouse", "uAmp", "uDpr"].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      resize();
    }

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(innerWidth * dpr);
      canvas.height = Math.round(innerHeight * dpr);
    }

    function makeCtx(w, h) {
      const oc = document.createElement("canvas");
      oc.width = w; oc.height = h;
      const ctx = oc.getContext("2d", { willReadFrequently: true });
      return ctx;
    }

    function buildFromImage(img) {
      cols = isMobile() ? 96 : 128;
      rows = Math.round(cols * 1.15);
      const ctx = makeCtx(cols, rows);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, cols, rows);
      const sc = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
      const w = img.naturalWidth * sc, h = img.naturalHeight * sc;
      ctx.drawImage(img, (cols - w) / 2, (rows - h) / 2, w, h);
      return collect(ctx, false);
    }
    function buildFallback() {
      cols = isMobile() ? 90 : 120;
      rows = Math.round(cols * 1.15);
      const ctx = makeCtx(cols, rows);
      ctx.clearRect(0, 0, cols, rows);
      ctx.fillStyle = "#c9cfdd";
      ctx.beginPath();
      ctx.ellipse(cols * 0.5, rows * 0.34, cols * 0.185, rows * 0.215, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8791a8";
      ctx.beginPath();
      ctx.moveTo(cols * 0.14, rows);
      ctx.quadraticCurveTo(cols * 0.18, rows * 0.6, cols * 0.38, rows * 0.55);
      ctx.lineTo(cols * 0.62, rows * 0.55);
      ctx.quadraticCurveTo(cols * 0.82, rows * 0.6, cols * 0.86, rows);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#454b5c";
      ctx.fillRect(cols * 0.30, rows * 0.78, cols * 0.40, rows * 0.25);
      return collect(ctx, true);
    }
    function collect(ctx, tinted) {
      const data = ctx.getImageData(0, 0, cols, rows).data;
      const pts = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
          const lum = 0.32 * r + 0.55 * g + 0.13 * b;
          if (a < 50 || lum < 16) continue;
          if (tinted) {
            const k = 0.55 + Math.random() * 0.45;
            pts.push({ x: (x + 0.5) / cols, y: (y + 0.5) / rows, r: k * (0.62 + Math.random() * 0.2), g: k * (0.7 + Math.random() * 0.15), b: k });
          } else {
            pts.push({ x: (x + 0.5) / cols, y: (y + 0.5) / rows, r: r / 255, g: g / 255, b: b / 255 });
          }
        }
      }
      return pts;
    }

    let heroHidden = false;
    function render(now) {
      if (!gl || !built) return;
      if (state.asmStart > 0) state.asm = easeOut(clamp((now - state.asmStart) / 2600, 0, 1));
      if (reduced) state.asm = 1;
      state.exit = clamp(scrollY / (state.vh * 0.95), 0, 1);
      state.mx = lerp(state.mx, state.tmx, 0.06);
      state.my = lerp(state.my, state.tmy, 0.06);
      if (state.exit >= 1 && state.asm >= 1) {
        if (!heroHidden) {
          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          heroHidden = true;
        }
        return;
      }
      heroHidden = false;

      const W = canvas.width, H = canvas.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const ar = cols / rows;
      /* پرتره با توجه به جهت زبان کنارِ متن می‌نشیند (فارسی: چپ، انگلیسی: راست)
         تا نوشتهٔ هیرو روی نقطه‌های صورت نیفتد. */
      const rtl = (document.documentElement.dir || "rtl").toLowerCase() !== "ltr";
      const wide = innerWidth >= 768;
      let pw = Math.min(W * 0.52, H * 0.9 * ar);
      let cx = W / 2;
      let oyFactor = 0.44;
      if (!wide) {
        /* موبایل: پرتره در فضای بالای متن جا می‌شود تا روی صورت نیفتد */
        const avail = Math.max(200, innerHeight - 400);
        pw = Math.min(innerWidth * 0.86, avail * ar) * dpr;
        oyFactor = 0.14;
      } else {
        cx = W * (rtl ? 0.325 : 0.675);
      }
      const ph = pw / ar;
      const ox = cx - pw / 2, oy = (H - ph) * oyFactor;

      gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U.uRes, W, H);
      gl.uniform4f(U.uRect, ox, oy, pw, ph);
      gl.uniform1f(U.uTime, state.time);
      gl.uniform1f(U.uAsm, state.asm);
      gl.uniform1f(U.uExit, state.exit);
      gl.uniform2f(U.uMouse, state.mx * 2, -state.my * 2);
      gl.uniform1f(U.uAmp, reduced ? 0 : 2.1);
      gl.uniform1f(U.uDpr, dpr);
      gl.drawArrays(gl.POINTS, 0, N);
    }

    init();
    const img = new Image();
    const startImg = () => build(buildFromImage(img));
    const startFallback = () => build(buildFallback());
    img.onload = startImg;
    img.onerror = startFallback;
    img.src = "profile.jpg";
    if (img.complete && img.naturalWidth) startImg();
    else if (img.complete) startFallback();

    return { render, resize };
  })();

  addEventListener("resize", () => {
    state.vh = innerHeight;
    Portrait.resize();
  });

  /* ============================================================
     ۵) صحنه‌های آیزومتریک
     ============================================================ */
  const SVGNS = "http://www.w3.org/2000/svg";
  const KX = 0.866, KY = 0.5;
  const isoPt = (cx, cy, x, y, z) => [cx + (x - y) * KX, cy + (x + y) * KY - z];
  const ptsStr = (arr) => arr.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, ((n >> 16) & 255) * f) | 0;
    const g = Math.min(255, ((n >> 8) & 255) * f) | 0;
    const b = Math.min(255, (n & 255) * f) | 0;
    return `rgb(${r},${g},${b})`;
  }
  function s(tag, attrs, parent) {
    const el = document.createElementNS(SVGNS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }
  function makePart(parent, { range, label, from, type }) {
    const g = s("g", { class: "part", "data-range": range }, parent);
    if (label) g.dataset.label = label; // کلید ترجمه
    if (from) g.dataset.from = from;
    if (type) g.dataset.type = type;
    return g;
  }
  function box(g, cx, cy, o) {
    const { x, y, z, w, d, h, c } = o;
    const T = [isoPt(cx, cy, x, y, z + h), isoPt(cx, cy, x + w, y, z + h), isoPt(cx, cy, x + w, y + d, z + h), isoPt(cx, cy, x, y + d, z + h)];
    const R = [isoPt(cx, cy, x + w, y, z + h), isoPt(cx, cy, x + w, y + d, z + h), isoPt(cx, cy, x + w, y + d, z), isoPt(cx, cy, x + w, y, z)];
    const L = [isoPt(cx, cy, x, y + d, z + h), isoPt(cx, cy, x + w, y + d, z + h), isoPt(cx, cy, x + w, y + d, z), isoPt(cx, cy, x, y + d, z)];
    s("polygon", { points: ptsStr(T), fill: shade(c, 1.35) }, g);
    s("polygon", { points: ptsStr(R), fill: shade(c, 1.0) }, g);
    s("polygon", { points: ptsStr(L), fill: shade(c, 0.6) }, g);
  }
  function circlePts(cx, cy, x0, y0, z0, r, seg = 36) {
    const arr = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      arr.push(isoPt(cx, cy, x0 + Math.cos(a) * r, y0, z0 + Math.sin(a) * r));
    }
    return arr;
  }
  const FANS = [];
  function fan(parent, cx, cy, x0, y0, z0, r, color, cfg) {
    const g = makePart(parent, Object.assign({ type: "fan" }, cfg));
    s("polygon", { points: ptsStr(circlePts(cx, cy, x0, y0, z0, r)), fill: "rgba(8,8,10,0.9)", stroke: color, "stroke-width": 3 }, g);
    const blades = s("path", { d: "", fill: "none", stroke: color, "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0.85 }, g);
    s("polygon", { points: ptsStr(circlePts(cx, cy, x0, y0, z0, r * 0.18, 12)), fill: color }, g);
    const fo = { blades, x0, y0, z0, r, cx, cy, angle: Math.random() * 6, active: false };
    g.__fan = fo;
    FANS.push(fo);
    return g;
  }
  function cable(parent, cx, cy, p0, pc, p1, color, cfg) {
    const g = makePart(parent, Object.assign({ type: "cable" }, cfg));
    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28, it = 1 - t;
      pts.push(isoPt(cx, cy,
        it * it * p0[0] + 2 * it * t * pc[0] + t * t * p1[0],
        it * it * p0[1] + 2 * it * t * pc[1] + t * t * p1[1],
        it * it * p0[2] + 2 * it * t * pc[2] + t * t * p1[2]));
    }
    s("path", {
      d: "M" + pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L"),
      class: "cable", stroke: color, pathLength: 1,
    }, g);
    return g;
  }
  function leds(g, cx, cy, x0, y0, z0, n, colors, gap) {
    for (let i = 0; i < n; i++) {
      const x = x0 + i * gap, z = z0;
      const q = [isoPt(cx, cy, x, y0, z), isoPt(cx, cy, x + 5, y0, z), isoPt(cx, cy, x + 5, y0, z - 5), isoPt(cx, cy, x, y0, z - 5)];
      s("polygon", {
        points: ptsStr(q), fill: colors[i % colors.length], class: "led",
        style: "animation-delay:" + (i * 0.19).toFixed(2) + "s",
      }, g);
    }
  }
  function groundShadow(svg, cx, cy, rx, ry) {
    const defs = s("defs", {}, svg);
    const f = s("filter", { id: "gBlur", x: "-60%", y: "-60%", width: "220%", height: "220%" }, defs);
    s("feGaussianBlur", { stdDeviation: 16 }, f);
    s("ellipse", { cx, cy, rx, ry, fill: "rgba(0,0,0,0.6)", filter: "url(#gBlur)" }, svg);
  }
  function setCentroids(svg) {
    $$(".part", svg).forEach((el) => {
      try {
        const bb = el.getBBox();
        el.style.transformOrigin = (bb.x + bb.width / 2) + "px " + (bb.y + bb.height / 2) + "px";
      } catch (e) { /* noop */ }
    });
  }

  /* ---------- صحنه ۱: اسمبل کیس ---------- */
  function buildScene1() {
    const svg = $("#scene1");
    const CX = 545, CY = 430;
    groundShadow(svg, 560, 668, 250, 42);
    const g = s("g", {}, svg);
    const R = "dy:70,r:-5,s:.9";

    box(makePart(g, { range: "0.02,0.08", label: "p.floor", from: R }), CX, CY, { x: 0, y: 0, z: 0, w: 300, d: 170, h: 12, c: "#26262b" });
    box(makePart(g, { range: "0.06,0.13", label: "p.tray", from: R }), CX, CY, { x: 0, y: 0, z: 0, w: 300, d: 10, h: 410, c: "#202025" });
    box(makePart(g, { range: "0.11,0.17", label: "p.back", from: R }), CX, CY, { x: 0, y: 0, z: 0, w: 10, d: 170, h: 410, c: "#191920" });
    box(makePart(g, { range: "0.15,0.22", label: "p.mobo", from: R }), CX, CY, { x: 24, y: 10, z: 80, w: 252, d: 8, h: 300, c: "#131520" });
    box(makePart(g, { range: "0.21,0.27", label: "p.cpu", from: R }), CX, CY, { x: 95, y: 18, z: 235, w: 60, d: 8, h: 58, c: "#3a4250" });
    const coolerG = makePart(g, { range: "0.26,0.32", label: "p.cooler", from: R });
    box(coolerG, CX, CY, { x: 86, y: 18, z: 316, w: 78, d: 10, h: 56, c: "#23262e" });
    s("polygon", { points: ptsStr(circlePts(CX, CY, 125, 28, 344, 30)), fill: "rgba(8,8,10,0.9)", stroke: "#7aa2ff", "stroke-width": 3 }, coolerG);
    s("polygon", { points: ptsStr(circlePts(CX, CY, 125, 28, 344, 7, 12)), fill: "#7aa2ff" }, coolerG);
    box(makePart(g, { range: "0.31,0.35", label: "p.ram1", from: R }), CX, CY, { x: 180, y: 18, z: 300, w: 14, d: 8, h: 88, c: "#7aa2ff" });
    box(makePart(g, { range: "0.34,0.38", label: "p.ram2", from: R }), CX, CY, { x: 200, y: 18, z: 300, w: 14, d: 8, h: 88, c: "#9db8ff" });
    box(makePart(g, { range: "0.38,0.46", label: "p.gpu", from: "dx:190,r:4,s:.92" }), CX, CY, { x: 40, y: 18, z: 118, w: 212, d: 26, h: 58, c: "#22252d" });
    box(makePart(g, { range: "0.46,0.52", label: "p.psu", from: R }), CX, CY, { x: 14, y: 22, z: 12, w: 200, d: 126, h: 66, c: "#1a1a1f" });
    box(makePart(g, { range: "0.52,0.57", label: "p.ssd", from: R }), CX, CY, { x: 214, y: 20, z: 192, w: 72, d: 10, h: 44, c: "#2b2e36" });
    fan(g, CX, CY, 78, 170, 300, 46, "#8a919e", { range: "0.57,0.63", label: "p.fan1", from: R });
    fan(g, CX, CY, 78, 170, 170, 46, "#8a919e", { range: "0.61,0.67", label: "p.fan2", from: R });
    box(makePart(g, { range: "0.67,0.72", label: "p.rim", from: "dy:-70,r:5,s:.9" }), CX, CY, { x: 0, y: 0, z: 420, w: 300, d: 170, h: 10, c: "#26262b" });

    const glass = makePart(g, { range: "0.72,0.79", label: "p.glass", from: "dx:260,s:.96" });
    s("polygon", {
      points: ptsStr([isoPt(CX, CY, 300, 0, 12), isoPt(CX, CY, 300, 170, 12), isoPt(CX, CY, 300, 170, 426), isoPt(CX, CY, 300, 0, 426)]),
      fill: "rgba(150,185,255,0.06)", stroke: "rgba(150,185,255,0.4)", "stroke-width": 1.5,
    }, glass);

    const strip = makePart(g, { range: "0.79,0.85", label: "p.rgb", from: "dy:30" });
    s("line", {
      x1: isoPt(CX, CY, 40, 46, 114)[0], y1: isoPt(CX, CY, 40, 46, 114)[1],
      x2: isoPt(CX, CY, 252, 46, 114)[0], y2: isoPt(CX, CY, 252, 46, 114)[1],
      stroke: "#7aa2ff", "stroke-width": 10, "stroke-linecap": "round", opacity: 0.25,
    }, strip);
    s("line", {
      x1: isoPt(CX, CY, 40, 46, 114)[0], y1: isoPt(CX, CY, 40, 46, 114)[1],
      x2: isoPt(CX, CY, 252, 46, 114)[0], y2: isoPt(CX, CY, 252, 46, 114)[1],
      stroke: "#bcd0ff", "stroke-width": 3.5, "stroke-linecap": "round",
    }, strip);

    const glow = makePart(g, { range: "0.85,0.93", label: "p.ready", from: "s:.6" });
    s("ellipse", { cx: 560, cy: 660, rx: 260, ry: 44, fill: "rgba(122,162,255,0.13)", filter: "url(#gBlur)" }, glow);

    setCentroids(svg);
  }

  /* ---------- صحنه ۲: رک سرور و شبکه ---------- */
  function buildScene2() {
    const svg = $("#scene2");
    const CX = 430, CY = 460;
    groundShadow(svg, 470, 640, 230, 40);
    const g = s("g", {}, svg);
    const R = "dy:70,r:-5,s:.9";

    box(makePart(g, { range: "0.02,0.08", label: "p.base", from: R }), CX, CY, { x: -12, y: -12, z: 0, w: 184, d: 184, h: 14, c: "#232327" });
    const posts = makePart(g, { range: "0.06,0.13", label: "p.posts", from: R });
    [[0, 0], [150, 0], [0, 150], [150, 150]].forEach(([x, y]) => box(posts, CX, CY, { x, y, z: 0, w: 10, d: 10, h: 440, c: "#2a2a30" }));

    const LEDC = ["#4ade80", "#7aa2ff", "#fbbf24"];
    const servers = [
      { z: 26, a: 0.14, b: 0.20, label: "p.srv1" },
      { z: 118, a: 0.22, b: 0.28, label: "p.srv2" },
      { z: 210, a: 0.30, b: 0.36, label: "p.srv3" },
      { z: 302, a: 0.38, b: 0.44, label: "p.srv4" },
    ];
    servers.forEach((sv) => {
      const sg = makePart(g, { range: sv.a + "," + sv.b, label: sv.label, from: "dx:-230,r:3,s:.94" });
      box(sg, CX, CY, { x: 8, y: 8, z: sv.z, w: 144, d: 144, h: 70, c: "#191b21" });
      leds(sg, CX, CY, 30, 152, sv.z + 58, 8, LEDC, 13);
      for (let v = 0; v < 3; v++) {
        const p1 = isoPt(CX, CY, 92, 152, sv.z + 52 - v * 10), p2 = isoPt(CX, CY, 138, 152, sv.z + 52 - v * 10);
        s("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "#2b2d34", "stroke-width": 3, "stroke-linecap": "round" }, sg);
      }
    });

    const sw = makePart(g, { range: "0.46,0.52", label: "p.switch", from: "dy:90" });
    box(sw, CX, CY, { x: 8, y: 8, z: 394, w: 144, d: 144, h: 36, c: "#1c1f26" });
    leds(sw, CX, CY, 24, 152, 420, 10, ["#4ade80", "#7aa2ff"], 12);

    box(makePart(g, { range: "0.52,0.57", label: "p.cap", from: "dy:-60" }), CX, CY, { x: -12, y: -12, z: 444, w: 184, d: 184, h: 12, c: "#232327" });

    cable(g, CX, CY, [152, 50, 402], [400, 210, 230], [152, 80, 64], "#7aa2ff", { range: "0.57,0.63", label: "p.cbl1" });
    cable(g, CX, CY, [152, 80, 404], [430, 130, 300], [152, 80, 156], "#4ade80", { range: "0.62,0.68", label: "p.cbl2" });
    cable(g, CX, CY, [152, 110, 406], [410, 230, 350], [152, 80, 248], "#fbbf24", { range: "0.67,0.73", label: "p.cbl3" });
    cable(g, CX, CY, [152, 60, 408], [380, 120, 410], [152, 80, 340], "#f472b6", { range: "0.72,0.78", label: "p.cbl4" });
    cable(g, CX, CY, [152, 90, 410], [440, -60, 430], [555, -20, 306], "#9db8ff", { range: "0.78,0.84", label: "p.net" });

    const cloud = makePart(g, { range: "0.78,0.85", label: "p.live", from: "dy:-40,s:.7" });
    s("polygon", { points: ptsStr(circlePts(CX, CY, 560, -20, 300, 52)), fill: "rgba(122,162,255,0.07)", stroke: "#9db8ff", "stroke-width": 2.5 }, cloud);
    s("polygon", { points: ptsStr(circlePts(CX, CY, 560, -20, 300, 20, 16)), fill: "#9db8ff" }, cloud);

    setCentroids(svg);
  }

  buildScene1();
  buildScene2();

  /* ============================================================
     ۶) موتور اسکرول فصل‌ها
     ============================================================ */
  function parseFrom(str) {
    const from = { dx: 0, dy: 80, r: 0, s: 1, sx: null, o: 0 };
    (str || "").split(",").forEach((kv) => {
      if (!kv) return;
      const [k, v] = kv.split(":");
      from[k] = parseFloat(v);
    });
    return from;
  }

  const chapters = [];
  (function initChapters() {
    $$(".chapter").forEach((sec) => {
      const live = $(".live-label b", sec);
      const parts = $$("[data-range]", sec).map((el) => {
        const r = el.dataset.range.split(",").map(Number);
        if (el.dataset.type === "cable") el.style.strokeDashoffset = "1";
        return {
          el, a: r[0], b: r[1], from: parseFrom(el.dataset.from),
          label: el.dataset.label || null, type: el.dataset.type || "part",
        };
      });
      chapters.push({ sec, parts, live, lastP: -1 });
    });
  })();

  function applyPart(p, t) {
    const e = easeInOut(t);
    if (p.type === "cable") {
      p.el.style.strokeDashoffset = String(1 - e);
      p.el.classList.toggle("live", t >= 0.98 && !reduced);
      return;
    }
    const f = p.from;
    p.el.style.opacity = lerp(f.o, 1, e).toFixed(3);
    let tr = "translate(" + lerp(f.dx, 0, e).toFixed(2) + "px," + lerp(f.dy, 0, e).toFixed(2) + "px)";
    if (f.r) tr += " rotate(" + lerp(f.r, 0, e).toFixed(2) + "deg)";
    if (f.s !== 1 || f.sx !== null) tr += " scale(" + lerp(f.s, 1, e).toFixed(3) + ")";
    if (f.sx !== null) tr += " scaleX(" + lerp(f.sx, 1, easeOut(e)).toFixed(3) + ")";
    p.el.style.transform = tr;
    if (p.type === "fan" && t >= 0.98 && p.el.__fan) p.el.__fan.active = true;
  }

  function tickFans(dt) {
    if (reduced) return;
    for (const f of FANS) {
      if (!f.active) continue;
      f.angle += dt * 5;
      let d = "";
      for (let i = 0; i < 5; i++) {
        const a = f.angle + (i * Math.PI * 2) / 5;
        const p1 = isoPt(f.cx, f.cy, f.x0 + Math.cos(a) * f.r * 0.22, f.y0, f.z0 + Math.sin(a) * f.r * 0.22);
        const p2 = isoPt(f.cx, f.cy, f.x0 + Math.cos(a) * f.r * 0.88, f.y0, f.z0 + Math.sin(a) * f.r * 0.88);
        d += "M" + p1[0].toFixed(1) + "," + p1[1].toFixed(1) + "L" + p2[0].toFixed(1) + "," + p2[1].toFixed(1);
      }
      f.blades.setAttribute("d", d);
    }
  }

  function tickChapters() {
    for (const ch of chapters) {
      const r = ch.sec.getBoundingClientRect();
      const total = r.height - state.vh;
      if (total <= 0) continue;
      const p = clamp(-r.top / total, 0, 1);
      if (Math.abs(p - ch.lastP) < 0.0004) continue;
      ch.lastP = p;
      let active = null, done = null;
      for (const pt of ch.parts) {
        const t = clamp((p - pt.a) / (pt.b - pt.a), 0, 1);
        applyPart(pt, t);
        if (pt.label) {
          if (t > 0.02 && t < 0.98 && !active) active = pt.label;
          if (t >= 0.98) done = pt.label;
        }
      }
      const key = active || done || (ch.parts[0] && ch.parts[0].label);
      if (key && ch.live) {
        const txt = I18N.t(key);
        if (ch.live.textContent !== txt) ch.live.textContent = txt;
      }
    }
  }

  /* نشانگر فصل */
  const indSecs = $$("[data-num]");
  const ciBox = $(".ch-ind"), ciNum = $("#ciNum"), ciTtl = $("#ciTtl"), pgTxt = $("#pgTxt");
  let curInd = null, lastIdx = -1;
  function setPg(i) {
    lastIdx = i;
    if (i < 0) return;
    pgTxt.textContent = I18N.tpl("ui.chapter", {
      n: I18N.lang === "fa" ? faNum(i + 1) : String(i + 1),
      t: I18N.lang === "fa" ? faNum(indSecs.length) : String(indSecs.length),
    });
  }
  function tickIndicator() {
    let cur = null;
    for (const sec of indSecs) {
      const r = sec.getBoundingClientRect();
      if (r.top <= state.vh * 0.55 && r.bottom >= state.vh * 0.45) { cur = sec; break; }
    }
    if (cur !== curInd) {
      curInd = cur;
      if (cur) {
        ciBox.classList.add("show");
        ciNum.textContent = I18N.fmt2(parseInt(cur.dataset.num, 10));
        ciTtl.textContent = I18N.t(cur.dataset.tkey);
        setPg(indSecs.indexOf(cur));
      } else {
        ciBox.classList.remove("show");
      }
    }
  }

  /* خروج هیرو */
  const heroName = $(".hero-name"), heroIntro = $(".hero-intro"), heroPill = $(".hero-pill");
  const heroSign = $(".hero-sign");
  const setSign = (v) => { if (heroSign) heroSign.style.opacity = v; };
  let lastExit = -1;
  function tickHero() {
    const e = clamp(scrollY / (state.vh * 0.95), 0, 1);
    if (e === lastExit) return;
    lastExit = e;
    if (e >= 1) {
      heroName.style.opacity = "0";
      heroIntro.style.opacity = "0";
      heroPill.style.opacity = "0";
      setSign("0");
      canvas.style.opacity = "0";
      return;
    }
    heroName.style.opacity = String(clamp(1 - e * 1.35, 0, 1));
    heroName.style.transform = "translateY(" + (e * 26).toFixed(2) + "vh)";
    const io2 = String(clamp(1 - e * 2.4, 0, 1));
    heroIntro.style.opacity = io2;
    heroPill.style.opacity = io2;
    setSign(String(clamp(1 - e * 1.5, 0, 1)));
    canvas.style.opacity = String(clamp(1 - e * 1.25, 0, 1));
  }
  canvas.style.opacity = "1";

  /* تغییر زبان → رندر دوباره برچسب‌ها */
  document.addEventListener("langchange", () => {
    tickClock();
    chapters.forEach((ch) => (ch.lastP = -2));
    curInd = null;
    setPg(lastIdx);
  });

  /* حلقه اصلی — با پشتیبان تایمری برای محیط‌های بدون rAF */
  let lastT = performance.now(), lastLoopTick = performance.now();
  function loop(now) {
    lastLoopTick = now;
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;
    state.vh = innerHeight;
    state.time = now / 1000;
    tickHero();
    tickChapters();
    tickIndicator();
    tickFans(dt);
    Portrait.render(now);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  setInterval(() => {
    const now = performance.now();
    if (now - lastLoopTick >= 350) loop(now);
  }, 200);
})();
