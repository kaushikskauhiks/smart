import { useEffect, useRef } from 'react';

/**
 * Full-viewport animated AI Aurora & Neural Data-Stream Background.
 * Renders glowing neural nodes, pulsing connections, traveling data packets,
 * and a soft interactive pointer spotlight while respecting prefers-reduced-motion.
 */
export default function NeuralBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationId = 0;
    let width = 0;
    let height = 0;
    let nodes = [];
    let pulses = [];
    let frameCount = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const palette = [
      '56, 189, 248',  // Cyan
      '99, 102, 241',  // Indigo
      '168, 85, 247',  // Violet
    ];

    const initNodes = () => {
      const targetCount = Math.min(72, Math.max(28, Math.floor((width * height) / 21000)));
      nodes = Array.from({ length: targetCount }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        radius: Math.random() * 1.9 + 1.2,
        phase: Math.random() * Math.PI * 2,
        hue: palette[index % palette.length],
      }));
      pulses = [];
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);
      frameCount += 1;
      const maxLinkDistance = 158;

      // Soft interactive cursor spotlight glow on the dark canvas
      if (pointer.active) {
        const spot = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        spot.addColorStop(0, 'rgba(99, 102, 241, 0.14)');
        spot.addColorStop(0.45, 'rgba(56, 189, 248, 0.06)');
        spot.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = spot;
        ctx.fillRect(
          Math.max(0, pointer.x - 260),
          Math.max(0, pointer.y - 260),
          520,
          520,
        );
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];

        if (animate) {
          node.x += node.vx;
          node.y += node.vy - scrollVelocity * (0.18 + node.radius * 0.12);
          node.phase += 0.025;

          if (node.x <= 0 || node.x >= width) node.vx *= -1;
          if (node.y < 0) node.y += height;
          if (node.y > height) node.y -= height;
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLinkDistance) {
            const alpha = (1 - dist / maxLinkDistance) * 0.24;
            const gradient = ctx.createLinearGradient(node.x, node.y, other.x, other.y);
            gradient.addColorStop(0, `rgba(${node.hue}, ${alpha})`);
            gradient.addColorStop(1, `rgba(${other.hue}, ${alpha})`);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();

            // Occasionally spawn an energy packet traveling along a connection
            if (animate && pulses.length < 18 && frameCount % 22 === 0 && Math.random() < 0.08) {
              pulses.push({
                from: node,
                to: other,
                t: 0,
                speed: 0.018 + Math.random() * 0.016,
              });
            }
          }
        }

        if (pointer.active) {
          const pdx = node.x - pointer.x;
          const pdy = node.y - pointer.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < 190) {
            const pAlpha = (1 - pDist / 190) * 0.4;
            ctx.strokeStyle = `rgba(56, 189, 248, ${pAlpha})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        const pulseScale = animate ? 1 + Math.sin(node.phase) * 0.22 : 1;
        ctx.fillStyle = `rgba(${node.hue}, 0.2)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 2.6 * pulseScale, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${node.hue}, 0.9)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * pulseScale, 0, Math.PI * 2);
        ctx.fill();
      }

      if (animate) {
        scrollVelocity *= 0.88;
        if (Math.abs(scrollVelocity) < 0.02) scrollVelocity = 0;
      }

      // Draw & advance traveling synaptic data packets
      if (animate && pulses.length > 0) {
        const nextPulses = [];
        for (let k = 0; k < pulses.length; k += 1) {
          const p = pulses[k];
          p.t += p.speed;
          if (p.t < 1) {
            const px = p.from.x + (p.to.x - p.from.x) * p.t;
            const py = p.from.y + (p.to.y - p.from.y) * p.t;
            ctx.fillStyle = 'rgba(224, 242, 254, 0.95)';
            ctx.beginPath();
            ctx.arc(px, py, 2.2, 0, Math.PI * 2);
            ctx.fill();
            nextPulses.push(p);
          }
        }
        pulses = nextPulses;
      }
    };

    const tick = () => {
      drawFrame(true);
      animationId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handleScroll = () => {
      const nextY = window.scrollY;
      const delta = nextY - lastScrollY;
      lastScrollY = nextY;
      scrollVelocity = Math.max(-28, Math.min(28, scrollVelocity + delta * 0.28));
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave);

    if (motionQuery.matches) {
      drawFrame(false);
    } else {
      tick();
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <div className="global-bg-stage" aria-hidden="true">
      <div className="aurora-blob aurora-blob-cyan" />
      <div className="aurora-blob aurora-blob-indigo" />
      <div className="aurora-blob aurora-blob-purple" />
      <div className="ambient-grid" />
      <canvas ref={canvasRef} className="neural-canvas" />
    </div>
  );
}
