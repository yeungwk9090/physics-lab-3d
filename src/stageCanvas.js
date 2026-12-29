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

  const gasParticles = Array.from({ length: 28 }, (_, i) => {
    const angle = (i * 2.39996) + 0.4;
    const speed = 42 + (i % 5) * 14;
    return {
      x: 56 + ((i * 37) % 180),
      y: 36 + ((i * 29) % 110),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      hot: speed > 66,
    };
  });
  let lastTs = 0;

  // Exact 2D vector Snell's Law refraction.
  // d: unit incoming direction, nOut: unit outward normal (pointing against incoming ray),
  // n1: incident medium index, n2: transmitted medium index.
  function refract2D(dx, dy, nx, ny, n1, n2) {
    let cosI = -(dx * nx + dy * ny);
    let nux = nx;
    let nuy = ny;
    if (cosI < 0) {
      cosI = -cosI;
      nux = -nx;
      nuy = -ny;
    }
    const eta = n1 / n2;
    const k = 1 - eta * eta * (1 - cosI * cosI);
    if (k < 0) return null; // Total internal reflection
    const factor = eta * cosI - Math.sqrt(k);
    const rx = eta * dx + factor * nux;
    const ry = eta * dy + factor * nuy;
    const len = Math.hypot(rx, ry) || 1;
    return { x: rx / len, y: ry / len };
  }

  // Ray-segment intersection: ray P + t*D (t > 0) with segment A -> B (u in [0, 1])
  function intersectRaySegment(px, py, dx, dy, ax, ay, bx, by) {
    const sx = bx - ax;
    const sy = by - ay;
    const denom = dx * sy - dy * sx;
    if (Math.abs(denom) < 1e-8) return null;
    const qpx = ax - px;
    const qpy = ay - py;
    const t = (qpx * sy - qpy * sx) / denom;
    const u = (qpx * dy - qpy * dx) / denom;
    if (t > 1e-4 && u >= 0 && u <= 1) {
      return { x: px + t * dx, y: py + t * dy, t, u };
    }
    return null;
  }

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

  function drawArrowHead(x, y, angle, color, size = 6) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + size * Math.cos(angle), y + size * Math.sin(angle));
    ctx.lineTo(x - size * 0.7 * Math.cos(angle - 0.55), y - size * 0.7 * Math.sin(angle - 0.55));
    ctx.lineTo(x - size * 0.7 * Math.cos(angle + 0.55), y - size * 0.7 * Math.sin(angle + 0.55));
    ctx.closePath();
    ctx.fill();
  }

  function renderFrame(ts) {
    const dt = lastTs ? Math.min(0.04, (ts - lastTs) * 0.001) : 0.016;
    lastTs = ts;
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
      // Exact equilateral 60° glass prism with true Snell's Law refraction at both faces
      const cx = cw * 0.45;
      const H = Math.min(cw * 0.42, ch * 0.62);
      const halfBase = H / Math.sqrt(3);
      const topY = ch * 0.46 - H * 0.54;
      const A = { x: cx, y: topY };
      const B = { x: cx - halfBase, y: topY + H };
      const C = { x: cx + halfBase, y: topY + H };

      // Outward unit normals of left face AB and right face AC (canvas +y is down)
      const nLeft = { x: -Math.sqrt(3) / 2, y: -0.5 };
      const nRight = { x: Math.sqrt(3) / 2, y: -0.5 };

      // Entry point on left face AB (fraction u from A to B)
      const entryU = 0.46;
      const hit1 = {
        x: A.x + (B.x - A.x) * entryU,
        y: A.y + (B.y - A.y) * entryU,
      };

      // Incident white ray travels upward-right (gently sweeping angle near minimum deviation)
      // Angle in canvas coords (negative = upward): -24° ± 4° => incidence i1 ≈ 50°..58° (no TIR)
      const alphaIn = (-24 + Math.sin(t * 0.9) * 4) * (Math.PI / 180);
      const d0 = { x: Math.cos(alphaIn), y: Math.sin(alphaIn) };

      // Compute ray origin at left edge of canvas
      const backDist = (hit1.x - 10) / d0.x;
      const srcX = hit1.x - d0.x * backDist;
      const srcY = hit1.y - d0.y * backDist;

      // Prism glass fill & outline
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(2, 132, 199, 0.11)';
      ctx.strokeStyle = isDark ? 'rgba(167, 139, 250, 0.88)' : '#6366f1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(C.x, C.y);
      ctx.lineTo(B.x, B.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle dashed normal at entry point
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.34)' : 'rgba(15,23,42,0.25)';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hit1.x + nLeft.x * 26, hit1.y + nLeft.y * 26);
      ctx.lineTo(hit1.x - nLeft.x * 26, hit1.y - nLeft.y * 26);
      ctx.stroke();
      ctx.restore();

      // Incident white beam
      ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(srcX, srcY);
      ctx.lineTo(hit1.x, hit1.y);
      ctx.stroke();

      // True dispersion: Red has lower n (bends least), Violet has higher n (bends most)
      // At both faces, every ray bends TOWARD the base (downward)!
      const spectrum = [
        { color: '#ef4444', n: 1.46 },
        { color: '#f97316', n: 1.49 },
        { color: '#facc15', n: 1.52 },
        { color: '#34d399', n: 1.56 },
        { color: '#38bdf8', n: 1.59 },
        { color: '#818cf8', n: 1.62 },
        { color: '#c084fc', n: 1.66 },
      ];

      spectrum.forEach(({ color, n }) => {
        const d1 = refract2D(d0.x, d0.y, nLeft.x, nLeft.y, 1.0, n);
        if (!d1) return;
        const hit2 = intersectRaySegment(hit1.x, hit1.y, d1.x, d1.y, A.x, A.y, C.x, C.y);
        if (!hit2) return;
        const d2 = refract2D(d1.x, d1.y, nRight.x, nRight.y, n, 1.0);
        if (!d2) return;

        const outLen = Math.max(cw, ch);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(hit1.x, hit1.y);
        ctx.lineTo(hit2.x, hit2.y);
        ctx.lineTo(hit2.x + d2.x * outLen, hit2.y + d2.y * outLen);
        ctx.stroke();
      });
    } else if (activeLab === 'waves') {
      const midY = ch * 0.45;
      const x0 = 26;
      const x1 = cw - 26;
      const span = x1 - x0;
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.3)' : 'rgba(15,23,42,0.22)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x0, midY);
      ctx.lineTo(x1, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      const amp = Math.cos(t * 2.6) * 42;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.lineWidth = 1.4;
      [1, -1].forEach((sign) => {
        ctx.beginPath();
        for (let x = x0; x <= x1; x += 2) {
          const u = (x - x0) / span;
          const y = midY - sign * Math.sin(u * Math.PI * 3) * 42;
          if (x === x0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.7;
      ctx.beginPath();
      for (let x = x0; x <= x1; x += 2) {
        const u = (x - x0) / span;
        const y = midY - Math.sin(u * Math.PI * 3) * amp;
        if (x === x0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      for (let k = 0; k <= 3; k++) {
        const nx = x0 + (k / 3) * span;
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(nx, midY, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let k = 0; k < 3; k++) {
        const ax = x0 + ((k + 0.5) / 3) * span;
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
      const peakH = 100;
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
      for (let i = 0; i <= 48; i++) {
        const u = i / 48;
        const x = startX + u * span;
        const y = groundY - 4 * u * (1 - u) * peakH;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      const u = (t * 0.4) % 1;
      const bx = startX + u * span;
      const by = groundY - 4 * u * (1 - u) * peakH;

      // Exact tangent velocity vector: dx/du = span, dy/du = -4 * peakH * (1 - 2u)
      const vScale = 0.12;
      const vx = span * vScale;
      const vy = -4 * peakH * (1 - 2 * u) * vScale;

      drawArrow(bx, by, bx + vx, by + vy, '#fbbf24', 2.2);
      drawArrow(bx, by, bx + vx, by, 'rgba(56,189,248,0.78)', 1.5);
      drawArrow(bx, by, bx, by + 30, '#fb7185', 2);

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

      const pistonX = bx + bw * (0.76 + Math.sin(t * 1.3) * 0.13);
      ctx.fillStyle = 'rgba(249, 115, 22, 0.16)';
      ctx.fillRect(pistonX, by, bx + bw - pistonX, bh);
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(pistonX, by);
      ctx.lineTo(pistonX, by + bh);
      ctx.stroke();

      const minX = bx + 6;
      const maxX = Math.max(minX + 14, pistonX - 6);
      const minY = by + 6;
      const maxY = by + bh - 6;

      gasParticles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }
        if (p.x < minX) {
          p.x = minX;
          p.vx = Math.abs(p.vx);
        } else if (p.x > maxX) {
          p.x = maxX;
          p.vx = -Math.abs(p.vx);
        }
        if (p.y < minY) {
          p.y = minY;
          p.vy = Math.abs(p.vy);
        } else if (p.y > maxY) {
          p.y = maxY;
          p.vy = -Math.abs(p.vy);
        }
        ctx.fillStyle = p.hot ? '#f97316' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (activeLab === 'em') {
      // Bar magnet with proper dipole field loops emerging from N (left) and entering S (right)
      const cx = cw * 0.5;
      const cy = ch * 0.44;
      const magHalfW = 46;
      const magHalfH = 11;
      const nPoleX = cx - magHalfW;
      const sPoleX = cx + magHalfW;

      // Upper and lower closed dipole arcs from N -> S with directional arrows
      const arcs = [
        { spreadX: 28, peakY: 34, color: 'rgba(56, 189, 248, 0.72)' },
        { spreadX: 54, peakY: 60, color: 'rgba(167, 139, 250, 0.58)' },
        { spreadX: 82, peakY: 84, color: 'rgba(56, 189, 248, 0.36)' },
      ];

      [-1, 1].forEach((dir) => {
        arcs.forEach((arc, idx) => {
          const p0x = nPoleX + 4;
          const p0y = cy + dir * (3 + idx * 2.5);
          const c1x = nPoleX - arc.spreadX;
          const c1y = cy + dir * arc.peakY;
          const c2x = sPoleX + arc.spreadX;
          const c2y = cy + dir * arc.peakY;
          const p3x = sPoleX - 4;
          const p3y = cy + dir * (3 + idx * 2.5);

          ctx.strokeStyle = arc.color;
          ctx.lineWidth = idx === 0 ? 1.8 : 1.45;
          ctx.beginPath();
          ctx.moveTo(p0x, p0y);
          ctx.bezierCurveTo(c1x, c1y, c2x, c2y, p3x, p3y);
          ctx.stroke();

          // Midpoint arrow pointing strictly from N -> S (left to right)
          const midY = 0.125 * p0y + 0.375 * c1y + 0.375 * c2y + 0.125 * p3y;
          drawArrowHead(cx, midY, 0, arc.color, 5.2);

          // Animated flux pulse flowing from N -> S along the middle loop
          if (idx === 1) {
            const u = (t * 0.42 + (dir > 0 ? 0.5 : 0)) % 1;
            const m = 1 - u;
            const fx = m * m * m * p0x + 3 * m * m * u * c1x + 3 * m * u * u * c2x + u * u * u * p3x;
            const fy = m * m * m * p0y + 3 * m * m * u * c1y + 3 * m * u * u * c2y + u * u * u * p3y;
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(fx, fy, 3.6, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      });

      // Axial field lines leaving N (left) and entering S (right)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(nPoleX, cy);
      ctx.lineTo(nPoleX - 58, cy);
      ctx.moveTo(sPoleX + 58, cy);
      ctx.lineTo(sPoleX, cy);
      ctx.stroke();
      drawArrowHead(nPoleX - 30, cy, Math.PI, '#38bdf8', 5);
      drawArrowHead(sPoleX + 28, cy, Math.PI, '#38bdf8', 5);

      // Bar magnet body (N = red, S = blue)
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(nPoleX, cy - magHalfH, magHalfW, magHalfH * 2);
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(cx, cy - magHalfH, magHalfW, magHalfH * 2);
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.28)';
      ctx.lineWidth = 1;
      ctx.strokeRect(nPoleX, cy - magHalfH, magHalfW * 2, magHalfH * 2);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 12px monospace';
      ctx.fillText('N', cx - 28, cy + 4);
      ctx.fillText('S', cx + 19, cy + 4);
    } else if (activeLab === 'nuclear') {
      // Deflection of α (+), γ (0), β⁻ (−) in uniform B-field into page (⊗)
      // By Fleming's Left-Hand Rule (v right, B into page):
      // α (+) deflects gently UP, γ (0) goes STRAIGHT, β⁻ (−) deflects sharply DOWN.
      const srcX = 58;
      const midY = ch * 0.45;
      const fieldX0 = srcX + 28;
      const fieldX1 = cw - 34;

      // Uniform B-field into page (⊗ markers)
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(15,23,42,0.16)';
      ctx.lineWidth = 1;
      for (let gx = fieldX0 + 18; gx < fieldX1; gx += 46) {
        for (let gy = 26; gy < ch - 46; gy += 36) {
          ctx.beginPath();
          ctx.arc(gx, gy, 5.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(gx - 3, gy - 3);
          ctx.lineTo(gx + 3, gy + 3);
          ctx.moveTo(gx + 3, gy - 3);
          ctx.lineTo(gx - 3, gy + 3);
          ctx.stroke();
        }
      }

      // Collimated lead source block
      ctx.fillStyle = isDark ? '#334155' : '#64748b';
      ctx.fillRect(srcX - 24, midY - 14, 24, 28);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(srcX - 8, midY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      const prog = (t * 0.52) % 1;
      const maxDx = fieldX1 - srcX;

      // Alpha track (gentle UPWARD circular-like deflection, heavy +2e)
      const aSpan = Math.min(maxDx * 0.85, prog * maxDx * 1.15);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let dx = 0; dx <= aSpan; dx += 3) {
        const x = srcX + dx;
        const fdx = Math.max(0, x - fieldX0);
        const y = midY - 0.00065 * fdx * fdx;
        if (dx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Gamma ray (straight undeflected high-frequency wave)
      const gSpan = prog * maxDx;
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      for (let dx = 0; dx <= gSpan; dx += 3) {
        const x = srcX + dx;
        const y = midY + Math.sin(dx * 0.36 - t * 11) * 3.8;
        if (dx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Beta- track (strong DOWNWARD deflection, light −e)
      const bSpan = Math.min(maxDx * 0.62, prog * maxDx * 1.1);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let dx = 0; dx <= bSpan; dx += 3) {
        const x = srcX + dx;
        const fdx = Math.max(0, x - fieldX0);
        const y = midY + 0.0042 * fdx * fdx;
        if (y > ch - 34) break;
        if (dx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Crisp particle labels
      ctx.font = '700 12px monospace';
      ctx.fillStyle = '#facc15';
      ctx.fillText('α (+)', fieldX1 - 38, Math.max(20, midY - 30));
      ctx.fillStyle = '#34d399';
      ctx.fillText('γ (0)', fieldX1 - 38, midY - 8);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('β⁻ (−)', fieldX0 + 82, ch - 44);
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
