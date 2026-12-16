"use client";

import { Printer, X } from "lucide-react";
import type { I18nStrings, Lang, PortfolioData } from "@/types/portfolio";

interface CvModalProps {
  open: boolean;
  data: PortfolioData;
  lang: Lang;
  t: I18nStrings;
  onClose: () => void;
}

export function CvModal({ open, data, lang, t, onClose }: CvModalProps) {
  if (!open) return null;
  const p = data.profile;

  return (
    <div
      className="modal-overlay"
      id="cv-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      <div className="modal-backdrop" onClick={onClose} />
      <div className="cv-dialog">
        <div className="cv-dialog-toolbar no-print">
          <span className="mono-label" id="cv-modal-title">
            {t.cvTitle}
          </span>
          <div className="cv-toolbar-actions">
            <button
              type="button"
              className="btn btn-sm btn-primary"
              id="cv-print-btn"
              onClick={() => window.print()}
            >
              <Printer size={14} aria-hidden="true" />
              <span>{t.cvPrint}</span>
            </button>
            <button
              type="button"
              className="circle-btn"
              id="cv-close-btn"
              aria-label="Fechar currículo"
              onClick={onClose}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="cv-sheet">
          <div className="cv-header">
            <h2>{p.name.toUpperCase()}</h2>
            <p className="cv-role">{p.role[lang]}</p>
            <div className="cv-contact-line">
              {p.location} | {p.remote[lang]}
              <br />
              {p.phone} | {p.email} | {p.linkedinLabel} | {p.behanceLabel}
            </div>
          </div>

          <div className="cv-section">
            <h3>{lang === "en" ? "Professional Summary" : "Resumo Profissional"}</h3>
            <p style={{ margin: 0, fontSize: "13.5px", color: "#2D2D35" }}>{p.summary[lang]}</p>
          </div>

          <div className="cv-section">
            <h3>{lang === "en" ? "Professional Experience" : "Experiência Profissional"}</h3>
            {data.experience.map((exp) => (
              <div className="cv-exp-item" key={exp.id}>
                <div className="cv-exp-head">
                  <span>
                    {exp.role[lang]} | {exp.company}
                  </span>
                  <span className="cv-exp-period">{exp.period[lang]}</span>
                </div>
                <ul>
                  {exp.bullets[lang].map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="cv-section">
            <h3>{lang === "en" ? "Academic Education" : "Formação Acadêmica"}</h3>
            <p style={{ margin: 0, fontSize: "13.5px" }}>
              <strong>{data.education.degree[lang]}</strong> — {data.education.institution} (
              {data.education.period})
            </p>
          </div>

          <div className="cv-section">
            <h3>{lang === "en" ? "Technical Skills & Software" : "Competências Técnicas & Softwares"}</h3>
            <p style={{ margin: "0 0 8px", fontSize: "13.5px" }}>
              {data.skills[lang].join(" • ")}
            </p>
            <p style={{ margin: 0, fontSize: "13.5px" }}>
              <strong>Softwares:</strong> {data.tools.map((tool) => tool.name).join(", ")}
            </p>
          </div>

          <div className="cv-section" style={{ marginBottom: 0 }}>
            <h3>{lang === "en" ? "Languages" : "Idiomas"}</h3>
            <p style={{ margin: 0, fontSize: "13.5px" }}>
              {data.languages.map((l) => `${l.name[lang]} — ${l.level[lang]}`).join(" | ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
