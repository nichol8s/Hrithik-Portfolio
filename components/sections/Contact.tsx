"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, RotateCcw } from "lucide-react";
import { profile } from "@/data/profile";

export function Contact() {
  const c = profile.contact;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(c.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client selection silently
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="final-frame dc-final" data-nav-theme="dark">
      <div className="dc-final-glow" aria-hidden="true" />
      <div className="wrap dc-final-wrap">
        <div className="dc-final-top">
          <div className="dc-final-copy">
            <p className="editorial-label">07 / Final exposure — A new beginning</p>
            <h2>
              Let’s make
              <br />
              <span>something meaningful.</span>
            </h2>
            <p className="dc-final-lead">
              Open to creative collaborations, media opportunities and brand storytelling.
            </p>
          </div>

          {/* Independently framed larger closing camera dock (homepage camera untouched!) */}
          <div className="dc-final-camera-stage">
            <div className="dc-final-camera-ring" aria-hidden="true" />
            <div id="contact-camera-dock" className="contact-camera-dock" aria-label="Reassembled closing cinema camera" />
            <span className="dc-final-camera-label" aria-hidden="true">
              END FRAME / REASSEMBLED
            </span>
          </div>
        </div>

        <div className="dc-email-row">
          <a className="contact-email dc-email-link" href={`mailto:${c.email}`}>
            <span>{c.email}</span>
            <ArrowUpRight aria-hidden />
          </a>
          <button
            type="button"
            className="dc-copy-btn"
            onClick={copyEmail}
            aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
            data-copied={copied ? "true" : "false"}
          >
            {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
            <span>{copied ? "Copied" : "Copy email"}</span>
          </button>
        </div>

        <div className="contact-links dc-contact-links">
          <a href={c.instagram} target="_blank" rel="noopener noreferrer">
            Instagram <span aria-hidden>↗</span>
          </a>
          <a href={c.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden>↗</span>
          </a>
          <a href={c.resume} target="_blank" rel="noopener noreferrer">
            View CV <span aria-hidden>↗</span>
          </a>
          <a href={c.resume} download={c.resumeDownloadName}>
            Download CV <Download size={13} aria-hidden />
          </a>
          <button
            type="button"
            className="dc-replay-link"
            onClick={() => window.dispatchEvent(new Event("fv-replay-intro"))}
          >
            <RotateCcw size={13} aria-hidden />
            Replay experience
          </button>
        </div>
      </div>
    </section>
  );
}
