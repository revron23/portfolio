"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import type { ProjectMedia } from "@/lib/portfolio-data";

type ImageGalleryProps = {
  items: ProjectMedia[];
};

export function ImageGallery({ items }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : items[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => (index === null ? index : (index + 1) % items.length));
      if (event.key === "ArrowLeft") setActiveIndex((index) => (index === null ? index : (index - 1 + items.length) % items.length));
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, index) => (
          <button
            className="gallery-tile"
            type="button"
            key={item.src}
            onClick={() => setActiveIndex(index)}
            aria-label={`Open image: ${item.alt}`}
          >
            <Image src={item.src} alt={item.alt} width={900} height={560} className="gallery-image" />
          </button>
        ))}
      </div>

      {active ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project image preview">
          <button className="lightbox-backdrop" aria-label="Close image preview" onClick={() => setActiveIndex(null)} />
          <div className="lightbox-panel">
            <button className="lightbox-close" type="button" onClick={() => setActiveIndex(null)} aria-label="Close image preview">
              Close
            </button>
            <Image src={active.src} alt={active.alt} width={1600} height={1000} className="lightbox-image" />
            <p>{active.alt}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
