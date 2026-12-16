"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import type { I18nStrings, Lang, PortfolioData, Project } from "@/types/portfolio";

interface HeroSectionProps {
  data: PortfolioData;
  lang: Lang;
  t: I18nStrings;
  featuredProjects: Project[];
  onSetAccent: (color: string) => void;
  onOpenCase: (id: string) => void;
  onOpenCv: () => void;
  getCategoryLabel: (cat: string) => string;
}

export function HeroSection({
  data,
  lang,
  t,
  featuredProjects,
  onSetAccent,
  onOpenCase,
  onOpenCv,
  getCategoryLabel,
}: HeroSectionProps) {
  const [deckIndex, setDeckIndex] = useState(0);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const draggingRef = useRef(false);
  const movedRef = useRef(false);

  const total = featuredProjects.length;
  const activeProject = featuredProjects[deckIndex];

  function stepDeck(delta: number) {
    const nextIdx = (deckIndex + delta + total) % total;
    setDeckIndex(nextIdx);
    const nextProj = featuredProjects[nextIdx];
    if (nextProj) onSetAccent(nextProj.accent);
  }

  const skills = data.skills[lang] || data.skills.pt;
  const marqueeItems = [...skills, ...skills];

  return (
    <>
      <section className="hero-section" id="inicio">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="availability-pill">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{t.availability}</span>
            </div>

            <h1 className="hero-headline">
              <span>{t.heroHeadlinePre}</span>
              <em className="serif-italic">{t.heroHeadlineItalic}</em>
              <span>{t.heroHeadlinePost}</span>
            </h1>

            <p className="hero-summary">{data.profile.summary[lang]}</p>

            <div className="hero-cta-row">
              <a href="#projetos" className="btn btn-primary btn-lg">
                {t.heroExplore}
              </a>
              <button type="button" className="btn btn-secondary btn-lg" id="hero-cv-btn" onClick={onOpenCv}>
                {t.heroCv}
              </button>
              <a
                href={data.profile.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-lg"
              >
                <span>{t.heroBehance}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-deck-wrapper">
            <div className="deck-top-bar">
              <span className="mono-label">{t.deckLabel}</span>
              <span className="deck-counter" id="deck-counter">
                {String(deckIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>

            <div
              className="hero-deck"
              id="hero-deck"
              role="region"
              aria-label="Projetos em destaque"
              onPointerDown={(e) => {
                startXRef.current = e.clientX;
                startYRef.current = e.clientY;
                draggingRef.current = true;
                movedRef.current = false;
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                if (
                  Math.abs(e.clientX - startXRef.current) > 10 ||
                  Math.abs(e.clientY - startYRef.current) > 10
                ) {
                  movedRef.current = true;
                }
              }}
              onPointerUp={(e) => {
                if (!draggingRef.current) return;
                draggingRef.current = false;
                const dx = e.clientX - startXRef.current;
                const dy = e.clientY - startYRef.current;
                if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
                  stepDeck(dx < 0 ? 1 : -1);
                } else if (!movedRef.current && activeProject) {
                  onOpenCase(activeProject.id);
                }
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
            >
              {featuredProjects.map((proj, idx) => {
                const offset = (idx - deckIndex + total) % total;
                let style: React.CSSProperties = {
                  zIndex: 1,
                  opacity: 0,
                  transform: "translate3d(34px, 26px, -110px) scale(0.88)",
                  pointerEvents: "none",
                };

                if (offset === 0) {
                  style = {
                    zIndex: 6,
                    opacity: 1,
                    transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)",
                    pointerEvents: "auto",
                  };
                } else if (offset === 1) {
                  style = {
                    zIndex: 5,
                    opacity: 0.86,
                    transform: "translate3d(14px, 10px, -40px) scale(0.96) rotate(1.6deg)",
                    pointerEvents: "none",
                  };
                } else if (offset === 2) {
                  style = {
                    zIndex: 4,
                    opacity: 0.62,
                    transform: "translate3d(26px, 20px, -80px) scale(0.92) rotate(3.2deg)",
                    pointerEvents: "none",
                  };
                }

                return (
                  <div
                    key={proj.id}
                    className="deck-card"
                    style={style}
                    data-cursor={lang === "en" ? "Open Case" : "Abrir Case"}
                  >
                    <SmartImage
                      src={proj.cover}
                      alt={proj.title}
                      fallbackTitle={proj.title}
                      palette={proj.palette}
                      loading="eager"
                    />
                    <div className="deck-card-overlay">
                      <span className="deck-card-year">
                        {proj.year} • {proj.categories.map(getCategoryLabel).join(" / ")}
                      </span>
                      <h3 className="deck-card-title">{proj.title}</h3>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="deck-controls">
              <div className="deck-active-meta">
                <span className="deck-active-cat">
                  {activeProject?.categories.map(getCategoryLabel).join(" • ")}
                </span>
                <strong className="deck-active-title">{activeProject?.title}</strong>
              </div>
              <div className="deck-buttons">
                <button
                  type="button"
                  className="circle-btn"
                  id="deck-prev"
                  aria-label="Projeto anterior em destaque"
                  onClick={() => stepDeck(-1)}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="circle-btn"
                  id="deck-next"
                  aria-label="Próximo projeto em destaque"
                  onClick={() => stepDeck(1)}
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  id="deck-open-btn"
                  onClick={() => activeProject && onOpenCase(activeProject.id)}
                >
                  {t.deckOpen}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="metrics-strip">
            {data.profile.metrics.map((m) => (
              <div className="metric-cell" key={m.value} title={m.detail}>
                <span className="metric-value">{m.value}</span>
                <span className="metric-label">{m.label[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {marqueeItems.map((item, idx) => (
            <span className="marquee-item" key={`${item}-${idx}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
