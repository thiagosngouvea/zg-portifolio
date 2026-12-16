"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import type { I18nStrings, Lang, Theme } from "@/types/portfolio";

interface HeaderProps {
  lang: Lang;
  theme: Theme;
  t: I18nStrings;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenCv: () => void;
}

export function Header({
  lang,
  theme,
  t,
  onToggleLang,
  onToggleTheme,
  onOpenCv,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header" id="site-header">
      <div className="container header-inner">
        <a href="#inicio" className="brand-mark" aria-label="Zózimo Guilherme - Início">
          <span className="brand-monogram">
            ZG<span className="brand-dot">.</span>
          </span>
          <span className="brand-sub">Zózimo Guilherme</span>
        </a>

        <nav className="main-nav" id="main-nav" aria-label="Navegação principal">
          <a href="#projetos" className="nav-link">
            {t.navProjects}
          </a>
          <a href="#processo" className="nav-link">
            {t.navProcess}
          </a>
          <a href="#trajetoria" className="nav-link">
            {t.navTimeline}
          </a>
          <a href="#contato" className="nav-link">
            {t.navContact}
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-pill"
            id="lang-toggle"
            aria-label="Alternar idioma PT/EN"
            onClick={onToggleLang}
          >
            <span className={lang === "pt" ? "lang-badge" : "lang-alt"}>PT</span>
            <span className="sep">/</span>
            <span className={lang === "en" ? "lang-badge" : "lang-alt"}>EN</span>
          </button>

          <button
            type="button"
            className="icon-pill icon-only"
            id="theme-toggle"
            aria-label="Alternar tema escuro e claro"
            onClick={onToggleTheme}
          >
            {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>

          <button type="button" className="btn btn-sm btn-primary" id="header-cv-btn" onClick={onOpenCv}>
            {t.navCv}
          </button>

          <button
            type="button"
            className="hamburger-btn"
            id="mobile-menu-btn"
            aria-label="Abrir menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" id="mobile-drawer">
          <a href="#projetos" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
            {t.navProjects}
          </a>
          <a href="#processo" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
            {t.navProcess}
          </a>
          <a href="#trajetoria" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
            {t.navTimeline}
          </a>
          <a href="#contato" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
            {t.navContact}
          </a>
          <button
            type="button"
            className="btn btn-primary mobile-cv-trigger"
            id="mobile-cv-btn"
            onClick={() => {
              setMobileOpen(false);
              onOpenCv();
            }}
          >
            {t.navCv}
          </button>
        </div>
      )}
    </header>
  );
}
