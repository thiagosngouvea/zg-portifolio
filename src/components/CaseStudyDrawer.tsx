"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, X } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import type { GalleryItem, I18nStrings, Lang, Project } from "@/types/portfolio";

interface CaseStudyDrawerProps {
  project: Project | null;
  lang: Lang;
  t: I18nStrings;
  getCategoryLabel: (cat: string) => string;
  onClose: () => void;
  onNavigate: (delta: number) => void;
  onCopyHex: (hex: string) => void;
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

export function CaseStudyDrawer({
  project,
  lang,
  t,
  getCategoryLabel,
  onClose,
  onNavigate,
  onCopyHex,
  onOpenLightbox,
}: CaseStudyDrawerProps) {
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      id="case-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
    >
      <div className="modal-backdrop" onClick={onClose} />
      <div className="case-drawer" id="case-drawer">
        <div className="case-drawer-topbar">
          <div className="case-topbar-meta">
            <span className="mono-label">{project.publishedDate[lang]}</span>
            <span className="case-topbar-dot">•</span>
            <span className="mono-label">{project.clientOrAgency[lang]}</span>
          </div>
          <div className="case-topbar-actions">
            <Link href={`/projetos/${project.slug}`} className="btn btn-sm btn-ghost">
              <span>{t.modalFullPageBtn}</span>
              <ExternalLink size={13} aria-hidden="true" />
            </Link>
            <a
              href={project.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-secondary"
            >
              <span>{t.modalBehanceBtn}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="circle-btn"
              id="case-close-btn"
              aria-label="Fechar estudo de caso"
              onClick={onClose}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="case-drawer-body" ref={bodyRef}>
          <div className="case-header-block">
            <div className="case-tags-row">
              {project.categories.map((c) => (
                <span className="case-tag" key={c}>
                  {getCategoryLabel(c)}
                </span>
              ))}
              <span className="case-tag">
                {project.stats.views} views • {project.stats.appreciations} ♥
              </span>
            </div>
            <h2 className="case-title" id="case-modal-title">
              {project.title}
            </h2>
            <p className="case-tagline">{project.tagline[lang]}</p>
            {project.vimeoUrl && (
              <p style={{ marginTop: 12 }}>
                <a
                  href={project.vimeoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-secondary"
                >
                  <span>{t.modalVimeoBtn}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </p>
            )}
          </div>

          <div className="case-info-grid">
            <div className="case-box">
              <h4>{t.modalBriefing}</h4>
              <p>{project.briefing[lang]}</p>
            </div>
            <div className="case-box">
              <h4>{t.modalSolution}</h4>
              <p>{project.solution[lang]}</p>
            </div>
            <div className="case-box">
              <h4>{t.modalPalette}</h4>
              <div className="palette-row">
                {project.palette.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    className="palette-swatch-btn"
                    onClick={() => onCopyHex(hex)}
                  >
                    <span className="palette-dot" style={{ background: hex }} />
                    <span>{hex}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="case-box">
              <h4>
                {t.modalTools} &amp; {t.modalDeliverables}
              </h4>
              <div className="case-tags-row">
                {project.tools.map((tool) => (
                  <span className="case-tag" key={tool}>
                    {tool}
                  </span>
                ))}
                {project.deliverables[lang].map((del) => (
                  <span className="case-tag" key={del}>
                    {del}
                  </span>
                ))}
              </div>
            </div>
            {project.collaborators.length > 0 && (
              <div className="case-box">
                <h4>{t.modalCollaborators}</h4>
                <p>{project.collaborators.join(", ")}</p>
              </div>
            )}
          </div>

          {project.videoEmbed && (
            <div className="case-video-block">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 12,
                  flexWrap: "wrap",
                }}
              >
                <span className="mono-label">{t.modalVideoLabel}</span>
                <a
                  href={project.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-ghost"
                >
                  <span>{t.modalBehanceBtn}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
              <iframe
                className="case-video-frame"
                src={project.videoEmbed}
                title={project.title}
                allowFullScreen
                loading="lazy"
              />
            </div>
          )}

          <h3 className="case-gallery-title">
            {t.modalGallery} ({project.gallery.length})
          </h3>
          <div className="case-gallery-list">
            {project.gallery.map((item, idx) => (
              <figure
                className="case-gallery-item"
                key={item.url}
                onClick={() => onOpenLightbox(project.gallery, idx)}
              >
                <SmartImage
                  src={item.url}
                  alt={item.caption[lang] || project.title}
                  fallbackTitle={project.title}
                  palette={project.palette}
                  loading="lazy"
                />
                <figcaption className="case-gallery-caption">
                  <span>{item.caption[lang] || project.title}</span>
                  <span className="mono-label">
                    {item.isGif ? "GIF • " : ""}
                    {String(idx + 1).padStart(2, "0")} / {String(project.gallery.length).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="case-drawer-footer">
          <button
            type="button"
            className="btn btn-secondary"
            id="case-prev-btn"
            onClick={() => onNavigate(-1)}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{t.modalPrev}</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            id="case-next-btn"
            onClick={() => onNavigate(1)}
          >
            <span>{t.modalNext}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
