"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { GalleryItem, Lang, Project } from "@/types/portfolio";
import { SmartImage } from "@/components/SmartImage";
import { ImageLightbox } from "@/components/ImageLightbox";

interface ProjectPageClientProps {
  project: Project;
  prevProject: Project;
  nextProject: Project;
}

export function ProjectPageClient({
  project,
  prevProject,
  nextProject,
}: ProjectPageClientProps) {
  const [lang, setLang] = useState<Lang>("pt");
  const [lightbox, setLightbox] = useState<{
    items: GalleryItem[];
    index: number;
    zoomed: boolean;
  }>({ items: [], index: 0, zoomed: false });
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const t = PORTFOLIO_DATA.i18n[lang];

  useEffect(() => {
    const savedLang = localStorage.getItem("zg_lang");
    if (savedLang === "pt" || savedLang === "en") setLang(savedLang);
    const savedTheme = localStorage.getItem("zg_theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
    document.documentElement.style.setProperty("--project-accent", project.accent);
  }, [project.accent]);

  function getCategoryLabel(catId: string) {
    const found = PORTFOLIO_DATA.categories.find((c) => c.id === catId);
    return found ? found.label[lang] : catId;
  }

  function copyHex(hex: string) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(hex).catch(() => undefined);
    }
    setToastMsg(`${t.copiedToast} ${hex}`);
    setTimeout(() => setToastMsg(null), 2200);
  }

  return (
    <div className="project-page-shell">
      <div id="ambient-glow" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      <div className="container">
        <header className="project-page-header">
          <Link href="/#projetos" className="btn btn-sm btn-secondary">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{t.backToPortfolio}</span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              type="button"
              className="icon-pill"
              onClick={() => setLang((prev) => (prev === "pt" ? "en" : "pt"))}
            >
              <span className={lang === "pt" ? "lang-badge" : "lang-alt"}>PT</span>
              <span className="sep">/</span>
              <span className={lang === "en" ? "lang-badge" : "lang-alt"}>EN</span>
            </button>
            <a
              href={project.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-primary"
            >
              <span>{t.modalBehanceBtn}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </header>

        <div className="case-header-block">
          <div className="case-tags-row">
            {project.categories.map((c) => (
              <span className="case-tag" key={c}>
                {getCategoryLabel(c)}
              </span>
            ))}
            <span className="case-tag">{project.publishedDate[lang]}</span>
            <span className="case-tag">{project.clientOrAgency[lang]}</span>
            <span className="case-tag">
              {project.stats.views} views • {project.stats.appreciations} ♥
            </span>
          </div>

          <h1 className="case-title">{project.title}</h1>
          <p className="case-tagline">{project.tagline[lang]}</p>

          {project.vimeoUrl && (
            <p style={{ marginTop: 14 }}>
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
                  onClick={() => copyHex(hex)}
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

        <h2 className="case-gallery-title">
          {t.modalGallery} ({project.gallery.length})
        </h2>
        <div className="case-gallery-list">
          {project.gallery.map((item, idx) => (
            <figure
              className="case-gallery-item"
              key={item.url}
              onClick={() => setLightbox({ items: project.gallery, index: idx, zoomed: false })}
            >
              <SmartImage
                src={item.url}
                alt={item.caption[lang] || project.title}
                fallbackTitle={project.title}
                palette={project.palette}
                loading={idx === 0 ? "eager" : "lazy"}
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

        <nav className="project-page-nav" aria-label="Navegação entre projetos">
          <Link href={`/projetos/${prevProject.slug}`} className="btn btn-secondary">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{prevProject.title}</span>
          </Link>
          <Link href={`/projetos/${nextProject.slug}`} className="btn btn-secondary">
            <span>{nextProject.title}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </div>

      <ImageLightbox
        items={lightbox.items}
        index={lightbox.index}
        zoomed={lightbox.zoomed}
        lang={lang}
        onClose={() => setLightbox({ items: [], index: 0, zoomed: false })}
        onStep={(delta) =>
          setLightbox((prev) => ({
            ...prev,
            index: (prev.index + delta + prev.items.length) % prev.items.length,
            zoomed: false,
          }))
        }
        onSelect={(idx) => setLightbox((prev) => ({ ...prev, index: idx, zoomed: false }))}
        onToggleZoom={() => setLightbox((prev) => ({ ...prev, zoomed: !prev.zoomed }))}
      />

      {toastMsg && (
        <div className="toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
