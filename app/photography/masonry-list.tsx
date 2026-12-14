"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function MasonryList({ label, children }: { label: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const mosaic = list.current;
    if (!mosaic || typeof ResizeObserver === "undefined") return;

    const tiles = Array.from(mosaic.children) as HTMLElement[];
    let frame = 0;

    function arrange(listElement: HTMLUListElement) {
      const style = getComputedStyle(listElement);
      const columnCount = Number(style.getPropertyValue("--photo-columns"));
      const width = listElement.getBoundingClientRect().width;

      if (columnCount < 2 || width === 0) {
        listElement.removeAttribute("data-masonry");
        return;
      }

      const gap = Number.parseFloat(style.columnGap);
      const columnWidth = (width - gap * (columnCount - 1)) / columnCount;
      const columnOffsets = Array<number>(columnCount).fill(0);

      listElement.setAttribute("data-masonry", "");
      const heights = tiles.map((tile) => tile.getBoundingClientRect().height);

      tiles.forEach((tile, index) => {
        const span = tile.hasAttribute("data-wide") ? 2 : 1;
        let firstColumn = 0;
        let top = Infinity;

        // Place the photo in the lowest contiguous set of columns it fits in.
        for (let column = 0; column <= columnCount - span; column += 1) {
          const offset = Math.max(...columnOffsets.slice(column, column + span));
          if (offset < top) {
            firstColumn = column;
            top = offset;
          }
        }

        tile.style.setProperty("--photo-x", `${firstColumn * (columnWidth + gap)}px`);
        tile.style.setProperty("--photo-y", `${top}px`);
        columnOffsets.fill(top + heights[index] + gap, firstColumn, firstColumn + span);
      });

      listElement.style.setProperty("--photo-mosaic-height", `${Math.max(0, ...columnOffsets) - gap}px`);
    }

    arrange(mosaic);

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => arrange(mosaic));
    });
    observer.observe(mosaic);
    tiles.forEach((tile) => observer.observe(tile));

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [children]);

  return <ul className="photo-mosaic" ref={list} role="list" aria-label={label}>{children}</ul>;
}
