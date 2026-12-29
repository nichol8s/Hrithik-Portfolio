# Phase 7 — FRAME BY FRAME

Production preview: **http://localhost:3001**. This is the rebuilt production application, served with `next start -p 3001`. The server is left running. No Git repository was present; no repository was initialized and nothing was committed, pushed or deployed.

## Review the design

Open [the visual review gallery](phase7/visual-review.html) for before/after comparisons, all five required viewport sets, portrait edge review, and playable recordings.

| Evidence | Location |
| --- | --- |
| Baseline intro, hero, About, contact | [Before captures](phase7/before/) |
| Final desktop 1440 × 900 hero | [Hero](phase7/after/1440x900-hero.jpg) |
| Final desktop About | [About](phase7/after/1440x900-about.jpg) |
| Final mobile 390 × 844 hero | [Mobile hero](phase7/after/390x844-hero.jpg) |
| Final mobile About | [Mobile About](phase7/after/390x844-about.jpg) |
| Final contact | [Contact](phase7/after/1440x900-contact.jpg) |
| Desktop opening | [Recording](phase7/recordings/1440-intro-and-sections.webm) |
| Mobile opening | [Recording](phase7/recordings/390-intro-and-sections.webm) |
| Desktop hero → About → hero | [Recording](phase7/recordings/1440-hero-about-transition.webm) |
| Mobile hero → About → hero | [Recording](phase7/recordings/390-hero-about-transition.webm) |
| Lens Shift optical traversal | [Recording](phase7/recordings/lens-shift.webm) |
| Sampled desktop motion review | [Filmstrip](phase7/motion-review/1440-final-recording-review.jpg) |
| Sampled mobile motion review | [Filmstrip](phase7/motion-review/390-final-recording-review.jpg) |
| Browser console capture | [Log](phase7/browser-log.json) |
| Automated regression report | [Playwright HTML report](phase7/test-report/index.html) |

The five main viewport sets are **1920 × 1080, 1440 × 900, 1366 × 768, 768 × 1024 and 390 × 844**. Each has intro captures at approximately 0.5, 1.5, 2.5 and 3.5 seconds plus final hero, About, Experience, ZUNO, Work, Published, Capabilities and Contact screenshots. Additional 320, 375 and 430 × 844 hero/About/contact captures are included. Filenames use `WIDTHxHEIGHT-SECTION.jpg` inside `docs/phase7/after/`.

Recordings include initial browser navigation, so their elapsed timestamps begin before the intro timeline. They are real production-browser captures, without audio.

## What changed

- Replaced the separate iris intro and crowded poster hero with one actual photographic subject and one title. The approximately 4.7-second GSAP opening reveals the subject with light, resolves focus, introduces the name and settles those same DOM elements into the hero.
- Genuine transparent portrait, natural photographic colour, directional amber/black lighting, no rectangular photo box, duplicate background name, glass information card, HUD or chapter rail.
- Shared portrait moves into a monochrome editorial About composition. The biography, creative pillars and philosophy remain readable. Type waits until the moving face is clear; hero copy recedes during the handoff.
- Single camera appears deliberately in **The Lens Shift**, between the person and professional practice. It turns frontal before the optical push, briefly separates mechanics and reveals the ivory archive through the lens. It stays out of reading sections and contact.
- Minimal personal navigation; dedicated mobile art direction; black/ivory/amber palette; two font families, Space Grotesk and Inter.
- Professional experience becomes a seven-brand editorial archive. Selected work uses honest text-led rows where actual project media is absent. All five case-study routes, ZUNO/KEALPS, biography, skills, education, interests and exact Pune Mirror destinations are retained.
- Authentic ZUNO logo remains unaltered. Contact and footer are typography-led with no portrait. Email, Instagram, LinkedIn and CV view/download destinations remain intact.
- Footer offers discreet replay and a persistent full/reduced-motion preference. OS preference is respected initially. Fresh home loads/refreshes play; internal returns from case studies do not. Skip, Escape, focus/scroll restoration, timer cleanup and a fail-safe are implemented. Without JavaScript the intro is immediately hidden.

## Portrait assets and reproducibility

| Asset | Path |
| --- | --- |
| Supplied photograph, unchanged | `public/media/portrait/hrithik-main.jpeg` |
| Original archival copy, identical bytes | `public/media/portrait/hrithik-original.jpg` |
| Transparent PNG master | `public/media/portrait/hrithik-cutout.png` |
| Optimized transparent colour WebP, about 179 KB | `public/media/portrait/hrithik-cutout.webp` |
| Derived monochrome WebP, about 156 KB | `public/media/portrait/hrithik-cutout-mono.webp` |
| Black/grey/amber edge inspection | [Matting review](phase7/portrait-matting-review.jpg) |
| Local build script | `scripts/matte-portrait.py` |
| Pinned Python requirements | `scripts/portrait-requirements.txt` |

The local workflow uses rembg's U2Net human segmentation model, a bounded closed-form alpha matte, white-background trimap refinement around curls, and foreground colour estimation for edge decontamination. It preserves original opaque facial/clothing RGB and does not generate or reconstruct a replacement face. The sparse solve is limited to a 1000-pixel working image for laptop memory. The full-resolution colour photograph supplies the final subject.

Reproduce in the isolated environment:

```powershell
py -3.12 -m venv .venv-matting
.venv-matting/Scripts/python.exe -m pip install -r scripts/portrait-requirements.txt
.venv-matting/Scripts/python.exe scripts/matte-portrait.py
npm run media:sync
```

The model downloads on first use. The site uses the optimized colour alpha WebP directly; the shared subject grades to monochrome during scroll, avoiding a second portrait image request. The separate mono asset remains available as a deliverable.

[Integrity verification](phase7/asset-integrity.json) confirms the supplied portrait, ZUNO logo, CV and Blender GLB match the pre-overhaul backup byte for byte. Backup: `backups/phase6-before-phase7.zip`.

## Main source files

- `app/layout.tsx`, `app/page.tsx`, `app/frame-by-frame.css`, `app/work/[slug]/page.tsx`.
- `components/cinematic/IntroSequence.tsx`, new `CreatorNarrative.tsx` and `EditorialMotion.tsx`.
- `CinematicDirector.tsx`, `CameraStageScene.tsx`, `CameraActor.tsx`, `SceneTimeline.ts`, `CinemaCamera.tsx`.
- Hero, About, LensBridge, Experience, SelectedWork, PublishedWork, CreativeControlRoom and Contact section components.
- Header/Footer, new `components/ui/MotionPreference.tsx`.
- `data/media.ts`, generated `data/client-assets.ts`, `scripts/sync-media.mjs`.
- `package.json` / lockfile, `playwright.config.ts`, `tests/phase7.spec.ts`, `tests/phase7-runtime.spec.ts`.
- Portrait processing, capture/gallery scripts, visual assets and documentation.

The Blender model, professional project data, article data, CV and original logo were preserved.

## Validation

- Media synchronization: passed.
- Lint: passed, no warnings.
- Typecheck: passed.
- Production build: passed; homepage and all five case studies generated.
- Production Playwright suite: **14 passed (1.8m)** against the final running production build.
- Actual browser screenshots and sampled recording frames were inspected, then refined. Corrections included curly-hair background gaps, mobile portrait scale, tablet face clearance, navigation stacking, text crossing the moving face, optical reveal stacking and frontal lens alignment.
- Normal production browsing: no console errors or broken local assets. The latest motion capture log has no warnings/errors. One earlier concurrent software-rendered screenshot pass emitted GPU `ReadPixels` stall warnings; these did not represent an application exception.
- Regression coverage includes fresh load and refresh, skip/replay/Escape, focus and scroll unlock, repeated replay, one WebGL canvas, offstage draw-call pause, context-loss and creation-failure fallbacks, full/reduced preference persistence and OS override, forward/reverse shared motion, seven brands, navigation, social/email destinations, CV view/download, all case-study routes, exact article URLs, mobile face bounds and overflow, and no-JavaScript readability.

## Practical limits

Physical phone/Safari testing and hardware GPU frame-rate benchmarks have not been performed. Browser testing used desktop Chrome with SwiftShader software WebGL. Actual client project imagery remains unavailable, so those projects intentionally use text-led presentation rather than fabricated artwork. Article destinations and bylines are preserved from the existing verified data; external publication availability was not revalidated in this phase. Pre-existing CV chronology discrepancies remain documented rather than guessed.
