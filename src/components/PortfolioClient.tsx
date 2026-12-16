"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { CategoryId, GalleryItem, Lang, Theme } from "@/types/portfolio";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TimelineSection } from "@/components/TimelineSection";
import { ContactSection } from "@/components/ContactSection";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { ImageLightbox } from "@/components/ImageLightbox";
import { CvModal } from "@/components/CvModal";

export function PortfolioClient() {
  const [lang, setLang] = useState<Lang>("pt");
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");
  const [openCaseId, setOpenCaseId] = useState<string | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{
    items: GalleryItem[];
    index: number;
    zoomed: boolean;
  }>({ items: [], index: 0, zoomed: false });
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLSpanElement>(null);

  const t = PORTFOLIO_DATA.i18n[lang];

  const featuredProjects = useMemo(
    () => PORTFOLIO_DATA.projects.filter((p) => p.featured),
    []
  );

  const filteredProjects = useMemo(
    () =>
      PORTFOLIO_DATA.projects.filter((p) => {
        const catMatch = activeCategory === "all" || p.categories.includes(activeCategory);
        const toolMatch = !activeTool || p.tools.includes(activeTool);
        return catMatch && toolMatch;
      }),
    [activeCategory, activeTool]
  );

  const openProject = useMemo(
    () => PORTFOLIO_DATA.projects.find((p) => p.id === openCaseId) || null,
    [openCaseId]
  );

  const setAccent = useCallback((color: string) => {
    if (typeof document !== "undefined" && color) {
      document.documentElement.style.setProperty("--project-accent", color);
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const copyText = useCallback(
    (text: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast(`${t.copiedToast} ${text}`),
          () => showToast(text)
        );
      } else {
        showToast(text);
      }
    },
    [showToast, t.copiedToast]
  );

  const getCategoryLabel = useCallback(
    (catId: string) => {
      const found = PORTFOLIO_DATA.categories.find((c) => c.id === catId);
      return found ? found.label[lang] : catId;
    },
    [lang]
  );

  const openCase = useCallback(
    (projectId: string, skipHash = false) => {
      const proj = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
      if (!proj) return;
      setOpenCaseId(proj.id);
      setAccent(proj.accent);
      if (!skipHash && typeof window !== "undefined") {
        window.history.replaceState(null, "", `#projeto/${proj.slug}`);
      }
    },
    [setAccent]
  );

  const closeCase = useCallback(() => {
    setOpenCaseId(null);
    if (typeof window !== "undefined" && window.location.hash.startsWith("#projeto/")) {
      window.history.replaceState(null, "", "#projetos");
    }
  }, []);

  const navigateCase = useCallback(
    (delta: number) => {
      const pool = filteredProjects.some((p) => p.id === openCaseId)
        ? filteredProjects
        : PORTFOLIO_DATA.projects;
      const idx = pool.findIndex((p) => p.id === openCaseId);
      if (idx === -1) return;
      const next = pool[(idx + delta + pool.length) % pool.length];
      if (next) openCase(next.id);
    },
    [filteredProjects, openCase, openCaseId]
  );

  // Hydrate persisted language & theme and check URL hash
  useEffect(() => {
    const savedLang = localStorage.getItem("zg_lang");
    if (savedLang === "pt" || savedLang === "en") setLang(savedLang);
    const savedTheme = localStorage.getItem("zg_theme");
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);

    if (window.location.hash.startsWith("#projeto/")) {
      const slug = window.location.hash.replace("#projeto/", "");
      const match = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);
      if (match) openCase(match.id, true);
    }
  }, [openCase]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("zg_theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    localStorage.setItem("zg_lang", lang);
  }, [lang]);

  useEffect(() => {
    const modalOpen = Boolean(openCaseId || cvOpen || lightbox.items.length > 0);
    document.body.classList.toggle("modal-open", modalOpen);
  }, [openCaseId, cvOpen, lightbox.items.length]);

  // Keyboard shortcuts
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const lbOpen = lightbox.items.length > 0;
      if (e.key === "Escape") {
        if (lbOpen) setLightbox({ items: [], index: 0, zoomed: false });
        else if (openCaseId) closeCase();
        else if (cvOpen) setCvOpen(false);
      } else if (lbOpen) {
        if (e.key === "ArrowLeft") {
          setLightbox((prev) => ({
            ...prev,
            index: (prev.index - 1 + prev.items.length) % prev.items.length,
            zoomed: false,
          }));
        } else if (e.key === "ArrowRight") {
          setLightbox((prev) => ({
            ...prev,
            index: (prev.index + 1) % prev.items.length,
            zoomed: false,
          }));
        }
      } else if (openCaseId) {
        if (e.key === "ArrowLeft") navigateCase(-1);
        else if (e.key === "ArrowRight") navigateCase(1);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeCase, cvOpen, lightbox.items.length, navigateCase, openCaseId]);

  // Scroll Reveal
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      els.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -10px 0px" }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Custom Studio Cursor
  useEffect(() => {
    const cursor = cursorRef.current;
    const label = cursorLabelRef.current;
    if (!cursor || !label) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;
    let rafId = 0;

    function onMouseMove(e: MouseEvent) {
      mx = e.clientX;
      my = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      if (target && cursor && label) {
        label.textContent = target.dataset.cursor || "";
        cursor.classList.add("is-active");
      } else if (cursor) {
        cursor.classList.remove("is-active");
      }
    }

    function tick() {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      if (cursor) {
        cursor.style.transform = `translate3d(${cx + 16}px, ${cy + 16}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(tick);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div id="ambient-glow" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      <div id="studio-cursor" ref={cursorRef} aria-hidden="true">
        <span ref={cursorLabelRef} />
      </div>

      <Header
        lang={lang}
        theme={theme}
        t={t}
        onToggleLang={() => setLang((prev) => (prev === "pt" ? "en" : "pt"))}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        onOpenCv={() => setCvOpen(true)}
      />

      <main id="main-content">
        <HeroSection
          data={PORTFOLIO_DATA}
          lang={lang}
          t={t}
          featuredProjects={featuredProjects}
          onSetAccent={setAccent}
          onOpenCase={(id) => openCase(id)}
          onOpenCv={() => setCvOpen(true)}
          getCategoryLabel={getCategoryLabel}
        />

        <ProjectsSection
          lang={lang}
          t={t}
          categories={PORTFOLIO_DATA.categories}
          allProjects={PORTFOLIO_DATA.projects}
          filteredProjects={filteredProjects}
          activeCategory={activeCategory}
          activeTool={activeTool}
          viewMode={viewMode}
          onSelectCategory={setActiveCategory}
          onClearToolFilter={() => setActiveTool(null)}
          onChangeViewMode={setViewMode}
          onOpenCase={(id) => openCase(id)}
          onSetAccent={setAccent}
          getCategoryLabel={getCategoryLabel}
        />

        <ProcessSection
          data={PORTFOLIO_DATA}
          lang={lang}
          t={t}
          activeTool={activeTool}
          onToggleToolFilter={(filterMatch) => {
            setActiveTool((prev) => (prev === filterMatch ? null : filterMatch));
            setActiveCategory("all");
            document.getElementById("projetos")?.scrollIntoView({ behavior: "smooth" });
          }}
          onOpenCase={(id) => openCase(id)}
        />

        <TimelineSection
          data={PORTFOLIO_DATA}
          lang={lang}
          t={t}
          onOpenCase={(id) => openCase(id)}
          onOpenCv={() => setCvOpen(true)}
        />

        <ContactSection
          data={PORTFOLIO_DATA}
          lang={lang}
          t={t}
          onCopy={copyText}
        />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-monogram">
              ZG<span className="brand-dot">.</span>
            </span>
            <span>Zózimo Guilherme • Pernambuco, Brasil</span>
          </div>
          <div className="footer-links">
            <a href={PORTFOLIO_DATA.profile.behanceUrl} target="_blank" rel="noopener noreferrer">
              Behance
            </a>
            <a href={PORTFOLIO_DATA.profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="#inicio">{t.footerTop}</a>
          </div>
        </div>
      </footer>

      <CaseStudyDrawer
        project={openProject}
        lang={lang}
        t={t}
        getCategoryLabel={getCategoryLabel}
        onClose={closeCase}
        onNavigate={navigateCase}
        onCopyHex={copyText}
        onOpenLightbox={(items, idx) => setLightbox({ items, index: idx, zoomed: false })}
      />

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

      <CvModal
        open={cvOpen}
        data={PORTFOLIO_DATA}
        lang={lang}
        t={t}
        onClose={() => setCvOpen(false)}
      />

      {toastMsg && (
        <div className="toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </>
  );
}
