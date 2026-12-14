"use client";

import { useEffect, useRef } from "react";

const characters = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>+-=/";
const cellWidth = 17;
const cellHeight = 20;
const trailDuration = 1100;
const brushRadius = 82;

type Cell = {
  character: string;
  brightness: number;
  illuminatedAt: number;
  intensity: number;
};

function createPanel(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  const bounds = canvas.getBoundingClientRect();
  if (!context || bounds.width === 0 || bounds.height === 0) return null;

  const scale = Math.min(window.devicePixelRatio, 2);
  canvas.width = Math.round(bounds.width * scale);
  canvas.height = Math.round(bounds.height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.font = "11px ui-monospace, monospace";
  context.textAlign = "center";
  context.textBaseline = "middle";

  const rowCount = Math.ceil(bounds.height / cellHeight);
  const columns = Array.from({ length: Math.floor(bounds.width / cellWidth) }, () => ({
    offset: Math.random(),
    speed: 0.014 + Math.random() * 0.024,
    cells: Array.from({ length: rowCount }, (): Cell => ({
      character: characters[Math.floor(Math.random() * characters.length)],
      brightness: 0.06 + Math.random() * 0.14,
      illuminatedAt: -Infinity,
      intensity: 0,
    })),
  }));
  const inset = (bounds.width - columns.length * cellWidth) / 2;

  return { context, bounds, columns, inset, rowCount };
}

type Panel = NonNullable<ReturnType<typeof createPanel>>;

function drawPanel({ context, bounds, columns, inset }: Panel, now: number, animate: boolean) {
  context.clearRect(0, 0, bounds.width, bounds.height);

  columns.forEach(({ offset, speed, cells }, column) => {
    const x = inset + (column + 0.5) * cellWidth;
    const range = bounds.height + 200;
    const head = (now * speed + offset * range) % range - 100;

    if (animate) {
      context.fillStyle = "#c4858e";
      context.globalAlpha = 0.17;
      context.fillRect(x, head - 42, 1, 35);
    }

    cells.forEach((cell, row) => {
      const y = (row + 0.5) * cellHeight;
      const distance = head - y;
      const rain = animate && distance >= 0 ? Math.max(0, 1 - distance / 145) : 0;
      const trail = animate ? Math.max(0, 1 - (now - cell.illuminatedAt) / trailDuration) * cell.intensity : 0;

      context.fillStyle = trail > 0.08 ? "#e5a0aa" : "#a49099";
      context.globalAlpha = Math.min(0.94, cell.brightness + rain * 0.31 + trail * 0.76);
      context.fillText(cell.character, x, y);
    });
  });
  context.globalAlpha = 1;
}

function illuminate({ bounds, columns, inset, rowCount }: Panel, x: number, y: number, now: number) {
  const localX = x - bounds.left - inset;
  const localY = y - bounds.top;
  const firstColumn = Math.max(0, Math.floor((localX - brushRadius) / cellWidth));
  const lastColumn = Math.min(columns.length - 1, Math.floor((localX + brushRadius) / cellWidth));
  const firstRow = Math.max(0, Math.floor((localY - brushRadius) / cellHeight));
  const lastRow = Math.min(rowCount - 1, Math.floor((localY + brushRadius) / cellHeight));

  for (let column = firstColumn; column <= lastColumn; column++) {
    for (let row = firstRow; row <= lastRow; row++) {
      const distance = Math.hypot(localX - (column + 0.5) * cellWidth, localY - (row + 0.5) * cellHeight);
      if (distance >= brushRadius) continue;

      const cell = columns[column].cells[row];
      const remaining = Math.max(0, 1 - (now - cell.illuminatedAt) / trailDuration) * cell.intensity;
      cell.intensity = Math.max(remaining, (1 - distance / brushRadius) ** 1.5);
      cell.illuminatedAt = now;
    }
  }
}

export function MatrixTrail() {
  const left = useRef<HTMLCanvasElement>(null);
  const right = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvases = [left.current, right.current].filter((canvas) => canvas !== null);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let panels: Panel[] = [];
    let frame = 0;
    let lastPaint = 0;

    function animate(now: number) {
      if (now - lastPaint >= 1000 / 30) {
        panels.forEach((panel) => drawPanel(panel, now, true));
        lastPaint = now;
      }
      frame = requestAnimationFrame(animate);
    }

    function syncAnimation() {
      cancelAnimationFrame(frame);
      if (panels.length && !motion.matches && !document.hidden) {
        frame = requestAnimationFrame(animate);
      } else {
        panels.forEach((panel) => drawPanel(panel, 0, false));
      }
    }

    function resize() {
      panels = canvases.map(createPanel).filter((panel) => panel !== null);
      syncAnimation();
    }

    function trackPointer(event: PointerEvent) {
      if (motion.matches || event.pointerType === "touch") return;
      const now = performance.now();
      panels.forEach((panel) => illuminate(panel, event.clientX, event.clientY, now));
    }

    const observer = new ResizeObserver(resize);
    canvases.forEach((canvas) => observer.observe(canvas));
    motion.addEventListener("change", syncAnimation);
    document.addEventListener("visibilitychange", syncAnimation);
    window.addEventListener("pointermove", trackPointer, { passive: true });
    resize();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", syncAnimation);
      document.removeEventListener("visibilitychange", syncAnimation);
      window.removeEventListener("pointermove", trackPointer);
    };
  }, []);

  return (
    <div className="matrix-trail" aria-hidden="true">
      <canvas ref={left} />
      <canvas ref={right} />
    </div>
  );
}
