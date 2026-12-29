"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { zuno } from "@/data/experience";
import { media } from "@/data/media";
import { ZunoSignalStage } from "../cinematic/ZunoSignalStage";
import { ScrollReveal } from "../cinematic/ScrollReveal";

const JOURNEY = [
  {
    num: "01",
    verb: "UNDERSTAND",
    desc: "Listen closely to the organisation, audience and purpose.",
    kind: "listen",
  },
  {
    num: "02",
    verb: "PLAN",
    desc: "Turn raw insight into structured communication and calendars.",
    kind: "plan",
  },
  {
    num: "03",
    verb: "CREATE",
    desc: "Edit reels, design posters and write copy with intent.",
    kind: "create",
  },
  {
    num: "04",
    verb: "COMMUNICATE",
    desc: "Broadcast consistently so the audience remembers the brand.",
    kind: "broadcast",
  },
];

export function ZunoProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    let frame=0;
    const sync=()=>{const el=sectionRef.current;if(!el)return;el.dataset.signal="on";const journey=el.querySelector<HTMLElement>(".zuno-journey");if(!journey)return;const r=journey.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight*.8-r.top)/Math.max(1,r.height+innerHeight*.15)));el.style.setProperty("--process-progress",String(p));if(document.documentElement.dataset.motion!=="reduced"&&r.top<innerHeight*.8&&r.bottom>100)setActiveStep(Math.min(3,Math.floor(p*4)));};
    const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(sync);};update();addEventListener("scroll",update,{passive:true});addEventListener("resize",update);return()=>{cancelAnimationFrame(frame);removeEventListener("scroll",update);removeEventListener("resize",update);};
  }, []);

  return (
    <section
      id="zuno"
      ref={sectionRef}
      className="act-zuno-p6"
      data-nav-theme="dark"
      data-signal="off"
    >
      {/* Sensor-to-Signal incoming wave header */}
      <div className="zuno-signal-entry" aria-hidden="true">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="zuno-wave-svg">
          <path
            d="M0,60 C120,60 150,20 260,60 C370,100 400,14 520,60 C640,106 670,18 790,60 C910,102 950,26 1060,60 L1200,60"
            className="zuno-wave-path"
          />
          <path
            d="M0,60 C140,60 180,38 300,60 C420,82 460,34 600,60 C740,86 790,34 920,60 C1050,86 1100,44 1200,60"
            className="zuno-wave-path-soft"
          />
        </svg>
      </div>

      <div className="wrap">
        <ScrollReveal>
          <p className="meta-label" style={{ color: "var(--zuno-lime)" }}>
            ZUNO Media Management / Independent venture
          </p>
        </ScrollReveal>

        {/* Hero brand reveal — centered dramatic ZUNO original logo stage */}
        <div className="zuno-hero-stage">
          <div className="process-camera-column"><p className="editorial-label">04 / Process — From image to identity</p><div id="process-camera-dock" className="process-camera-dock" aria-label="Camera optics and sensor"/><p className="mechanical-caption">Capture the idea.<br/>Give it a voice.</p></div>

          <div className="zuno-intro-copy">
            {media.zunoLogo && <div className="zuno-authentic-logo"><ZunoSignalStage src={media.zunoLogo.src} alt={media.zunoLogo.alt}/></div>}
            <h2 className="zuno-headline">
              Listen first.
              <br />
              Then <span style={{ color: "var(--zuno-lime)" }}>make it heard.</span>
            </h2>
            <p className="mt-5 text-[1.02rem] leading-[1.72] text-[rgba(242,238,229,0.78)] max-w-[54ch]">
              {zuno.ethos}
            </p>
            <div className="flex flex-wrap items-center gap-5 mt-7">
              <Link href={`/work/${zuno.slug}`} className="zuno-btn">
                Explore ZUNO case study <ArrowRight size={15} aria-hidden />
              </Link>
              <span className="meta-label text-[rgba(242,238,229,0.6)]">
                Founded by Hrithik Syam · {zuno.location}
              </span>
            </div>
          </div>
        </div>

        {/* Continuous animated communication journey */}
        <div className="zuno-journey">
          <div className="zuno-journey-rail" aria-hidden="true">
            <div
              className="zuno-journey-fill"
              style={{ transform: `scaleX(${(activeStep + 1) / JOURNEY.length})` }}
            />
          </div>
          <div className="zuno-journey-steps">
            {JOURNEY.map((item, idx) => {
              const active = idx === activeStep;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className="zuno-step"
                  data-active={active ? "true" : "false"}
                  data-kind={item.kind}
                >
                  <div className="zuno-step-glyph" aria-hidden="true">
                    {item.kind === "listen" && <span className="glyph-listen" />}
                    {item.kind === "plan" && <span className="glyph-plan" />}
                    {item.kind === "create" && <span className="glyph-create" />}
                    {item.kind === "broadcast" && <span className="glyph-broadcast" />}
                  </div>
                  <span className="meta-label opacity-60">{item.num}</span>
                  <h4>{item.verb}</h4>
                  <p>{item.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean service flow ribbon */}
        <div className="zuno-services-ribbon" aria-label="ZUNO services">
          {zuno.responsibilities.map(service => (
            <span key={service} className="zuno-service-chip">
              {service}
            </span>
          ))}
        </div>

        {/* Featured Client — KEALPS Eswaramangalam Campaign Showcase */}
        <div className="kealps-showcase">
          <div className="kealps-banner">
            <span className="meta-label" style={{ color: "var(--zuno-lime)" }}>
              Featured Client · Through Zuno Media Management
            </span>
            <h3 className="kealps-title">{zuno.client.title}</h3>
            <p className="kealps-cat">{zuno.client.category}</p>
            <p className="text-[1rem] leading-[1.72] text-[rgba(242,238,229,0.82)] max-w-[56ch] mt-5">
              {zuno.client.overview}
            </p>
          </div>

          <div className="kealps-campaign-card">
            <div className="flex items-center justify-between gap-4">
              <span className="meta-label text-[var(--amber)]">Featured Campaign</span>
              <span className="kealps-badge">Festive Film</span>
            </div>
            <h4 className="display-h text-[clamp(1.85rem,3.4vw,2.8rem)] text-white mt-4 leading-[1.02]">
              {zuno.client.campaign}
            </h4>
            <p className="text-[0.96rem] leading-[1.68] text-[rgba(242,238,229,0.78)] mt-4">
              {zuno.client.campaignOverview}
            </p>
            <div className="kealps-contrib-tags">
              {zuno.client.campaignContributions.map(c => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
