"use client";

import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { GalleryItem, Lang } from "@/types/portfolio";

interface ImageLightboxProps {
  items: GalleryItem[];
  index: number;
  zoomed: boolean;
  lang: Lang;
  onClose: () => void;
  onStep: (delta: number) => void;
  onSelect: (index: number) => void;
  onToggleZoom: () => void;
}

export function ImageLightbox({
  items,
  index,
  zoomed,
  lang,
  onClose,
  onStep,
  onSelect,
  onToggleZoom,
}: ImageLightboxProps) {
  if (!items.length) return null;
  const current = items[index] || items[0];

  return (
    <div
      className="lightbox-overlay"
      id="lightbox-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada"
    >
      <div className="lightbox-topbar">
        <span className="mono-label">
          {index + 1} / {items.length}
        </span>
        <span className="lightbox-caption">{current.caption[lang]}</span>
        <div className="lightbox-actions">
          <button
            type="button"
            className="circle-btn"
            aria-label="Alternar zoom"
            onClick={onToggleZoom}
          >
            {zoomed ? <ZoomOut size={16} aria-hidden="true" /> : <ZoomIn size={16} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="circle-btn"
            aria-label="Fechar visualização"
            onClick={onClose}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="lightbox-stage">
        <button
          type="button"
          className="lightbox-nav prev"
          aria-label="Imagem anterior"
          onClick={() => onStep(-1)}
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <img
          src={current.url}
          alt={current.caption[lang]}
          className={zoomed ? "is-zoomed" : ""}
          referrerPolicy="no-referrer"
          onClick={onToggleZoom}
        />
        <button
          type="button"
          className="lightbox-nav next"
          aria-label="Próxima imagem"
          onClick={() => onStep(1)}
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="lightbox-thumbs">
        {items.map((item, idx) => (
          <button
            key={item.url}
            type="button"
            className={`lightbox-thumb ${idx === index ? "is-active" : ""}`}
            onClick={() => onSelect(idx)}
          >
            <img src={item.url} alt="" referrerPolicy="no-referrer" />
          </button>
        ))}
      </div>
    </div>
  );
}
