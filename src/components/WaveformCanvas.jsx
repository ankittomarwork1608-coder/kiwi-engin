import React, { useEffect, useRef } from 'react';

export default function WaveformCanvas({ mode = 'wasm', isOverclocked = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let offset = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      const width = canvas.getBoundingClientRect().width;
      const height = canvas.getBoundingClientRect().height;
      if (width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      // Background grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridStep = 24;
      for (let x = 0; x < width; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Parameters based on mode
      const isWasm = mode === 'wasm';
      const speed = isOverclocked ? 0.09 : isWasm ? 0.045 : 0.02;
      const baseHeight = isWasm ? height * 0.75 : height * 0.45;
      const amplitude = isWasm ? (isOverclocked ? 14 : 9) : 28;
      const strokeColor = isWasm ? (isOverclocked ? '#CDFF6A' : '#B8FF2C') : '#f87171';
      const glowColor = isWasm ? 'rgba(184, 255, 44, 0.3)' : 'rgba(239, 68, 68, 0.25)';

      offset += speed;

      // Draw Gradient fill under waveform
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, glowColor);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.beginPath();
      ctx.moveTo(0, height);

      for (let x = 0; x <= width; x += 4) {
        const freq1 = isWasm ? 0.015 : 0.028;
        const freq2 = isWasm ? 0.035 : 0.06;
        const y = baseHeight 
          + Math.sin(x * freq1 + offset) * amplitude
          + Math.cos(x * freq2 - offset * 0.7) * (amplitude * 0.45);
        ctx.lineTo(x, y);
      }

      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      // Draw Main Wave Line
      ctx.beginPath();
      for (let x = 0; x <= width; x += 4) {
        const freq1 = isWasm ? 0.015 : 0.028;
        const freq2 = isWasm ? 0.035 : 0.06;
        const y = baseHeight 
          + Math.sin(x * freq1 + offset) * amplitude
          + Math.cos(x * freq2 - offset * 0.7) * (amplitude * 0.45);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2.5;
      ctx.shadowColor = strokeColor;
      ctx.shadowBlur = isOverclocked ? 20 : 10;
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // Live Scanning Indicator Dot
      const scanX = ((offset * 40) % width);
      const scanY = baseHeight 
        + Math.sin(scanX * (isWasm ? 0.015 : 0.028) + offset) * amplitude
        + Math.cos(scanX * (isWasm ? 0.035 : 0.06) - offset * 0.7) * (amplitude * 0.45);

      ctx.beginPath();
      ctx.arc(scanX, scanY, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = strokeColor;
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mode, isOverclocked]);

  return (
    <div className="w-full h-full relative">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
