"use client";

import { useEffect, useRef } from "react";

const particleCount = 100;
export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const styles = getComputedStyle(canvas);
    const lineColor = styles.getPropertyValue("--color-network-line").trim();
    const nodeColor = styles.getPropertyValue("--color-accent").trim();
    const particles = Array.from({ length: particleCount }, (_, index) => {
      const along = Math.random();
      const inset = Math.random() * 0.26;
      const edges = [
        { x: along, y: inset },
        { x: 1 - inset, y: along },
        { x: along, y: 1 - inset },
        { x: inset, y: along },
      ];

      return {
        ...edges[index % edges.length],
        phase: Math.random() * Math.PI * 2,
        radius: index % 12 === 0 ? 2.6 : 1.1 + Math.random() * 0.9,
      };
    });
    let width = 0;
    let height = 0;
    let frame = 0;
    let inView = false;

    function draw(time: number) {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      context.strokeStyle = lineColor;
      context.fillStyle = nodeColor;
      const linkDistance = Math.min(154, Math.max(90, width * 0.12));
      const visibleParticles = Math.min(particleCount, Math.ceil(width / 13) + 15);
      const positions = particles.slice(0, visibleParticles).map((particle) => ({
        x: particle.x * width + Math.sin(time * 0.00022 + particle.phase) * 21,
        y: particle.y * height + Math.cos(time * 0.00018 + particle.phase) * 18,
        radius: particle.radius,
      }));

      for (const [index, point] of positions.entries()) {
        for (let nextIndex = index + 1; nextIndex < positions.length; nextIndex++) {
          const next = positions[nextIndex];
          const distance = Math.hypot(point.x - next.x, point.y - next.y);
          if (distance >= linkDistance) continue;

          context.globalAlpha = 0.9 * Math.sqrt(1 - distance / linkDistance);
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(next.x, next.y);
          context.stroke();
        }

        context.beginPath();
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        context.globalAlpha = point.radius > 2.2 ? 0.9 : 0.6;
        context.fill();
      }
    }

    function animate(time: number) {
      draw(time);
      frame = window.requestAnimationFrame(animate);
    }

    function syncAnimation() {
      window.cancelAnimationFrame(frame);
      if (inView && !motion.matches) {
        frame = window.requestAnimationFrame(animate);
      } else {
        draw(0);
      }
    }

    const size = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      draw(0);
    });
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncAnimation();
    });

    size.observe(canvas);
    visibility.observe(canvas);
    motion.addEventListener("change", syncAnimation);

    return () => {
      window.cancelAnimationFrame(frame);
      motion.removeEventListener("change", syncAnimation);
      size.disconnect();
      visibility.disconnect();
    };
  }, []);

  return (
    <div className="hero-visual" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
