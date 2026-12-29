// Lightweight 60fps HTML5 Canvas physics vignette switcher for the Hero Stage

export function createStageCanvas(canvas, getState) {
  const ctx = canvas.getContext('2d');
  let cw = 440;
  let ch = 218;
  let rafId = null;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const gasParticles = Array.from({ length: 30 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.48,
    vy: (Math.random() - 0.5) * 0.48,
    hot: Math.random() > 0.44,
  }));

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = Math.max(240, rect.width || 440);
    ch = Math.max(160, rect.height || 218);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawArrow(x1, y1, x2, y2, color, width = 2) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const head = 7;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(angle - 0.45), y2 - head * Math.sin(angle - 0.45));
    ctx.lineTo(x2 - head * Math.cos(angle + 0.45), y2 - head * Math.sin(angle + 0.45));
    ctx.closePath();
    ctx.fill();
  }

  function renderFrame(ts) {
    const t = prefersReducedMotion ? 1.2 : ts * 0.001;
    const { activeLab, theme } = getState();
    const isDark = theme !== 'projector';

    ctx.clearRect(0, 0, cw, ch);

    const bgGrad = ctx.createRadialGradient(cw * 0.5, ch * 0.44, 12, cw * 0.5, ch * 0.5, cw * 0.72);
    if (isDark) {
      bgGrad.addColorStop(0, '#0f1c34');
      bgGrad.addColorStop(1, '#070b14');
    } else {
      bgGrad.addColorStop(0, '#ffffff');
      bgGrad.addColorStop(1, '#e2e8f0');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, cw, ch);

    // Subtle bench grid
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.06)';
    ctx.lineWidth = 1;
    for (let x = 24; x < cw; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, ch);
      ctx.stroke();
    }
    for (let y = 24; y < ch; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(cw, y);
      ctx.stroke();
    }

    if (activeLab === 'optics') {
      const cx = cw * 0.47;
      const cy = ch * 0.49;
      const r = Math.min(cw, ch) * 0.34;
      const pTop = { x: cx, y: cy - r };
      const pLeft = { x: cx - r * 0.92, y: cy + r * 0.78 };
      const pRight = { x: cx + r * 0.92, y: cy + r * 0.78 };

      const hitL = { x: cx - r * 0.45, y: cy - r * 0.04 + Math.sin(t * 1.1) * 4 };
      ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(16, hitL.y + 19);
      ctx.lineTo(hitL.x, hitL.y);
      ctx.stroke();

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(2, 132, 199, 0.11)';
      ctx.strokeStyle = isDark ? 'rgba(167, 139, 250, 0.88)' : '#6366f1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pTop.x, pTop.y);
      ctx.lineTo(pRight.x, pRight.y);
      ctx.lineTo(pLeft.x, pLeft.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const spectrum = ['#ef4444', '#f97316', '#facc15', '#34d399', '#38bdf8', '#818cf8', '#c084fc'];
      spectrum.forEach((col, i) => {
        const frac = i / (spectrum.length - 1);
        const exitX = cx + r * (0.34 + frac * 0.16);
        const exitY = hitL.y + 4 + frac * 14;
        ctx.strokeStyle = col;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(hitL.x, hitL.y);
        ctx.lineTo(exitX, exitY);
        ctx.lineTo(cw - 14, exitY + (frac - 0.18) * 64);
        ctx.stroke();
      });
    } else if (activeLab === 'waves') {
      const midY = ch * 0.45;
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.3)' : 'rgba(15,23,42,0.22)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(22, midY);
      ctx.lineTo(cw - 22, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      const amp = Math.cos(t * 2.6) * 44;
      // Upper/lower harmonic envelope
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.lineWidth = 1.4;
      [1, -1].forEach((sign) => {
        ctx.beginPath();
        for (let x = 24; x <= cw - 24; x += 2) {
          const u = (x - 24) / (cw - 48);
          const y = midY - sign * Math.sin(u * Math.PI * 3) * 44;
          if (x === 24) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      // Live standing wave
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.7;
      ctx.beginPath();
      for (let x = 24; x <= cw - 24; x += 2) {
        const u = (x - 24) / (cw - 48);
        const y = midY - Math.sin(u * Math.PI * 3) * amp;
        if (x === 24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      for (let k = 0; k <= 3; k++) {
        const nx = 24 + (k / 3) * (cw - 48);
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(nx, midY, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let k = 0; k < 3; k++) {
        const ax = 24 + ((k + 0.5) / 3) * (cw - 48);
        const ay = midY - Math.sin((k + 0.5) * Math.PI) * amp;
        ctx.fillStyle = '#34d399';
        ctx.beginPath();
        ctx.arc(ax, ay, 4.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (activeLab === 'mechanics') {
      const startX = 44;
      const groundY = ch - 52;
      const span = cw - 92;
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.42)' : 'rgba(15,23,42,0.34)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(22, groundY);
      ctx.lineTo(cw - 22, groundY);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 42; i++) {
        const u = i / 42;
        const x = startX + u * span;
        const y = groundY - 4 * u * (1 - u) * 104;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      const u = (t * 0.4) % 1;
      const bx = startX + u * span;
      const by = groundY - 4 * u * (1 - u) * 104;
      const vx = 34;
      const vy = -(1 - 2 * u) * 44;

      drawArrow(bx, by, bx + vx, by + vy, '#fbbf24', 2.2);
      drawArrow(bx, by, bx + vx, by, 'rgba(56,189,248,0.75)', 1.5);
      drawArrow(bx, by, bx, by + 32, '#fb7185', 2);

      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.arc(bx, by, 7.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (activeLab === 'heat') {
      const bx = 38;
      const by = 22;
      const bw = cw - 76;
      const bh = ch - 72;
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);

      const pistonX = bx + bw * (0.76 + Math.sin(t * 1.4) * 0.14);
      ctx.fillStyle = 'rgba(249, 115, 22, 0.16)';
      ctx.fillRect(pistonX, by, bx + bw - pistonX, bh);
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(pistonX, by);
      ctx.lineTo(pistonX, by + bh);
      ctx.stroke();

      const innerW = pistonX - bx - 12;
      gasParticles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.x += p.vx * 0.016;
          p.y += p.vy * 0.016;
          if (p.x < 0 || p.x > 1) {
            p.vx *= -1;
            p.x = Math.max(0, Math.min(1, p.x));
          }
          if (p.y < 0 || p.y > 1) {
            p.vy *= -1;
            p.y = Math.max(0, Math.min(1, p.y));
          }
        }
        const px = bx + 6 + p.x * innerW;
        const py = by + 6 + p.y * (bh - 12);
        ctx.fillStyle = p.hot ? '#f97316' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(px, py, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (activeLab === 'em') {
      const cx = cw * 0.5;
      const cy = ch * 0.44;
      [1, -1].forEach((dir) => {
        [26, 48, 70].forEach((ry, idx) => {
          ctx.strokeStyle = idx === 1 ? 'rgba(56,189,248,0.68)' : 'rgba(167,139,250,0.4)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(cx, cy + dir * (ry * 0.44), 64 + idx * 20, ry * 0.56, 0, 0, Math.PI * 2);
          ctx.stroke();
        });
      });

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(cx - 48, cy - 11, 48, 22);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(cx, cy - 11, 48, 22);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 12px monospace';
      ctx.fillText('N', cx - 28, cy + 4);
      ctx.fillText('S', cx + 20, cy + 4);

      const ang = t * 2.2;
      const ex = cx + Math.cos(ang) * 86;
      const ey = cy - 20 + Math.sin(ang) * 28;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(ex, ey, 4.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (activeLab === 'nuclear') {
      const cx = cw * 0.38;
      const cy = ch * 0.45;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + t * 0.6;
        const dist = i % 2 === 0 ? 7 : 14;
        ctx.fillStyle = i % 2 === 0 ? '#facc15' : '#34d399';
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      const prog = (t * 0.55) % 1;
      // Alpha track (short, heavy)
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cx + 18, cy - 12);
      ctx.lineTo(cx + 18 + prog * 74, cy - 12 - prog * 28);
      ctx.stroke();

      // Beta track (curved deflection)
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(cx + 18, cy + 5);
      ctx.quadraticCurveTo(cx + 88, cy + 10, cx + 18 + prog * 138, cy + 5 + prog * prog * 48);
      ctx.stroke();

      // Gamma track (straight high-frequency wave)
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      for (let dx = 0; dx <= prog * 155; dx += 3) {
        const gx = cx + 20 + dx;
        const gy = cy - 2 + Math.sin(dx * 0.35 - t * 10) * 4.2;
        if (dx === 0) ctx.moveTo(gx, gy);
        else ctx.lineTo(gx, gy);
      }
      ctx.stroke();
    }

    rafId = window.requestAnimationFrame(renderFrame);
  }

  resize();
  window.addEventListener('resize', resize);
  rafId = window.requestAnimationFrame(renderFrame);

  return {
    resize,
    destroy() {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    },
  };
}
