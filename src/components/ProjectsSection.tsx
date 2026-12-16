"use client";

import { useState } from "react";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import type { CategoryId, CategoryOption, I18nStrings, Lang, Project } from "@/types/portfolio";

interface ProjectsSectionProps {
  lang: Lang;
  t: I18nStrings;
  categories: CategoryOption[];
  allProjects: Project[];
  filteredProjects: Project[];
  activeCategory: CategoryId;
  activeTool: string | null;
  viewMode: "grid" | "index";
  onSelectCategory: (cat: CategoryId) => void;
  onClearToolFilter: () => void;
  onChangeViewMode: (mode: "grid" | "index") => void;
  onOpenCase: (id: string) => void;
  onSetAccent: (color: string) => void;
  getCategoryLabel: (cat: string) => string;
}

export function ProjectsSection({
  lang,
  t,
  categories,
  allProjects,
  filteredProjects,
  activeCategory,
  activeTool,
  viewMode,
  onSelectCategory,
  onClearToolFilter,
  onChangeViewMode,
  onOpenCase,
  onSetAccent,
  getCategoryLabel,
}: ProjectsSectionProps) {
  const [floatingPreview, setFloatingPreview] = useState<{
    visible: boolean;
    src: string;
    x: number;
    y: number;
  }>({ visible: false, src: "", x: -999, y: -999 });

  return (
    <section className="section projects-section" id="projetos">
      <div
        id="index-floating-preview"
        className={floatingPreview.visible ? "is-visible" : ""}
        style={{
          transform: `translate3d(${floatingPreview.x}px, ${floatingPreview.y}px, 0) scale(${floatingPreview.visible ? 1 : 0.94})`,
        }}
        aria-hidden="true"
      >
        {floatingPreview.src && (
          <img src={floatingPreview.src} alt="" referrerPolicy="no-referrer" />
        )}
      </div>

      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="eyebrow">{t.projectsEyebrow}</span>
            <h2 className="section-title">{t.projectsTitle}</h2>
            <p className="section-subtitle">{t.projectsSubtitle}</p>
          </div>

          <div className="view-switcher" role="group" aria-label="Modo de visualização">
            <button
              type="button"
              className={`view-btn ${viewMode === "grid" ? "is-active" : ""}`}
              id="view-grid-btn"
              onClick={() => onChangeViewMode("grid")}
            >
              <LayoutGrid size={15} aria-hidden="true" />
              <span>{t.viewGrid}</span>
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === "index" ? "is-active" : ""}`}
              id="view-index-btn"
              onClick={() => onChangeViewMode("index")}
            >
              <List size={15} aria-hidden="true" />
              <span>{t.viewIndex}</span>
            </button>
          </div>
        </div>

        <div className="filter-toolbar reveal">
          <div className="category-filters" role="tablist" aria-label="Filtrar projetos por categoria">
            {categories.map((cat) => {
              const count =
                cat.id === "all"
                  ? allProjects.length
                  : allProjects.filter((p) => p.categories.some((c) => c === cat.id)).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`filter-chip ${activeCategory === cat.id ? "is-active" : ""}`}
                  onClick={() => onSelectCategory(cat.id)}
                >
                  <span>{cat.label[lang]}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          {activeTool && (
            <div className="active-tool-filter">
              <span className="mono-label">
                {lang === "en" ? `Tool: ${activeTool}` : `Ferramenta: ${activeTool}`}
              </span>
              <button type="button" className="clear-filter-btn" onClick={onClearToolFilter}>
                {t.clearToolFilter}
              </button>
            </div>
          )}
        </div>

        {viewMode === "grid" ? (
          <div className="projects-grid" id="projects-grid">
            {filteredProjects.map((proj, idx) => {
              const shouldBeWide =
                (filteredProjects.length >= 5 && idx < 2) ||
                filteredProjects.length === 2 ||
                (filteredProjects.length === 4 && idx < 2);

              const mediaBadge = proj.videoEmbed
                ? "Video"
                : proj.gallery.length > 1
                ? `${proj.gallery.length} ${lang === "en" ? "slides" : "telas"}`
                : proj.tools[0] || proj.year;

              return (
                <article
                  key={proj.id}
                  className={`project-card ${shouldBeWide ? "is-wide" : ""}`}
                  style={{ "--card-accent": proj.accent } as React.CSSProperties}
                  tabIndex={0}
                  role="button"
                  aria-label={proj.title}
                  data-cursor={lang === "en" ? "View Case" : "Ver Case"}
                  onMouseEnter={() => onSetAccent(proj.accent)}
                  onClick={() => onOpenCase(proj.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenCase(proj.id);
                    }
                  }}
                >
                  <div className="project-thumb">
                    <SmartImage
                      src={proj.cover}
                      alt={proj.title}
                      fallbackTitle={proj.title}
                      palette={proj.palette}
                      loading={idx < 4 ? "eager" : "lazy"}
                    />
                    <div className="project-thumb-badges">
                      <span className="badge-pill">
                        {proj.categories.map(getCategoryLabel).slice(0, 2).join(" • ")}
                      </span>
                      <span className="badge-pill">{mediaBadge}</span>
                    </div>
                  </div>
                  <div className="project-body">
                    <div className="project-meta-row">
                      <span>{proj.clientOrAgency[lang]}</span>
                      <span>{proj.year}</span>
                    </div>
                    <h3 className="project-title">{proj.title}</h3>
                    <p className="project-tagline">{proj.tagline[lang]}</p>
                    <div className="project-footer">
                      <div className="mini-palette">
                        {proj.palette.slice(0, 4).map((c) => (
                          <span
                            key={c}
                            className="mini-swatch"
                            style={{ background: c }}
                            title={c}
                          />
                        ))}
                      </div>
                      <span className="project-open-cue">
                        {lang === "en" ? "Explore →" : "Explorar →"}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="projects-index" id="projects-index">
            <div className="index-head">
              <span>#</span>
              <span>{t.indexTitleCol}</span>
              <span>{t.indexClientCol}</span>
              <span>{t.indexToolsCol}</span>
              <span>{t.indexYearCol}</span>
              <span />
            </div>

            {filteredProjects.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                className="index-row"
                onMouseEnter={(e) => {
                  onSetAccent(proj.accent);
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    const w = 280;
                    const h = 210;
                    const x = Math.min(window.innerWidth - w - 20, e.clientX + 24);
                    const y = Math.min(window.innerHeight - h - 20, Math.max(20, e.clientY - h / 2));
                    setFloatingPreview({ visible: true, src: proj.cover, x, y });
                  }
                }}
                onMouseMove={(e) => {
                  if (!floatingPreview.visible) return;
                  const w = 280;
                  const h = 210;
                  const x = Math.min(window.innerWidth - w - 20, e.clientX + 24);
                  const y = Math.min(window.innerHeight - h - 20, Math.max(20, e.clientY - h / 2));
                  setFloatingPreview((prev) => ({ ...prev, x, y }));
                }}
                onMouseLeave={() => setFloatingPreview((prev) => ({ ...prev, visible: false }))}
                onClick={() => onOpenCase(proj.id)}
              >
                <span className="index-num">{String(idx + 1).padStart(2, "0")}</span>
                <span className="index-title">{proj.title}</span>
                <span className="index-context">{proj.clientOrAgency[lang]}</span>
                <span className="index-tools">{proj.tools.join(", ")}</span>
                <span className="index-year">{proj.year}</span>
                <span className="index-arrow">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
