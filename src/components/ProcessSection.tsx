"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { I18nStrings, Lang, PortfolioData } from "@/types/portfolio";

interface ProcessSectionProps {
  data: PortfolioData;
  lang: Lang;
  t: I18nStrings;
  activeTool: string | null;
  onToggleToolFilter: (toolFilter: string) => void;
  onOpenCase: (id: string) => void;
}

export function ProcessSection({
  data,
  lang,
  t,
  activeTool,
  onToggleToolFilter,
  onOpenCase,
}: ProcessSectionProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const currentStep = data.processSteps[stepIdx];
  const samples = currentStep.sampleProjectIds
    .map((id) => data.projects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="section process-section" id="processo">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="eyebrow">{t.processEyebrow}</span>
            <h2 className="section-title">{t.processTitle}</h2>
            <p className="section-subtitle">{t.processSubtitle}</p>
          </div>
        </div>

        <div className="process-layout reveal">
          <div className="process-tabs" role="tablist" aria-label="Etapas do processo criativo">
            {data.processSteps.map((step, idx) => (
              <button
                key={step.step}
                type="button"
                role="tab"
                aria-selected={idx === stepIdx}
                className={`process-tab ${idx === stepIdx ? "is-active" : ""}`}
                onClick={() => setStepIdx(idx)}
              >
                <span className="process-step-num">{step.step}</span>
                <span className="process-tab-title">{step.title[lang]}</span>
              </button>
            ))}
          </div>

          <div className="process-detail-card">
            <div>
              <span className="process-detail-num">{currentStep.step}</span>
              <h3 className="process-detail-title">{currentStep.title[lang]}</h3>
              <p className="process-detail-desc">{currentStep.description[lang]}</p>
            </div>

            <div className="process-outputs">
              {currentStep.outputs[lang].map((out) => (
                <span className="output-chip" key={out}>
                  {out}
                </span>
              ))}
            </div>

            <div className="process-samples">
              <span className="mono-label">{lang === "en" ? "Examples:" : "Exemplos reais:"}</span>
              {samples.map((p) => (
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
        </div>

        <div className="capabilities-grid reveal">
          <div className="capability-panel">
            <div className="panel-head">
              <h3 className="panel-title">{t.toolsTitle}</h3>
              <span className="panel-hint">{t.toolsHint}</span>
            </div>
            <div className="tools-matrix">
              {data.tools.map((tool) => {
                const matchCount = tool.filterMatch
                  ? data.projects.filter((p) => p.tools.includes(tool.filterMatch!)).length
                  : 0;
                const isClickable = Boolean(tool.filterMatch && matchCount > 0);
                const isActive = Boolean(activeTool && activeTool === tool.filterMatch);

                return (
                  <button
                    key={tool.id}
                    type="button"
                    className={`tool-card ${isClickable ? "is-clickable" : ""} ${isActive ? "is-active" : ""}`}
                    aria-disabled={!isClickable}
                    onClick={() => {
                      if (isClickable && tool.filterMatch) {
                        onToggleToolFilter(tool.filterMatch);
                      }
                    }}
                  >
                    <span className="tool-name-row">
                      <span>{tool.name}</span>
                      <span className="tool-count">
                        {matchCount > 0 ? `${matchCount} cases` : lang === "en" ? "Workflow" : "Fluxo"}
                      </span>
                    </span>
                    <span className="tool-sub">{tool.tag[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="capability-panel">
            <div className="panel-head">
              <h3 className="panel-title">{t.skillsTitle}</h3>
            </div>
            <div className="skills-cloud">
              {data.skills[lang].map((skill) => (
                <span className="skill-pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
