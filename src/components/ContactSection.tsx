"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { I18nStrings, Lang, PortfolioData } from "@/types/portfolio";

interface ContactSectionProps {
  data: PortfolioData;
  lang: Lang;
  t: I18nStrings;
  onCopy: (text: string) => void;
}

export function ContactSection({ data, lang, t, onCopy }: ContactSectionProps) {
  const [selectedOpt, setSelectedOpt] = useState(data.briefOptions[0].id);
  const [nameVal, setNameVal] = useState("");
  const [notesVal, setNotesVal] = useState("");

  const channels = [
    {
      label: "E-mail",
      value: data.profile.email,
      copyVal: data.profile.email,
      href: `mailto:${data.profile.email}`,
      external: false,
    },
    {
      label: "WhatsApp / Telefone",
      value: data.profile.phone,
      copyVal: data.profile.phone,
      href: data.profile.whatsappUrl,
      external: true,
    },
    {
      label: "Behance",
      value: data.profile.behanceLabel,
      copyVal: data.profile.behanceUrl,
      href: data.profile.behanceUrl,
      external: true,
    },
    {
      label: "LinkedIn",
      value: data.profile.linkedinLabel,
      copyVal: data.profile.linkedinUrl,
      href: data.profile.linkedinUrl,
      external: true,
    },
  ];

  const optObj = data.briefOptions.find((o) => o.id === selectedOpt);
  const scopeLabel = optObj ? optObj.label[lang] : "Design";

  const lines =
    lang === "en"
      ? [
          `Hi Zózimo! I saw your portfolio and would like to talk about: ${scopeLabel}.`,
          nameVal.trim() ? `Name / Company: ${nameVal.trim()}` : "",
          notesVal.trim() ? `Details: ${notesVal.trim()}` : "",
        ].filter(Boolean)
      : [
          `Olá Zózimo! Vi seu portfólio e gostaria de conversar sobre: ${scopeLabel}.`,
          nameVal.trim() ? `Nome / Empresa: ${nameVal.trim()}` : "",
          notesVal.trim() ? `Detalhes: ${notesVal.trim()}` : "",
        ].filter(Boolean);

  const message = lines.join("\n");
  const waHref = `${data.profile.whatsappUrl}?text=${encodeURIComponent(message)}`;
  const mailSubject =
    lang === "en" ? `Portfolio Contact — ${scopeLabel}` : `Contato via Portfólio — ${scopeLabel}`;
  const mailHref = `mailto:${data.profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(message)}`;

  return (
    <section className="section contact-section" id="contato">
      <div className="container contact-grid">
        <div className="contact-left reveal">
          <span className="eyebrow">{t.contactEyebrow}</span>
          <h2 className="section-title">{t.contactTitle}</h2>
          <p className="section-subtitle">{t.contactSubtitle}</p>

          <div className="contact-cards">
            {channels.map((ch) => (
              <div className="contact-item" key={ch.label}>
                <div>
                  <span className="contact-item-label">{ch.label}</span>
                  <span className="contact-item-value">{ch.value}</span>
                </div>
                <div className="contact-item-actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => onCopy(ch.copyVal)}
                  >
                    {t.copyBtn}
                  </button>
                  <a
                    href={ch.href}
                    target={ch.external ? "_blank" : undefined}
                    rel={ch.external ? "noopener noreferrer" : undefined}
                    className="btn btn-sm btn-secondary"
                    aria-label={ch.label}
                  >
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="brief-builder reveal">
          <h3 className="brief-title">{t.briefTitle}</h3>

          <div className="brief-field">
            <label className="brief-label">{t.briefTypeLabel}</label>
            <div className="brief-chips">
              {data.briefOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`brief-chip ${selectedOpt === opt.id ? "is-active" : ""}`}
                  onClick={() => setSelectedOpt(opt.id)}
                >
                  {opt.label[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="brief-field">
            <label className="brief-label" htmlFor="brief-name">
              {t.briefNameLabel}
            </label>
            <input
              type="text"
              id="brief-name"
              className="brief-input"
              placeholder={t.briefNamePlaceholder}
              value={nameVal}
              onChange={(e) => setNameVal(e.target.value)}
            />
          </div>

          <div className="brief-field">
            <label className="brief-label" htmlFor="brief-notes">
              {t.briefNotesLabel}
            </label>
            <textarea
              id="brief-notes"
              className="brief-textarea"
              rows={3}
              placeholder={t.briefNotesPlaceholder}
              value={notesVal}
              onChange={(e) => setNotesVal(e.target.value)}
            />
          </div>

          <div className="brief-actions">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
              <span>{t.briefWhatsapp}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href={mailHref} className="btn btn-secondary btn-lg">
              <span>{t.briefEmail}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
