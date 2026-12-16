"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import type { I18nStrings, Lang, PortfolioData } from "@/types/portfolio";

interface TimelineSectionProps {
  data: PortfolioData;
  lang: Lang;
  t: I18nStrings;
  onOpenCase: (id: string) => void;
  onOpenCv: () => void;
}

export function TimelineSection({
  data,
  lang,
  t,
  onOpenCase,
  onOpenCv,
}: TimelineSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selectedExp = data.experience[selectedIdx];
  const related = selectedExp.relatedProjects
    .map((id) => data.projects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="section timeline-section" id="trajetoria">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="eyebrow">{t.timelineEyebrow}</span>
            <h2 className="section-title">{t.timelineTitle}</h2>
            <p className="section-subtitle">{t.timelineSubtitle}</p>
          </div>
        </div>

        <div className="timeline-grid reveal">
          <div className="timeline-list" role="tablist" aria-label="Experiências profissionais">
            {data.experience.map((exp, idx) => (
              <button
                key={exp.id}
                type="button"
                role="tab"
                aria-selected={idx === selectedIdx}
                className={`timeline-item-btn ${idx === selectedIdx ? "is-active" : ""}`}
                onClick={() => setSelectedIdx(idx)}
              >
                <div>
                  <span className="tl-company">{exp.company}</span>
                  <span className="tl-role-short">{exp.focusTag[lang]}</span>
                </div>
                <span className="tl-period">{exp.period[lang]}</span>
              </button>
            ))}
          </div>

          <div className="timeline-detail">
            <div className="tl-detail-head">
              <div>
                <h3 className="tl-detail-company">{selectedExp.company}</h3>
                <p className="tl-detail-role">{selectedExp.role[lang]}</p>
              </div>
              <span className="mono-label">{selectedExp.period[lang]}</span>
            </div>

            <ul className="tl-bullets">
              {selectedExp.bullets[lang].map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>

            {related.length > 0 && (
              <div className="tl-related">
                <span className="mono-label">{t.relatedLabel}</span>
                <div className="tl-related-chips">
                  {related.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => onOpenCase(p.id)}
                    >
                      <span>{p.title}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="profile-edu-card reveal">
          <SmartImage
            src={data.profile.avatar}
            alt={data.profile.name}
            fallbackTitle="ZG"
            palette={["#141419", "#F2385A"]}
            className="profile-avatar"
          />
          <div className="profile-edu-meta">
            <div className="edu-block">
              <span className="mono-label">{t.educationLabel}</span>
              <h4>{data.education.degree[lang]}</h4>
              <p>
                {data.education.institution} • {data.education.period}
              </p>
            </div>
            <div className="edu-block">
              <span className="mono-label">{t.languagesLabel}</span>
              <h4>
                {data.languages
                  .map((l) => `${l.name[lang]} — ${l.level[lang]}`)
                  .join(" | ")}
              </h4>
              <p>
                {data.profile.location} • {data.profile.remote[lang]}
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-lg" onClick={onOpenCv}>
            {t.openCvButton}
          </button>
        </div>
      </div>
    </section>
  );
}
