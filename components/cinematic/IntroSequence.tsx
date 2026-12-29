"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";

type Stage = "cut" | "rhythm" | "converge" | "signature" | "reveal" | "reduced" | "done";

// Module-level only: resets on EVERY fresh browser load & refresh; prevents replay on SPA return links.
let shown = false;
let pending = false;

export function IntroSequence({ identity }: { identity: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [active, setActive] = useState(pathname === "/");
  const [stage, setStage] = useState<Stage>("cut");

  const timeline = useRef<gsap.core.Timeline | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const playing = useRef(false);
  const previous = useRef<HTMLElement | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const [firstName, ...rest] = identity.toUpperCase().split(" ");
  const lastName = rest.join(" ") || "SYAM";

  const clear = useCallback(() => {
    timeline.current?.kill();
    timeline.current = null;
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const unlock = useCallback(() => {
    delete document.documentElement.dataset.intro;
    document.documentElement.style.overflow = "";
    for (const sel of ["main", ".frame-header", ".site-footer"]) {
      document.querySelector<HTMLElement>(sel)?.removeAttribute("inert");
    }
  }, []);

  const finish = useCallback(() => {
    clear();
    playing.current = false;
    shown = true;
    unlock();
    window.dispatchEvent(new CustomEvent("fv-intro-progress", { detail: { active: false, progress: 1 } }));
    window.dispatchEvent(new Event("fv-intro-complete"));
    setActive(false);
    setStage("done");
    const focus =
      previous.current?.isConnected && previous.current !== document.body
        ? previous.current
        : document.querySelector<HTMLElement>(".creator-name");
    focus?.focus({ preventScroll: true });
  }, [clear, unlock]);

  const startMasterTimeline = useCallback(() => {
    const root = rootRef.current;
    if (!root || !playing.current) return;

    const q = gsap.utils.selector(root);
    const clock = { progress: 0 };
    let currentStage: Stage = "cut";

    const tl = gsap.timeline({ onComplete: finish });
    timeline.current = tl;

    // Master progress tracker (drives data-stage attributes deterministically)
    tl.to(
      clock,
      {
        progress: 1,
        duration: 4.7,
        ease: "none",
        onUpdate: () => {
          const p = clock.progress;
          window.dispatchEvent(new CustomEvent("fv-intro-progress", { detail: { active: true, progress: p } }));
          const t = p * 4.7;
          const next: Stage =
            t < 0.65 ? "cut" : t < 1.5 ? "rhythm" : t < 2.4 ? "converge" : t < 3.65 ? "signature" : "reveal";
          if (next !== currentStage) {
            currentStage = next;
            setStage(next);
          }
        },
      },
      0
    );

    // ------------------------------------------------------------------
    // 0.00–0.65s: THE OPENING CUT — crisp editorial colour-field frames
    // ------------------------------------------------------------------
    tl.fromTo(q(".p10-cut-1"), { scaleX: 0 }, { scaleX: 1, duration: 0.22, ease: "power4.out" }, 0.05)
      .to(q(".p10-cut-1"), { scaleY: 0, transformOrigin: "top center", duration: 0.18, ease: "power3.in" }, 0.34)
      .fromTo(q(".p10-cut-2"), { scaleY: 0 }, { scaleY: 1, duration: 0.2, ease: "power4.out" }, 0.18)
      .to(q(".p10-cut-2"), { scaleX: 0, transformOrigin: "right center", duration: 0.18, ease: "power3.in" }, 0.44)
      .set(q(".p10-cut-3"), { visibility: "visible", opacity: 1 }, 0.3)
      .fromTo(q(".p10-cut-3"), { xPercent: -105 }, { xPercent: 0, duration: 0.22, ease: "power4.out" }, 0.3)
      .to(q(".p10-cut-3"), { xPercent: 105, duration: 0.2, ease: "power4.in" }, 0.52)
      .set(q(".p10-cut-3"), { visibility: "hidden", opacity: 0 }, 0.74)
      .set(q(".p10-cut-4"), { visibility: "visible", opacity: 1 }, 0.46)
      .fromTo(q(".p10-cut-4"), { clipPath: "inset(50% 0 50% 0)" }, { clipPath: "inset(0% 0 0% 0)", duration: 0.18, ease: "power4.out" }, 0.46)
      .to(q(".p10-cut-4"), { opacity: 0, duration: 0.16, ease: "power2.in" }, 0.62)
      .set(q(".p10-cuts"), { visibility: "hidden", opacity: 0 }, 0.8);

    // ------------------------------------------------------------------
    // 0.65–1.50s: CREATIVE RHYTHM — SEE. / THINK. / CREATE. / COMMUNICATE.
    // ------------------------------------------------------------------
    const beats: [string, number, number][] = [
      [".p10-beat-1", 0.65, 0.21],
      [".p10-beat-2", 0.86, 0.21],
      [".p10-beat-3", 1.07, 0.21],
      [".p10-beat-4", 1.28, 0.22],
    ];
    beats.forEach(([sel, start, dur], i) => {
      const fromClip =
        i === 0
          ? "inset(0 100% 0 0)"
          : i === 1
          ? "inset(100% 0 0 0)"
          : i === 2
          ? "inset(0 0 0 100%)"
          : "inset(0 0 100% 0)";
      tl.set(q(sel), { opacity: 1, visibility: "visible" }, start)
        .fromTo(q(sel), { clipPath: fromClip }, { clipPath: "inset(0% 0% 0% 0%)", duration: dur * 0.52, ease: "power4.out" }, start)
        .fromTo(
          q(`${sel} .p10-beat-word`),
          { scale: 1.08, letterSpacing: "0.04em" },
          { scale: 1, letterSpacing: "-0.045em", duration: dur * 0.72, ease: "power3.out" },
          start
        )
        .to(q(sel), { opacity: 0, duration: 0.06, ease: "power1.in" }, start + dur - 0.03)
        .set(q(sel), { visibility: "hidden" }, start + dur + 0.03);
    });

    // ------------------------------------------------------------------
    // 1.50–2.40s: THE COMPOSITION — fragmented frames converge into one
    // ------------------------------------------------------------------
    tl.set(q(".p10-converge"), { visibility: "visible", opacity: 1 }, 1.5)
      .fromTo(
        q(".p10-tile-ivory"),
        { x: "-52vw", y: "-28vh", scale: 0.85, opacity: 0 },
        { x: "-6vw", y: "-4vh", scale: 1, opacity: 1, duration: 0.58, ease: "power4.out" },
        1.52
      )
      .fromTo(
        q(".p10-tile-amber"),
        { x: "52vw", y: "26vh", scale: 0.85, opacity: 0 },
        { x: "8vw", y: "6vh", scale: 1, opacity: 1, duration: 0.58, ease: "power4.out" },
        1.56
      )
      .fromTo(
        q(".p10-tile-olive"),
        { x: "44vw", y: "-34vh", scale: 0.9, opacity: 0 },
        { x: "2vw", y: "-2vh", scale: 1, opacity: 1, duration: 0.55, ease: "power4.out" },
        1.6
      )
      .fromTo(
        q(".p10-tile-charcoal"),
        { x: "-40vw", y: "36vh", scale: 0.9, opacity: 0 },
        { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.55, ease: "power4.out" },
        1.64
      )
      // Lock into a unified dark editorial stage with restrained hairline frame
      .to(
        q(".p10-tile-ivory, .p10-tile-amber, .p10-tile-olive, .p10-tile-charcoal"),
        { x: 0, y: 0, scale: 0.96, opacity: 0, duration: 0.34, ease: "power3.inOut" },
        2.12
      )
      .fromTo(
        q(".p10-echo-bar"),
        { scaleX: 0, opacity: 0.9 },
        { scaleX: 1, opacity: 0, duration: 0.42, ease: "power3.out", stagger: 0.05 },
        1.98
      )
      .set(q(".p10-converge"), { visibility: "hidden" }, 2.48);

    // ------------------------------------------------------------------
    // 2.40–3.65s: THE SIGNATURE REVEAL — optical-center HRITHIK / SYAM.
    // ------------------------------------------------------------------
    tl.set(q(".p10-signature"), { visibility: "visible", opacity: 1 }, 2.38)
      .fromTo(
        q(".p10-name-first"),
        { yPercent: 112, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.56, ease: "power4.out" },
        2.44
      )
      .fromTo(
        q(".p10-name-last"),
        { yPercent: 112, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.58, ease: "power4.out" },
        2.56
      )
      .fromTo(
        q(".p10-sig-rule"),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.5, ease: "power3.out" },
        2.82
      )
      .fromTo(
        q(".p10-sig-role"),
        { yPercent: 100, opacity: 0, letterSpacing: "0.34em" },
        { yPercent: 0, opacity: 1, letterSpacing: "0.22em", duration: 0.52, ease: "power3.out" },
        2.92
      );

    // ------------------------------------------------------------------
    // 3.65–4.70s: INTO THE PORTFOLIO — clean hold + split shutter reveal
    // ------------------------------------------------------------------
    tl.to(q(".p10-signature"), { y: -14, opacity: 0, duration: 0.3, ease: "power3.in" }, 3.74)
      .set(q(".p10-shutter-top, .p10-shutter-bottom"), { opacity: 1 }, 4.0)
      .set(q(".p10-bg"), { opacity: 0 }, 4.02)
      .fromTo(q(".p10-shutter-top"), { yPercent: 0 }, { yPercent: -102, duration: 0.64, ease: "power4.inOut" }, 4.04)
      .fromTo(q(".p10-shutter-bottom"), { yPercent: 0 }, { yPercent: 102, duration: 0.64, ease: "power4.inOut" }, 4.04)
      .to(q(".p10-controls"), { opacity: 0, duration: 0.25 }, 4.0);
  }, [finish]);

  const play = useCallback(() => {
    clear();
    previous.current = document.activeElement as HTMLElement;
    playing.current = true;
    window.scrollTo({ top: 0, behavior: "instant" });

    let saved: string | null = null;
    try {
      saved = localStorage.getItem("fv-motion");
    } catch {}
    const reduced = saved ? saved === "reduced" : matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
    document.documentElement.dataset.intro = reduced ? "reduced" : "full";
    document.documentElement.style.overflow = "hidden";
    for (const sel of ["main", ".frame-header", ".site-footer"]) {
      document.querySelector<HTMLElement>(sel)?.setAttribute("inert", "");
    }

    setActive(true);
    setStage(reduced ? "reduced" : "cut");
    window.dispatchEvent(new CustomEvent("fv-intro-progress", { detail: { active: !reduced, progress: 0 } }));

    requestAnimationFrame(() => {
      rootRef.current?.focus({ preventScroll: true });
      if (reduced) {
        timers.current.push(setTimeout(finish, 950));
      } else {
        startMasterTimeline();
      }
    });

    // Safety failsafe so no visitor is ever stuck
    timers.current.push(setTimeout(finish, 7500));
  }, [clear, finish, startMasterTimeline]);

  useEffect(() => {
    if (pathname !== "/") shown = true;

    const frame =
      pathname === "/" && (!shown || pending)
        ? requestAnimationFrame(() => {
            if (!shown || pending) {
              pending = false;
              play();
            }
          })
        : 0;

    const replay = () => {
      if (pathname === "/") play();
      else {
        pending = true;
        router.push("/");
      }
    };

    const key = (e: KeyboardEvent) => {
      if (!playing.current) return;
      if (e.key === "Escape") {
        e.preventDefault();
        finish();
      }
      if (e.key === "Tab") {
        e.preventDefault();
        const controls = Array.from(document.querySelectorAll<HTMLButtonElement>(".first-frame button"));
        const idx = controls.indexOf(document.activeElement as HTMLButtonElement);
        controls[(idx + (e.shiftKey ? -1 : 1) + controls.length) % controls.length]?.focus();
      }
    };

    window.addEventListener("fv-replay-intro", replay);
    window.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(frame);
      clear();
      playing.current = false;
      unlock();
      window.removeEventListener("fv-replay-intro", replay);
      window.removeEventListener("keydown", key);
    };
  }, [pathname, router, play, clear, finish, unlock]);

  if (pathname !== "/" || !active) return null;

  return (
    <div
      ref={rootRef}
      className="first-frame p10-intro"
      data-stage={stage}
      role="dialog"
      tabIndex={-1}
      aria-modal="true"
      aria-label={`The First Frame — ${identity}`}
    >
      {/* Solid opaque backdrop keeps the preloaded homepage camera completely hidden until shutter wipe */}
      <div className="p10-bg" aria-hidden="true" />
      <div className="p10-grain" aria-hidden="true" />

      {/* Stage 1: Editorial colour-field opening cuts (0.00–0.65s) */}
      <div className="p10-cuts" aria-hidden="true">
        <div className="p10-cut p10-cut-1" />
        <div className="p10-cut p10-cut-2" />
        <div className="p10-cut p10-cut-3" />
        <div className="p10-cut p10-cut-4" />
      </div>

      {/* Stage 2: Creative rhythm kinetic words (0.65–1.50s) */}
      <div className="p10-beats" aria-hidden="true">
        <div className="p10-beat p10-beat-1">
          <span className="p10-beat-word">SEE.</span>
        </div>
        <div className="p10-beat p10-beat-2">
          <span className="p10-beat-word">THINK.</span>
        </div>
        <div className="p10-beat p10-beat-3">
          <span className="p10-beat-word">CREATE.</span>
        </div>
        <div className="p10-beat p10-beat-4">
          <span className="p10-beat-word">COMMUNICATE.</span>
        </div>
      </div>

      {/* Stage 3: Fragmented editorial frames converging into one story (1.50–2.40s) */}
      <div className="p10-converge" aria-hidden="true">
        <div className="p10-tile p10-tile-ivory" />
        <div className="p10-tile p10-tile-amber" />
        <div className="p10-tile p10-tile-olive" />
        <div className="p10-tile p10-tile-charcoal" />
        <div className="p10-echo-bar p10-echo-1" />
        <div className="p10-echo-bar p10-echo-2" />
        <div className="p10-echo-bar p10-echo-3" />
      </div>

      {/* Stage 4: Optical-center signature title reveal (2.40–3.65s) */}
      <div className="p10-signature" aria-hidden={stage === "reduced" || undefined}>
        <div className="p10-sig-mask">
          <span className="p10-name-first">{firstName}</span>
        </div>
        <div className="p10-sig-mask">
          <span className="p10-name-last">
            {lastName}
            <span className="p10-dot">.</span>
          </span>
        </div>
        <div className="p10-sig-rule" aria-hidden="true" />
        <div className="p10-sig-mask">
          <p className="p10-sig-role">Creative Strategy / Media / Storytelling</p>
        </div>
      </div>

      {/* Reduced-motion accessible static title */}
      {stage === "reduced" && (
        <div className="p10-reduced-title">
          <div className="p10-reduced-name">
            <span className="text-[#f1eee5]">{firstName}</span>
            <span className="text-[#e8a54b]">{lastName}.</span>
          </div>
          <p>Creative Strategy / Media / Storytelling</p>
        </div>
      )}

      {/* Stage 5: Split editorial shutter wipe into already-rendered homepage */}
      <div className="p10-shutter p10-shutter-top" aria-hidden="true" />
      <div className="p10-shutter p10-shutter-bottom" aria-hidden="true" />

      {/* Accessible controls */}
      <div className="p10-controls">
        <button
          type="button"
          className="p10-ctrl-reduce"
          onClick={() => {
            try {
              localStorage.setItem("fv-motion", "reduced");
            } catch {}
            document.documentElement.dataset.motion = "reduced";
            window.dispatchEvent(new Event("fv-motion-change"));
            finish();
          }}
        >
          Reduce motion
        </button>
        <button className="p10-ctrl-skip" type="button" aria-label="Skip intro" onClick={finish}>
          Skip intro ↗
        </button>
      </div>
    </div>
  );
}
