import React, { useEffect, useRef, useState } from 'react';
import { Activity, Zap } from 'lucide-react';

export default function KiwiAnimation() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const [pulseCount, setPulseCount] = useState(18450);

  // Subtle live counter tick
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseCount((prev) => 18400 + Math.floor(Math.random() * 180));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = 340 * dpr;
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `340px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Particles traveling along bezier streams
    const particles = Array.from({ length: 48 }, (_, i) => ({
      progress: Math.random(),
      speed: 0.0035 + Math.random() * 0.004,
      lane: i % 5, // 5 stream lanes
      size: 2 + Math.random() * 2.5,
      color: i % 3 === 0 ? '#FF9F43' : '#FF7900',
    }));

    // Expanding shockwave rings from center
    const rings = [
      { radius: 20, alpha: 0.8 },
      { radius: 55, alpha: 0.45 },
      { radius: 90, alpha: 0.2 },
    ];

    // Ambient floating background dots
    const stars = Array.from({ length: 35 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 0.0004,
      vy: (Math.random() - 0.5) * 0.0004,
      alpha: 0.15 + Math.random() * 0.35,
    }));

    const drawBezierPoint = (t, p0, p1, p2, p3) => {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      const uuu = uu * u;
      const ttt = tt * t;
      return {
        x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
        y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
      };
    };

    const render = () => {
      time += 0.016;
      const w = canvas.clientWidth;
      const h = 340;
      const cx = w / 2;
      const cy = h / 2;

      // Clear background
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, w, h);

      // Subtle background grid
      ctx.strokeStyle = 'rgba(41, 41, 41, 0.35)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let gx = (time * 12) % gridSize; gx < w; gx += gridSize) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Ambient floating particles
      stars.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = 1;
        if (s.x > 1) s.x = 0;
        if (s.y < 0) s.y = 1;
        if (s.y > 1) s.y = 0;
        ctx.fillStyle = `rgba(255, 121, 0, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Stream lanes (Left -> Center -> Right)
      const laneOffsets = [-90, -45, 0, 45, 90];
      const leftX = Math.max(40, w * 0.08);
      const rightX = Math.min(w - 40, w * 0.92);

      laneOffsets.forEach((offset, idx) => {
        const startY = cy + offset;
        const endY = cy + offset * 0.85;

        // Left to Center curve
        ctx.strokeStyle = 'rgba(255, 121, 0, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(leftX, startY);
        ctx.bezierCurveTo(
          leftX + (cx - leftX) * 0.45,
          startY + Math.sin(time * 2 + idx) * 12,
          cx - (cx - leftX) * 0.35,
          cy + Math.cos(time * 2 + idx) * 8,
          cx,
          cy
        );
        ctx.stroke();

        // Center to Right curve
        ctx.strokeStyle = 'rgba(255, 159, 67, 0.2)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.bezierCurveTo(
          cx + (rightX - cx) * 0.35,
          cy - Math.cos(time * 2 + idx) * 8,
          rightX - (rightX - cx) * 0.45,
          endY - Math.sin(time * 2 + idx) * 12,
          rightX,
          endY
        );
        ctx.stroke();
      });

      // Animate flowing data packets
      particles.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) p.progress = 0;

        const offset = laneOffsets[p.lane];
        const startY = cy + offset;
        const endY = cy + offset * 0.85;

        let pt;
        if (p.progress < 0.5) {
          const t = p.progress * 2;
          pt = drawBezierPoint(
            t,
            { x: leftX, y: startY },
            { x: leftX + (cx - leftX) * 0.45, y: startY + Math.sin(time * 2 + p.lane) * 12 },
            { x: cx - (cx - leftX) * 0.35, y: cy + Math.cos(time * 2 + p.lane) * 8 },
            { x: cx, y: cy }
          );
        } else {
          const t = (p.progress - 0.5) * 2;
          pt = drawBezierPoint(
            t,
            { x: cx, y: cy },
            { x: cx + (rightX - cx) * 0.35, y: cy - Math.cos(time * 2 + p.lane) * 8 },
            { x: rightX - (rightX - cx) * 0.45, y: endY - Math.sin(time * 2 + p.lane) * 12 },
            { x: rightX, y: endY }
          );
        }

        // Glow + Core
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Center radial ambient glow
      const radial = ctx.createRadialGradient(cx, cy, 10, cx, cy, 130);
      radial.addColorStop(0, 'rgba(255, 121, 0, 0.25)');
      radial.addColorStop(0.6, 'rgba(255, 121, 0, 0.05)');
      radial.addColorStop(1, 'rgba(8, 8, 8, 0)');
      ctx.fillStyle = radial;
      ctx.beginPath();
      ctx.arc(cx, cy, 130, 0, Math.PI * 2);
      ctx.fill();

      // Expanding pulse rings
      rings.forEach((ring) => {
        ring.radius += 0.6;
        ring.alpha = Math.max(0, 1 - ring.radius / 120);
        if (ring.radius >= 120) {
          ring.radius = 22;
          ring.alpha = 0.85;
        }
        ctx.strokeStyle = `rgba(255, 121, 0, ${ring.alpha * 0.65})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, ring.radius, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Rotating dashed orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.8);
      ctx.strokeStyle = '#FF7900';
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, 48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Counter-rotating inner orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-time * 1.2);
      ctx.strokeStyle = '#FF9F43';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, 36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Center Core Emblem Box
      ctx.fillStyle = '#FF7900';
      ctx.shadowColor = 'rgba(255, 121, 0, 0.6)';
      ctx.shadowBlur = 18;
      ctx.fillRect(cx - 20, cy - 20, 40, 40);
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#080808';
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('KE', cx, cy + 1);

      // Left / Right Endpoint Labels
      const drawNodeBadge = (x, y, text, accent) => {
        ctx.fillStyle = '#171717';
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1;
        ctx.fillRect(x - 32, y - 13, 64, 26);
        ctx.strokeRect(x - 32, y - 13, 64, 26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, x, y);
      };

      const leftLabels = ['REST', 'JSON', 'HTTP/2'];
      const rightLabels = ['GQL', 'SDL', 'TYPES'];

      [-80, 0, 80].forEach((offset, i) => {
        drawNodeBadge(leftX, cy + offset, leftLabels[i], 'rgba(255, 121, 0, 0.5)');
        drawNodeBadge(rightX, cy + offset, rightLabels[i], 'rgba(34, 197, 94, 0.5)');
      });

      // Mouse interactive glow
      if (mouseRef.current.active) {
        const mGrad = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          2,
          mouseRef.current.x,
          mouseRef.current.y,
          70
        );
        mGrad.addColorStop(0, 'rgba(255, 121, 0, 0.25)');
        mGrad.addColorStop(1, 'rgba(255, 121, 0, 0)');
        ctx.fillStyle = mGrad;
        ctx.beginPath();
        ctx.arc(mouseRef.current.x, mouseRef.current.y, 70, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleMouseMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
  };

  return (
    <div className="relative rounded-[4px] border border-[#292929] bg-[#171717] overflow-hidden shadow-2xl font-sans">
      {/* Top Animated Status Header */}
      <div className="bg-[#101010] border-b border-[#292929] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7900] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF7900]" />
          </span>
          <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
            Live Neural Data Stream // REST ➔ GraphQL
          </span>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs">
          <span className="flex items-center gap-1.5 text-[#B0B0B0]">
            <Activity className="w-3.5 h-3.5 text-[#FF7900]" />
            <span>Throughput: <strong className="text-white">{pulseCount.toLocaleString()} req/s</strong></span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#171717] border border-[#292929] text-[#22C55E]">
            <Zap className="w-3 h-3" />
            <span>60 FPS Engine Pulse</span>
          </span>
        </div>
      </div>

      {/* Interactive 60FPS Animation Canvas */}
      <div className="relative w-full bg-[#080808] cursor-crosshair">
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="block w-full"
        />
      </div>
    </div>
  );
}
