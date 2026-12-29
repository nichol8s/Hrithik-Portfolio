"use client";

import { ArrowUpRight, Download, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { ScrollReveal } from "../cinematic/ScrollReveal";
import { SocialLinks } from "./SocialIcons";

export function CvFeature() {
  const { resume, resumeDownloadName } = profile.contact;
  if (!resume) return null;

  return (
    <ScrollReveal>
      <div id="credentials" className="cv-feature">
        <div className="cv-copy">
          <span className="meta-label text-[var(--olive-rich)]">
            Credentials · Curriculum Vitae
          </span>
          <h3 className="cv-heading">
            The experience <span className="text-[var(--orange)]">behind the work.</span>
          </h3>
          <p className="cv-sub">
            Explore my background in media, communication, creative production and brand strategy.
          </p>

          <div className="cv-meta-row">
            <div>
              <span className="meta-label text-[rgba(16,18,15,0.52)]">Languages</span>
              <p className="text-[0.94rem] font-medium text-[#10120F] mt-1">
                {profile.languages.join(" · ")}
              </p>
            </div>
            <div>
              <span className="meta-label text-[rgba(16,18,15,0.52)]">Format</span>
              <p className="text-[0.94rem] font-medium text-[#10120F] mt-1">
                PDF Document · 2 Pages
              </p>
            </div>
          </div>

          <div className="cv-actions">
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="cv-btn-primary"
            >
              <FileText size={15} aria-hidden />
              View CV
              <ArrowUpRight size={14} aria-hidden />
            </a>
            <a
              href={resume}
              download={resumeDownloadName}
              className="cv-btn-secondary"
            >
              <Download size={15} aria-hidden />
              Download CV
            </a>
          </div>

          <div className="mt-6 pt-5 border-t border-[rgba(16,18,15,0.12)] flex items-center justify-between gap-4 flex-wrap">
            <span className="meta-label text-[rgba(16,18,15,0.55)]">Connect</span>
            <SocialLinks variant="label" className="social-links--light" />
          </div>
        </div>

        {/* Real first-page PDF preview on desktop; crisp native-friendly credential card on mobile */}
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className="cv-doc-stage"
          aria-label="Open Hrithik Syam CV PDF in a new tab"
        >
          <div className="cv-doc-sheet">
            <object
              data={`${resume}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
              type="application/pdf"
              aria-label="Preview of Hrithik Syam CV"
              className="cv-pdf-embed"
            >
              <div className="cv-doc-fallback">
                <span className="meta-label text-[var(--olive-rich)]">Curriculum Vitae</span>
                <p className="display-h text-[1.9rem] font-bold text-[#10120F] mt-2">
                  {profile.fullName}
                </p>
                <p className="text-[0.88rem] text-[rgba(16,18,15,0.68)] mt-2">
                  Media, communication, creative production &amp; brand strategy.
                </p>
                <span className="meta-label text-[var(--orange)] mt-auto">
                  Tap to open PDF ↗
                </span>
              </div>
            </object>

            {/* Clean mobile credential card (avoids cramped browser PDF chrome on phones) */}
            <div className="cv-doc-fallback cv-mobile-card">
              <span className="meta-label text-[var(--olive-rich)]">
                Curriculum Vitae · 2 Pages
              </span>
              <p className="display-h text-[2.1rem] font-bold text-[#10120F] mt-4 leading-[0.98]">
                {profile.fullName}
              </p>
              <p className="text-[0.92rem] text-[rgba(16,18,15,0.72)] mt-3 leading-relaxed">
                Media &amp; communication student, creative production, brand strategy &amp; visual storytelling.
              </p>
              <div className="mt-6 pt-5 border-t border-[rgba(16,18,15,0.12)] space-y-2 text-[0.84rem] text-[rgba(16,18,15,0.7)]">
                <div>{profile.languages.join(" · ")}</div>
                <div>{profile.location}</div>
              </div>
              <span className="meta-label text-[var(--orange)] mt-auto pt-6 inline-flex items-center gap-2">
                Open full PDF ↗
              </span>
            </div>

            <div className="cv-doc-sheen" aria-hidden="true" />
          </div>
          <span className="cv-doc-caption">
            <span>{resumeDownloadName}</span>
            <span>Open full PDF ↗</span>
          </span>
        </a>
      </div>
    </ScrollReveal>
  );
}
