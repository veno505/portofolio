/* veno-fx.js: pasang tepat sebelum </body> */
(() => {
  // ===== PENGATURAN =====
  const VIDEO_URL = '';            // contoh: 'veno.mp4' (taruh di folder yang sama dengan index.html)
  const SEMBUNYIKAN_UPLOAD = false; // true = tombol upload disembunyikan dari pengunjung

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  const css = `
  :root{--ease:cubic-bezier(.16,1,.3,1)}
  .editorial-card{border-radius:28px;transition:border-color .35s,box-shadow .45s var(--ease),opacity .75s var(--ease)}
  .editorial-card:hover{box-shadow:0 28px 60px -28px rgba(255,77,28,.24)}
  .project-card:hover,.lookbook-card:hover,.music-card:hover{transition-delay:0s!important}
  .portrait-showcase.tilt-card{transition:background .5s,border-color .35s}
  .reveal,.reveal-left,.reveal-right,.reveal-scale{transition-duration:.75s;transition-timing-function:var(--ease)}
  [class*="tracking-[0.2"]{letter-spacing:.1em}
  a,button{transition-timing-function:var(--ease)}
  button:active{transform:scale(.96)}
  .nav-link{position:relative}
  .nav-link::after{content:'';position:absolute;left:0;right:0;bottom:-6px;height:2px;border-radius:2px;background:#FF4D1C;transform:scaleX(0);transition:transform .4s var(--ease)}
  .nav-link:hover::after,.nav-link.on::after{transform:scaleX(1)}
  .fx-mag{transition:transform .4s var(--ease),background-color .25s,border-color .25s}
  #cursor-ring{display:none!important}
  .fx-dot,.fx-ring,.fx-glow,.fx-ripple,.fx-spark{position:fixed;left:0;top:0;pointer-events:none;border-radius:99px;z-index:120}
  .fx-dot,.fx-ring,.fx-glow{will-change:transform,opacity}
  .fx-dot{width:6px;height:6px;margin:-3px;background:radial-gradient(circle at 35% 35%,#fff 0%,#FF6B3D 55%,#FF4D1C 100%);box-shadow:0 0 10px rgba(255,77,28,.65)}
  .fx-ring{width:38px;height:38px;margin:-19px;border:1.25px solid rgba(255,255,255,.38);background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.34) 0%,rgba(255,255,255,.08) 54%,rgba(255,77,28,.08) 100%);backdrop-filter:blur(5px) saturate(160%);-webkit-backdrop-filter:blur(5px) saturate(160%);box-shadow:inset 0 1.5px 3px rgba(255,255,255,.55),inset 0 -2px 6px rgba(255,77,28,.22),0 10px 26px -8px rgba(0,0,0,.38);display:grid;place-items:center;font:600 11px 'Plus Jakarta Sans',sans-serif;letter-spacing:.03em;color:#fff;transition:width .36s var(--ease),height .36s var(--ease),margin .36s var(--ease),background .3s,border-color .3s,border-radius .3s,box-shadow .3s}
  html.light-frost .fx-ring{border-color:rgba(15,23,42,.22);background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.72) 0%,rgba(255,255,255,.22) 55%,rgba(255,77,28,.1) 100%);box-shadow:inset 0 1.5px 3px rgba(255,255,255,.9),inset 0 -2px 6px rgba(255,77,28,.16),0 10px 24px -8px rgba(15,23,42,.22)}
  .fx-ring.hover{width:56px;height:56px;margin:-28px;border-color:rgba(255,92,40,.65);background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.36) 0%,rgba(255,77,28,.16) 62%,rgba(255,77,28,.08) 100%);box-shadow:inset 0 1.5px 4px rgba(255,255,255,.6),inset 0 -2px 8px rgba(255,77,28,.3),0 12px 28px -8px rgba(255,77,28,.28)}
  .fx-ring.label{width:76px;height:76px;margin:-38px;border-color:rgba(255,255,255,.5);background:radial-gradient(circle at 28% 24%,rgba(255,146,102,.92) 0%,rgba(255,77,28,.88) 58%,rgba(210,48,10,.92) 100%);box-shadow:inset 0 1.5px 4px rgba(255,255,255,.65),0 14px 32px -8px rgba(255,77,28,.45)}
  .fx-ring.text{width:3px;height:28px;margin:-14px -1.5px;border-radius:2px;border:none;background:#FF4D1C;backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:0 0 10px rgba(255,77,28,.5)}
  #hero-focus-box{transition:border-color .45s var(--ease),box-shadow .45s var(--ease)}
  #hero-focus-box.is-tracking{border-color:rgba(255,255,255,.95);box-shadow:0 0 0 1px rgba(255,77,28,.24),inset 0 0 24px rgba(255,255,255,.05)}
  #hero-focus-box.is-tracking #hero-focus-cross{color:#FF6B3D;opacity:.95}
  #hero-focus-box.is-snap{border-color:#34D399!important;box-shadow:0 0 24px rgba(52,211,153,.45),inset 0 0 28px rgba(255,255,255,.35)!important}
  #hero-focus-box.is-snap #hero-focus-cross{color:#34D399!important;opacity:1!important;transform:translate(-50%,-50%) scale(1.25)}
  .fx-shutter-flash{position:absolute;inset:0;pointer-events:none;background:#fff;opacity:0;z-index:24}
  .fx-glow{width:340px;height:340px;margin:-170px;z-index:1;background:radial-gradient(circle,rgba(255,77,28,.11),transparent 65%)}
  .fx-ripple{width:14px;height:14px;margin:-7px;border:2px solid #FF4D1C}
  .fx-spark{width:5px;height:5px;margin:-2.5px;background:#FF4D1C}
  @media (hover:hover) and (pointer:fine){body.fx-cur,body.fx-cur a,body.fx-cur button{cursor:none}}
  #portrait-parallax-wrap{will-change:transform}
  .fx-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;pointer-events:none;transition:opacity .6s}
  .is-video .fx-video{opacity:1}
  .is-video #hero-portrait-img,.is-video #default-portrait-art{opacity:0}
  #hero-stage:has(.is-video) :is(#focus-frame-overlay,#preset-halftone-layer,#preset-split-glass,#preset-amber-card,#portrait-blur-layer){opacity:0}
  #hero-stage:has(.is-video) #hero-focus-reveal{clip-path:none!important}
  .fx-bar{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
  .fx-bar button{padding:9px 16px;border-radius:99px;border:1px solid var(--border-strong);color:var(--text-main);font-size:12px}
  .fx-bar button:hover{border-color:#FF4D1C}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}}
  `;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

  /* ---------- Scroll halus ---------- */
  function smoothScroll() {
    if (calm) return;
    $$('#tools-grid,#project-modal,#lookbook-modal').forEach(e => e.setAttribute('data-lenis-prevent', ''));
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js';
    s.onload = () => {
      document.documentElement.classList.remove('scroll-smooth');
      document.documentElement.style.scrollBehavior = 'auto';
      const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true });
      const raf = t => {
        if (!document.hidden) lenis.raf(t);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
      $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
        const t = $(a.getAttribute('href'));
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: 1.15 }); }
      }));
    };
    document.body.appendChild(s);
  }

  /* ---------- Efek cursor ---------- */
  function burst(x, y) {
    const make = cls => {
      const el = document.createElement('div');
      el.className = cls;
      el.style.transform = `translate3d(${x}px,${y}px,0)`;
      document.body.appendChild(el);
      return el;
    };
    const r = make('fx-ripple');
    r.animate([
      { transform: `translate3d(${x}px,${y}px,0) scale(1)`, opacity: 1 },
      { transform: `translate3d(${x}px,${y}px,0) scale(5.5)`, opacity: 0 }
    ], { duration: 550, easing: 'ease-out' }).onfinish = () => r.remove();
    for (let i = 0; i < 6; i++) {
      const p = make('fx-spark'), a = i * Math.PI / 3;
      const tx = x + Math.cos(a) * 42, ty = y + Math.sin(a) * 42;
      p.animate([
        { transform: `translate3d(${x}px,${y}px,0)`, opacity: 1 },
        { transform: `translate3d(${tx}px,${ty}px,0)`, opacity: 0 }
      ], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => p.remove();
    }
  }

  function cursor() {
    if (calm) return;
    addEventListener('pointerdown', e => {
      if (e.target.closest('#hero-stage') && !e.target.closest('a,button,input,select')) return;
      burst(e.clientX, e.clientY);
    }, { passive: true });
    if (!fine) return;
    const [glow, ring, dot] = ['fx-glow', 'fx-ring', 'fx-dot'].map(c => {
      const el = document.createElement('div'); el.className = c; document.body.appendChild(el); return el;
    });
    document.body.classList.add('fx-cur');
    let x = -300, y = -300, rx = x, ry = y, gx = x, gy = y;
    let curVis = 1, tgtVis = 1; // Continuous 0..1 visibility for silky morph handoff
    let running = false;
    let ringHasState = false;

    function wakeCursor() {
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    }

    function loop() {
      const dx = x - rx, dy = y - ry;
      const gdx = x - gx, gdy = y - gy;
      const dv = tgtVis - curVis;
      rx += dx * .19; ry += dy * .19;
      gx += gdx * .085; gy += gdy * .085;
      curVis += dv * .16;

      const visScale = 0.42 + 0.58 * curVis;
      const dotScale = 0.25 + 0.75 * curVis;
      const opStr = curVis < 0.005 ? '0' : curVis > 0.995 ? '1' : curVis.toFixed(3);

      dot.style.opacity = opStr;
      dot.style.transform = `translate3d(${x}px,${y}px,0) scale(${dotScale.toFixed(3)})`;
      glow.style.transform = `translate3d(${gx.toFixed(1)}px,${gy.toFixed(1)}px,0)`;
      ring.style.opacity = opStr;

      const distSq = dx * dx + dy * dy;
      if (!ringHasState && distSq > 4 && curVis > 0.15) {
        const s = Math.min(Math.sqrt(distSq) / 165, .32) * curVis;
        const a = Math.atan2(dy, dx);
        ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0) rotate(${a.toFixed(3)}rad) scale(${((1 + s) * visScale).toFixed(3)},${((1 - s * .52) * visScale).toFixed(3)}) rotate(${(-a).toFixed(3)}rad)`;
      } else {
        ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0) scale(${visScale.toFixed(3)})`;
      }

      // Auto-sleep loop saat kursor & morph diam agar CPU & GPU 0% di idle
      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15 && Math.abs(gdx) < 0.25 && Math.abs(gdy) < 0.25 && Math.abs(dv) < 0.004) {
        rx = x; ry = y; gx = x; gy = y; curVis = tgtVis;
        const endScale = 0.42 + 0.58 * curVis;
        const endOp = curVis === 0 ? '0' : '1';
        dot.style.opacity = endOp;
        dot.style.transform = `translate3d(${x}px,${y}px,0) scale(${(0.25 + 0.75 * curVis).toFixed(3)})`;
        ring.style.opacity = endOp;
        ring.style.transform = `translate3d(${rx}px,${ry}px,0) scale(${endScale.toFixed(3)})`;
        glow.style.transform = `translate3d(${gx}px,${gy}px,0)`;
        running = false;
        return;
      }
      requestAnimationFrame(loop);
    }

    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      wakeCursor();
    }, { passive: true });

    // delegasi event: tetap jalan walau kartu dirender ulang
    let lastClass = 'fx-ring', lastLabel = '';
    const setCursorVis = v => {
      const clamped = Math.max(0, Math.min(1, v));
      if (Math.abs(clamped - tgtVis) < 0.004) return;
      tgtVis = clamped;
      wakeCursor();
    };

    document.addEventListener('pointerover', e => {
      const t = e.target;
      let label = '';
      if (t.closest('.project-card')) label = 'Buka';
      else if (t.closest('[data-upload-slot]')) label = 'Ganti';
      else if (t.closest('.lookbook-card')) label = 'Lihat';
      else if (t.closest('.music-card')) label = 'Musik';
      const text = !!t.closest('input:not([type=range]),textarea');
      const nextLabel = text ? '' : label;
      const nextClass = 'fx-ring' + (text ? ' text' : label ? ' label' : t.closest('a,button,select,input') ? ' hover' : '');
      if (nextLabel !== lastLabel) {
        ring.textContent = nextLabel;
        lastLabel = nextLabel;
      }
      if (nextClass !== lastClass) {
        ring.className = nextClass;
        lastClass = nextClass;
        ringHasState = !!(text || label || t.closest('a,button,select,input'));
      }
    }, { passive: true });

    // tombol "magnet" (skip .magnetic agar tidak bentrok dengan listener bawaan)
    $$('header a:not(.magnetic),header button:not(.magnetic),#hero-mini-player button,.filter-btn,.preset-btn,.copy-btn,#contact-form button[type=submit]').forEach(b => {
      b.classList.add('fx-mag');
      let r = null, raf = false, lx = 0, ly = 0;
      b.addEventListener('pointerenter', () => { r = b.getBoundingClientRect(); }, { passive: true });
      b.addEventListener('pointermove', e => {
        lx = e.clientX; ly = e.clientY;
        if (raf) return;
        raf = true;
        requestAnimationFrame(() => {
          raf = false;
          if (!r) r = b.getBoundingClientRect();
          b.style.transform = `translate3d(${((lx - r.left - r.width / 2) * .22).toFixed(1)}px,${((ly - r.top - r.height / 2) * .22).toFixed(1)}px,0)`;
        });
      }, { passive: true });
      b.addEventListener('pointerleave', () => { r = null; b.style.transform = ''; }, { passive: true });
    });

    // Unified silky spring loop + 46px (~0.8-1cm) magnetic proximity sensor di sekitar #hero-stage
    const stage = $('#hero-stage'),
      wrap = $('#portrait-parallax-wrap'),
      blurWrap = $('#portrait-parallax-blur'),
      focusReveal = $('#hero-focus-reveal'),
      focusBox = $('#hero-focus-box');
    if (stage && wrap) {
      // Resting focus box geometry (tepat di wajah Veno): left 26.5%, top 9.5%, width 44%, height 45%
      const REST_W = 0.44, REST_H = 0.45, REST_CX = 0.485, REST_CY = 0.32;
      const SENSOR_PX = 38; // 1cm zona sensor di sekeliling card foto
      let sr = null, srDirty = true, stageW = stage.clientWidth || 460, stageH = stage.clientHeight || 613;
      let inHero = false, inZone = false;
      let fCurX = 0, fCurY = 0, fCurS = 1;
      let fTgtX = 0, fTgtY = 0, fTgtS = 1;
      let pCurX = 0, pCurY = 0, pTgtX = 0, pTgtY = 0;
      let fRunning = false;

      const markRectDirty = () => { srDirty = true; };
      addEventListener('resize', markRectDirty, { passive: true });
      addEventListener('scroll', markRectDirty, { passive: true });

      function applyRevealClip(atRest) {
        if (!focusReveal) return;
        if (atRest) {
          focusReveal.style.clipPath = '';
          return;
        }
        const W = stageW, H = stageH;
        const cx = W * REST_CX + fCurX;
        const cy = H * REST_CY + fCurY;
        const hw = W * REST_W * fCurS * 0.5;
        const hh = H * REST_H * fCurS * 0.5;
        const t = Math.max(0, cy - hh);
        const l = Math.max(0, cx - hw);
        const r = Math.max(0, W - (cx + hw));
        const b = Math.max(0, H - (cy + hh));
        focusReveal.style.clipPath = `inset(${t.toFixed(1)}px ${r.toFixed(1)}px ${b.toFixed(1)}px ${l.toFixed(1)}px)`;
      }

      function focusLoop() {
        const ease = inHero ? 0.22 : (inZone ? 0.16 : 0.10);
        const dx = fTgtX - fCurX, dy = fTgtY - fCurY, ds = fTgtS - fCurS;
        const pdx = pTgtX - pCurX, pdy = pTgtY - pCurY;

        fCurX += dx * ease;
        fCurY += dy * ease;
        fCurS += ds * (inZone ? 0.18 : 0.10);
        pCurX += pdx * 0.10;
        pCurY += pdy * 0.10;

        const pTf = `translate3d(${pCurX.toFixed(2)}px,${pCurY.toFixed(2)}px,0)`;
        wrap.style.transform = pTf;
        if (blurWrap) blurWrap.style.transform = pTf;
        if (focusBox) {
          focusBox.style.transform = `translate3d(${fCurX.toFixed(2)}px,${fCurY.toFixed(2)}px,0) scale(${fCurS.toFixed(4)})`;
        }
        applyRevealClip(false);

        if (
          Math.abs(dx) < 0.12 && Math.abs(dy) < 0.12 && Math.abs(ds) < 0.0015 &&
          Math.abs(pdx) < 0.08 && Math.abs(pdy) < 0.08
        ) {
          fCurX = fTgtX; fCurY = fTgtY; fCurS = fTgtS;
          pCurX = pTgtX; pCurY = pTgtY;
          const restP = pTgtX === 0 && pTgtY === 0;
          const restF = fTgtX === 0 && fTgtY === 0 && fTgtS === 1;
          const endP = restP ? '' : `translate3d(${pCurX.toFixed(2)}px,${pCurY.toFixed(2)}px,0)`;
          wrap.style.transform = endP;
          if (blurWrap) blurWrap.style.transform = endP;
          if (focusBox) {
            focusBox.style.transform = restF
              ? ''
              : `translate3d(${fCurX.toFixed(2)}px,${fCurY.toFixed(2)}px,0) scale(${fCurS.toFixed(4)})`;
          }
          applyRevealClip(restF);
          fRunning = false;
          return;
        }
        requestAnimationFrame(focusLoop);
      }

      const wakeFocus = () => {
        if (!fRunning) {
          fRunning = true;
          requestAnimationFrame(focusLoop);
        }
      };

      let resetTimer = 0;

      const resetStageToRest = (exitX, exitY, W, H) => {
        if (!inZone && !inHero) return;
        inHero = false;
        inZone = false;
        setCursorVis(1);

        // Selesaikan sentuhan titik '+' di tepi outline keluar, tahan jeda 450ms, lalu meluncur halus kembali ke wajah
        if (focusBox && typeof exitX === 'number') {
          fTgtX = exitX - W * REST_CX;
          fTgtY = exitY - H * REST_CY;
          wakeFocus();
        }

        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          if (inZone || inHero) return;
          pTgtX = 0; pTgtY = 0;
          if (focusBox) {
            focusBox.classList.remove('is-tracking');
            fTgtX = 0; fTgtY = 0; fTgtS = 1;
          }
          wakeFocus();
        }, 450);
      };

      // Continuous magnetic proximity sensor di sekitar card foto (1cm = 38px)
      addEventListener('pointermove', e => {
        if (srDirty || !sr) {
          sr = stage.getBoundingClientRect();
          stageW = sr.width || stageW;
          stageH = sr.height || stageH;
          srDirty = false;
        }
        const W = sr.width, H = sr.height;
        if (W <= 0 || H <= 0) return;

        const mx = e.clientX - sr.left;
        const my = e.clientY - sr.top;
        const ox = mx < 0 ? -mx : mx > W ? mx - W : 0;
        const oy = my < 0 ? -my : my > H ? my - H : 0;
        const dist = (ox === 0 && oy === 0) ? 0 : Math.hypot(ox, oy);

        if (dist <= SENSOR_PX) {
          clearTimeout(resetTimer);
          inZone = true;
          inHero = dist === 0;
          const prox = 1 - dist / SENSOR_PX;
          // Smoothstep C1-continuous agar percepatan & perlambatan di batas sensor 0% patah
          const p = prox * prox * (3 - 2 * prox);

          const clampedX = Math.max(0, Math.min(W, mx));
          const clampedY = Math.max(0, Math.min(H, my));

          pTgtX = (clampedX / W - 0.5) * -10 * p;
          pTgtY = (clampedY / H - 0.5) * -7 * p;

          if (focusBox) {
            const restCx = W * REST_CX;
            const restCy = H * REST_CY;
            // Begitu masuk 1cm di luar card, titik '+' langsung meluncur ke garis tepi outline card sesuai arah kursor
            fTgtX = clampedX - restCx;
            fTgtY = clampedY - restCy;
            fTgtS = 0.92;
            focusBox.classList.add('is-tracking');
          }

          // Cross-fade mulus orb Liquid Glass di 28px terakhir mendekati tepi card
          const onStageControl = inHero && !!e.target.closest('a,button,input,select');
          setCursorVis(onStageControl ? 1 : Math.min(1, dist / 28));
          wakeFocus();
        } else if (inZone) {
          resetStageToRest(Math.max(0, Math.min(W, mx)), Math.max(0, Math.min(H, my)), W, H);
        }
      }, { passive: true });

      document.addEventListener('pointerleave', resetStageToRest, { passive: true });

      // Efek Camera Snapshot saat klik di area foto #hero-stage
      let snapTimer = 0, audioCtx = null;
      const focusLabel = focusBox ? focusBox.querySelector('span:last-child') : null;
      const stageFlash = document.createElement('div');
      stageFlash.className = 'fx-shutter-flash';
      stage.appendChild(stageFlash);

      const boxFlash = document.createElement('div');
      boxFlash.className = 'fx-shutter-flash';
      if (focusBox) focusBox.appendChild(boxFlash);

      function playShutterClick() {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          if (!audioCtx) audioCtx = new AC();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const now = audioCtx.currentTime;
          // Crisp mechanical camera shutter (2-stage click)
          [0, 0.048].forEach((delay, idx) => {
            const len = Math.floor(audioCtx.sampleRate * 0.022);
            const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < len; i++) {
              data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
            }
            const src = audioCtx.createBufferSource();
            src.buffer = buf;
            const filter = audioCtx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.value = idx === 0 ? 2600 : 1850;
            filter.Q.value = 1.4;
            const gain = audioCtx.createGain();
            gain.gain.setValueAtTime(idx === 0 ? 0.09 : 0.06, now + delay);
            gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.022);
            src.connect(filter).connect(gain).connect(audioCtx.destination);
            src.start(now + delay);
          });
        } catch (err) {}
      }

      stage.addEventListener('pointerdown', e => {
        if (!focusBox || e.target.closest('a,button,input,select')) return;
        playShutterClick();

        // 1) Recoil snap pada frame focus (mengunci sebentar lalu memantul halus)
        fCurS = 0.80;
        fTgtS = 0.92;
        wakeFocus();

        // 2) Kilatan flash kamera di dalam frame focus & exposure halus di card
        boxFlash.animate(
          [{ opacity: 0.72 }, { opacity: 0 }],
          { duration: 280, easing: 'cubic-bezier(.16,1,.3,1)' }
        );
        stageFlash.animate(
          [{ opacity: 0.24 }, { opacity: 0 }],
          { duration: 260, easing: 'ease-out' }
        );

        // 3) Indikator autofocus lock hijau + label CAPTURED
        focusBox.classList.add('is-snap');
        if (focusLabel) {
          focusLabel.textContent = 'SNAP • OK';
          focusLabel.style.color = '#34D399';
        }
        clearTimeout(snapTimer);
        snapTimer = setTimeout(() => {
          focusBox.classList.remove('is-snap');
          if (focusLabel) {
            focusLabel.textContent = 'Focus';
            focusLabel.style.color = '';
          }
        }, 620);
      }, { passive: true });
    }
  }

  /* ---------- Menu aktif sesuai posisi ---------- */
  function activeNav() {
    const io = new IntersectionObserver(list => list.forEach(en => {
      if (en.isIntersecting) $$('.nav-link').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(s => io.observe(s));
  }

  /* ---------- Potret versi video ---------- */
  function db(mode, run) {
    return new Promise((ok, no) => {
      const open = indexedDB.open('veno-fx', 1);
      open.onupgradeneeded = () => open.result.createObjectStore('f');
      open.onerror = () => no(open.error);
      open.onsuccess = () => {
        const tx = open.result.transaction('f', mode), req = run(tx.objectStore('f'));
        tx.oncomplete = () => ok(req.result);
        tx.onerror = () => no(tx.error);
      };
    });
  }

  function videoPortrait() {
    const wrap = $('#portrait-parallax-wrap');
    const video = document.createElement('video');
    Object.assign(video, { className: 'fx-video', muted: true, loop: true, playsInline: true });
    wrap.appendChild(video);

    const bar = document.createElement('div');
    bar.className = 'fx-bar';
    bar.innerHTML = '<button type="button" data-a="pick">Pilih video</button><button type="button" data-a="toggle" hidden>Lihat foto</button><button type="button" data-a="sound" hidden>Nyalakan suara</button>';
    $('#hero-stage').after(bar);
    const [pick, toggle, sound] = bar.children;
    const input = Object.assign(document.createElement('input'), { type: 'file', accept: 'video/mp4,video/webm', hidden: true });
    bar.after(input);

    const show = on => {
      wrap.classList.toggle('is-video', on);
      toggle.textContent = on ? 'Lihat foto' : 'Lihat video';
      sound.hidden = !on;
      if (on) video.play().catch(() => {});
      else video.pause();
    };
    const load = src => {
      video.src = src;
      video.onloadeddata = () => { toggle.hidden = false; show(true); };
    };

    pick.onclick = () => input.click();
    toggle.onclick = () => show(!wrap.classList.contains('is-video'));
    sound.onclick = () => {
      video.muted = !video.muted;
      sound.textContent = video.muted ? 'Nyalakan suara' : 'Matikan suara';
    };
    input.onchange = () => {
      const f = input.files[0];
      if (!f) return;
      load(URL.createObjectURL(f));
      db('readwrite', s => s.put(f, 'video')).catch(() => {});
    };
    $('#portrait-reset-btn').addEventListener('click', () => {
      show(false); video.removeAttribute('src'); toggle.hidden = true;
      db('readwrite', s => s.delete('video')).catch(() => {});
    });

    if (VIDEO_URL) load(VIDEO_URL);
    else db('readonly', s => s.get('video')).then(f => f && load(URL.createObjectURL(f))).catch(() => {});

    if (SEMBUNYIKAN_UPLOAD) {
      pick.hidden = true;
      $$('#hero-upload-cta,#stage-quick-upload,#toggle-auto-bg,#toggle-auto-hd,#portrait-reset-btn,.lookbook-upload-trigger,#lookbook-modal-upload,#lookbook-sync-hero-btn')
        .forEach(e => e.style.display = 'none');
    }
  }

  const start = () => { videoPortrait(); activeNav(); cursor(); smoothScroll(); };
  if (document.readyState === 'complete') setTimeout(start);
  else addEventListener('load', start);
})();
