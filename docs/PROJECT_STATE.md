# Hrithik Syam — Through the Lens (Phase 8)

**Current status: Phase 8 completed, visually reviewed and technically verified. Ready for design review.** Phase 7's portrait-led hero was rejected and is superseded; its historical notes remain below.

Production preview: **http://localhost:3001**, latest build `UX8C3z7aaXNtEQju7_7Jy`, running with `next start -p 3001`. Port 3000's old development server was stopped. No commit, push or deployment. No Git repository was present or initialized.

See [Phase 8 handoff](PHASE8_HANDOFF.md), [before/after and motion review](phase8/visual-review.html), [actual desktop intro](phase8/recordings/1440-intro.webm), [complete desktop traversal](phase8/recordings/1440-fresh-refresh-scroll-reverse.webm), [mobile traversal](phase8/recordings/390-fresh-refresh-scroll-reverse.webm), and [headed Chrome report](phase8/test-report/index.html).

## Diagnosis and resolution

The original GLB was intact. Phase 7 replaced the camera hero/intro, only activated the camera near its lens bridge, hid it completely in reduced motion, omitted craft/contact camera acts and disabled actor idle motion. The existing in-app browser was in Reduced Motion; fresh headed Chrome reported normal motion with no completion flags. Windows animation settings alone did not establish Chrome's preference. No recorded service workers were present.

Restored the original camera as the hero and actual animated intro. A 4.9-second assembly/focus/aperture/lens/name sequence starts after the first real rendered draw, then settles into the same hero. Fresh loads and refreshes replay, internal navigation does not unnecessarily replay, and stale storage completion flags are ignored. Full/reduced preferences, skip, replay, keyboard/focus cleanup, no-JS/WebGL fallbacks and lock fail-safes are verified. The pending startup frame is canceled on early skip to prevent an accidental restart.

One persistent adaptive-quality camera performs reversible power-on, optical About reveal, Meta Clutch disassembly, ZUNO internals/process, Work capture and contact reassembly. Actual camera transforms and assembly movement are recorded. The empty Lens Shift section is removed. The original transparent portrait appears only in About; hero, intro, contact and footer are portrait-free. Mobile framing, olive/charcoal/ivory art direction, real ZUNO logo, seven agency brands, published content, case studies, CV and social links are preserved.

Phase 7 backup: `backups/phase7-before-phase8.zip`. Prior Phase 6 archive and legacy controllers were inspected; no Phase 3–5 archives were available. Original GLB, editable Blender source, manifest, portrait, logo and CV hash checks are unchanged: [integrity evidence](phase8/asset-integrity.json). Asset paths and implementation details are in the handoff.

## Final validation

- Media synchronization, lint, typecheck and production build passed.
- **18/18 production regression tests passed in installed headed Chrome**, zero failures, flakes or skips.
- Actual fresh-load/refresh/forward/reverse desktop and mobile recordings, 84 final screenshots and recording-derived filmstrips were inspected. Full and reduced motion, explicit preference persistence, skip/replay, hero visibility, internal navigation, mobile layout, fallbacks and render suspension passed.
- Widths checked: 320, 375, 390, 430, 768, 1366, 1440 and 1920. Original model: 115,573 triangles / 59 meshes / 16 assemblies; one persistent canvas.
- No critical browser errors or failed local assets. One non-fatal Intel/ANGLE shader warning (X4122 precision / X4008 division) is retained in [the log](phase8/browser-log.json).
- Tested renderer: Intel Iris Xe ANGLE/D3D11. Physical mobile, Safari and RTX/FPS/thermal benchmarking were not measured. Cold model/GPU setup can precede the actual 4.9-second sequence. External link destinations are preserved; ongoing third-party uptime is not guaranteed.

---

# Historical Phase 7 state (superseded)

# Hrithik Syam — FRAME BY FRAME (Phase 7)

**Status: Phase 7 implemented, visually reviewed and technically verified. Ready for design review.**

Production preview: **http://localhost:3001**, left running with `next start -p 3001`. Final production build ID: `QnUDdZjOxGRxwbuOH2m1P`. No commit, push or deployment. The workspace has no Git repository; none was initialized.

See [the handoff](PHASE7_HANDOFF.md) and [the visual review gallery](phase7/visual-review.html) for assets, before/after screenshots, recordings, modified-file summary and actual validation evidence. The previous implementation was saved before major changes in `backups/phase6-before-phase7.zip`.

## Current art direction

A portrait-led black/ivory editorial portfolio, with restrained amber lighting and authentic ZUNO colour inside its chapter. Primary palette: `#090909`, `#141414`, `#1C1C1C`, `#F1EEE7`, `#A5A5A0`, `#E6A34F`. Space Grotesk and Inter are the two active font families; labels use Inter. The old floating information card, chapter rail, oversized camera in the hero, rectangular portrait framing, duplicated background name, dominant teal/olive and concept-art project placeholders are removed from the active compositions.

### The First Frame → The Creator

- Approximately 4.7-second GSAP opening: darkness/light, masked photographic subject, optical softness to focus, name masks, then the same portrait and title settling directly into the hero.
- One shared portrait image in `CreatorNarrative`, used across opening, hero and About. There is no second intro portrait or unrelated black cut.
- Fresh homepage loads and refreshes play. Only in-memory application navigation state suppresses unnecessary internal returns, including entry to the homepage from a directly loaded case study. No session/local intro-completion flags are used.
- Discreet Skip / Escape, footer Replay Experience, persistent explicit full/reduced preference (`fv-motion`), initial OS preference, 650ms reduced alternative, inert/focus/scroll cleanup, 6.5-second JS fail-safe and 7-second CSS fail-safe.
- No JavaScript: a noscript rule removes the intro immediately and leaves server-rendered content readable. No audio.

### Shared About and The Lens Shift

The portrait moves into a monochrome ivory editorial composition with “More than / what meets / the lens.”, a fine amber line, identity caption, real biography, creative pillars and philosophy. Portrait motion is reversible. Hero support recedes during the handoff; About type waits until the face is clear.

The Lens Shift connects the person to professional practice. A single lazy-loaded camera turns frontal, separates mechanical elements subtly, pushes into the lens and reveals the ivory experience archive through a controlled optical opening. It stays invisible behind reading sections and contact. The Blender GLB remains unchanged; runtime materials use black metal, optical glass and warm/neutral highlights. One WebGL canvas, adaptive DPR, 128px static environment and no offstage rendering after settling.

### Remaining chapters

- Minimal personal wordmark/nav with About, Experience, Work, ZUNO and Contact; Published accessible through Work and mobile navigation.
- Meta Clutch: curated archive with all seven associated brands and exact relationship/output distinctions.
- ZUNO: original supplied logo, services/process and KEALPS campaign content retained.
- Selected work: text-led editorial rows where actual media is unavailable; independent/academic labels and all existing case-study routes retained.
- Published work: exact original Pune Mirror URLs and institutional bylines retained.
- Capabilities, education, languages and interests retained in restrained editorial layouts and native details controls.
- Contact/footer: no portrait or camera. “Let’s make / something meaningful.”, real email, Instagram, LinkedIn, View CV and Download CV; small typographic signature and footer replay.

## Portrait workflow and integrity

Original `hrithik-main.jpeg` remains unchanged. `hrithik-original.jpg` is an identical archival copy.

- `public/media/portrait/hrithik-cutout.png` — 1231 × 920 RGBA master, 1,083,448 bytes.
- `public/media/portrait/hrithik-cutout.webp` — optimized RGBA colour, 179,484 bytes.
- `public/media/portrait/hrithik-cutout-mono.webp` — photograph-derived monochrome, 156,238 bytes.
- `scripts/matte-portrait.py` / `scripts/portrait-requirements.txt` — reproducible local rembg human segmentation, bounded closed-form matting and edge colour decontamination, inside ignored `.venv-matting`.
- `docs/phase7/portrait-matting-review.jpg` — inspected against black, grey and amber. White background between curls was refined rather than accepted as a halo.
- `docs/phase7/portrait-validation.json` — real alpha channels (0–255) verified.
- `docs/phase7/asset-integrity.json` — original portrait, ZUNO logo, CV and GLB match the pre-overhaul backup byte for byte.

The website uses the optimized alpha WebP directly. Monochrome is applied to that shared subject during scrolling, avoiding duplicate image loading. There is no generated replacement face or CSS-faked transparency.

## Diagnosis and visual refinement

The original composition treated camera, portrait, background name and foreground information card as competing protagonists. Independent intro/hero/About portraits prevented a continuous transition. The baseline development intro also stalled on its beam until skipped: its module flag was marked on effect start while Strict Mode cleanup cleared timers before the second effect returned early. The new controller marks completion after finishing, schedules cleanly through effect cleanup and does not trust stale persisted completion state.

Actual screenshot and recording review prompted several corrections: background gaps around curls, excess mobile hero space, tablet facial crop, fixed-header stacking, text crossing the moving face, optical-reveal stacking and lens alignment. Those refinements are reflected in the final captures and recording filmstrips.

## Validation — completed against production preview

| Check | Actual result |
| --- | --- |
| `npm run media:sync` | Passed |
| `npm run lint` | Passed, no warnings |
| `npm run typecheck` | Passed |
| `npm run build` | Passed; homepage and five case studies generated |
| `npm run test:e2e` | **14 passed (1.8m)** |
| Normal production console/local assets | No console errors or broken local assets |
| Original portrait/logo/CV/GLB integrity | All match backup |

Playwright coverage: fresh load/refresh, visible shared hero, skip/Escape/replay, repeated replay and lock cleanup, OS/explicit reduced/full motion persistence, hero → About and reverse motion, mobile face bounds/overflow at 320/375/390/430/768 widths, navigation and all five case studies, seven brands, exact article hrefs, social/email destinations, actual CV popup/download, single WebGL canvas and offstage draw-call pause, context loss and creation-failure fallback, and no-JavaScript readability.

Visual review: 81 screenshots in `docs/phase7/after/`. Required sets at 1920×1080, 1440×900, 1366×768, 768×1024 and 390×844 include four timed opening stages and final hero/chapters. Additional 320/375/430 captures are present. Desktop/mobile opening and forward/reverse hero/About recordings and a Lens Shift recording were captured and sampled as filmstrips for inspection. Earlier iteration diagnostics are separate from final gallery evidence.

## Remaining limits

No known blocking application issue remains from this phase. Physical phone/Safari checks and hardware GPU frame-rate benchmarks are unmeasured; browser verification used desktop Chrome/SwiftShader. One earlier concurrent software screenshot run emitted GPU ReadPixels stall warnings, without application exceptions; the latest motion log is clear. Real client project imagery is still unavailable and intentionally represented with text-led layouts. External publication availability was not revalidated; exact existing URLs/bylines are preserved. Pre-existing CV chronology discrepancies remain documented rather than guessed.

---

# Archived Phase 6 / 6.1 state

The following is historical context, superseded by Phase 7 above.

# Hrithik Syam — FRAME BY FRAME (Phase 6)

Phase 6 replaces the visually rejected Phase 5 layout with **FRAME BY FRAME** — an expressive, film-poster-grade creative direction reconstructed across every chapter while preserving all verified content, routes, Blender cinema camera GLB, and real supplied JPEG assets.

## Typography & Colour System
- **Display:** `Space Grotesk` (`400`–`700`, `next/font/google`)
- **Body:** `Inter` (variable, `next/font/google`)
- **Restrained Labels / Timecodes:** `IBM Plex Mono` (`400`, `500`)
- **Palette:** Deep studio black `#10120F`, dark olive `#242C20`, rich olive `#414D32`, warm photographic ivory `#F2EEE5`, cinema amber `#F4A340`, burnt orange `#E5683E`, muted cinematic blue `#427F9D`, electric cyan `#64D6D2`, film red `#D94A42`, and original ZUNO lime `#BFFF2E` (reserved strictly inside ZUNO).

## Root Intro Bug Diagnosed & Fixed
1. Previous `IntroSequence.tsx` skipped silently whenever `window.location.hash` was non-empty — including `/#hero`, the Header's own Home link.
2. Initial SSR state was `"done"` followed by a `40ms` timer to mount the overlay, causing a hero flash.
3. Under `prefers-reduced-motion: reduce`, it returned `null` with no shortened accessible option.

**Phase 6 (`THE FIRST EXPOSURE`):** Starts directly on `"beam"` on fresh loads & refreshes on `/` (including `/#hero`), skips only on internal SPA returns via module flag (never `localStorage`/`sessionStorage`), rotates a true 8-blade mechanical SVG iris (`transform-box: view-box; transform-origin: 200px 200px`), reveals `hrithik-main.jpeg`, animates masked `Hrithik Syam / Frame by Frame` typography, provides `Skip intro`, `Escape`, hero-floor `Replay intro`, reduced-motion shortened card with `"Play full intro"`, and a `5.2s` failsafe.

## Core Architecture & Chapters
- **Persistent Camera Actor:** `CinematicDirector.tsx`, `CameraStageScene.tsx`, `CameraActor.tsx`, `SceneTimeline.ts`, `CinemaCamera.tsx` (preserved Blender 5.3.1 GLB: `5,068,456` B, `115,573` tris, `59` meshes, `16` assemblies). Fixed stacking context (`main` has no `z-index` trap; `.actor-stage` renders cleanly at `z-index: 6` above studio washes and beneath foreground copy/`z-index: 20` opaque reading acts).
- **Opening → Hero Poster (`Hero.tsx`):** 3-protagonist film poster (colossal `HRITHIK / SYAM` background typography, substantial top-right `hrithik-main.jpeg` gazing left toward the camera, foreground-left gleaming cyan/amber 3D cinema camera).
- **Hero → About (`LensBridge.tsx`):** Scroll-synchronized frontal lens approach + concentric optical rings + circular portrait iris expansion.
- **Act II — About (`About.tsx`):** Warm ivory documentary plate with scroll parallax, digestible story beats, colour-coded `Creativity / Communication / Business` axis, 4-step philosophy reel.
- **Act III — Meta Clutch (`Experience.tsx`):** Unobstructed left stage with exploding 16-assembly camera (snaps cleanly on re-entry from offstage), interactive 7-brand showcase with dynamic accent wash & camera rim lighting, Dainese output (`10 reels`, `25 posts`, `30 stories`).
- **Act IV — ZUNO (`ZunoProcess.tsx`):** Incoming lime signal waveform converging on original unedited `zuno-logo.jpeg` + broadcast arcs, interactive 4-stage `UNDERSTAND → PLAN → CREATE → COMMUNICATE` journey, services ribbon, KEALPS Christmas showcase.
- **Act V — Selected Work (`SelectedWork.tsx`):** Editing-room horizontal filmstrip reel (desktop prev/next + vertical mobile stack) with custom abstract concept artwork clearly labeled as conceptual (no invented deliverables).
- **Act VI — Published Work (`PublishedWork.tsx`):** Warm ivory journalism spread preserving exact Pune Mirror URLs, dates, and `PuneMirror Bureau` bylines.
- **Act VII — Capabilities (`CreativeControlRoom.tsx`):** Interactive colour-field discipline studio (zero fake percentages), Amrita education (`2029`), Beyond the Brief grid.
- **Act VIII — Final Frame (`Contact.tsx`):** Reassembled 3D camera actor beside alternate vertical cropped portrait, `Let's make something worth remembering.`, unbroken `hrithiksyam2004@gmail.com ↗`, `Replay experience`, shutter-blade closing strip.
- **Navigation (`Header.tsx`):** Floating translucent studio pill with geometric `hs.` aperture mark, amber `Contact ↗` pill CTA, desktop vertical chapter rail with translucent backing, and solid mobile menu drawer.

## Client Assets (Integrated)
- `public/media/portrait/hrithik-main.jpeg` (`1534×1025`, `3:2`) — real portrait preserved unaltered across intro, hero, lens bridge, About, and closing Contact.
- `public/media/brands/zuno-logo.jpeg` (`1600×1157`) — original logo preserved uncropped and unrecoloured on radial charcoal `#1B1E21 → #101214`.

## Validation & Limitations
- `npm run media:sync`, `npm run lint`, `npm run typecheck`, `npm run build` passed (0 errors, 0 warnings).
- Headless Chrome CDP verified intro stages, `/#hero` hash playback, `ScrollReveal` visibility (`publishedVisible: ["1","1","1"]`), 3D camera actor visibility across Hero, Lens Bridge, Meta Clutch & Contact, all 9 viewports (`320×568`–`1920×1080`, zero horizontal overflow), all images decoded, email/external links, case-study route, zero console errors & zero network failures.
- **No `.git` repository** exists; nothing was initialized, committed, pushed, or deployed.
- Hardware GPU / physical mobile frame-rate benchmarks remain unmeasured (headless Chrome uses SwiftShader software WebGL).

## Phase 6.1 — Social Profiles, CV Integration & Contact Polish
- **Centralized contact & social config (`data/profile.ts`):**
  - Instagram: `https://www.instagram.com/hrithik_syam/`
  - LinkedIn: `https://www.linkedin.com/in/hrithik-syam-b3547627b/`
  - Email: `hrithiksyam2004@gmail.com`
  - CV PDF: `/documents/hrithik-syam-cv.pdf` (downloads as `Hrithik-Syam-CV.pdf`)
  - Phone number (present on supplied CV) intentionally omitted from website UI pending explicit approval.
- **Official CV asset:** Copied from `C:\collegeproject\Hrithik syam CV (2).pdf` to `public/documents/hrithik-syam-cv.pdf` (`239,285` B, HTTP `200`, `application/pdf`, tracked by `npm run media:sync` in `data/client-assets.ts`).
- **Social links (`components/ui/SocialIcons.tsx`):** Integrated consistently across desktop floating pill header, mobile drawer, Hero utility bar, About, Credentials (`CvFeature.tsx`), Final Contact (`Contact.tsx`), and Footer.
- **Cinematic CV spread (`components/ui/CvFeature.tsx`):** Real live first-page PDF preview on desktop (`>=768px`) with subtle 3D perspective & hover lift, crisp mobile credential card fallback on phones (`<768px`), plus `View CV` and `Download CV` actions.
- **CV content reconciliation:** Added `Languages` (`English`, `Hindi`, `Malayalam`), Amrita Honours/Minor detail + University of Calicut B.Com (flagging date conflicts for confirmation), CV coursework/concepts (`Planned Obsolescence`, `Event Promotion & Communication`, `Royal Enfield` concept, `Throttle Heat` concept) clearly separated from commercial work, and additional verified CV skills.
- **Mobile Contact polish:** Frosted studio card backdrop on `.contact-p6-copy` ensures crisp email/social/CV legibility over the camera silhouette on phones.

## Phase 9 — The Director's Cut
- **Homepage camera 100% preserved:** Baseline captured (`position: [2.2149, 0.0160, 0]`, `scale: 1.1483455`, `explode: 0`, `aperture: 1`, `triangles: 115573`, `calls: 59`) and matched exactly after Phase 9 (`position: [2.2130, 0.0083, 0]`, `scale: 1.1483455`, `explode: 0`, `aperture: 1`, `triangles: 115573`, `calls: 59`; micro-delta from idle/pointer motion only).
- **Camera flashing bug fixed (`CinematicDirector.tsx`, `CameraStageScene.tsx`, `CameraActor.tsx`, `directors-cut.css`):**
  - Removed lagged `0.2s` CSS opacity transition on `.camera-narrative-stage` (`transition: none !important`).
  - Added `onRenderedAct` frame-paint handshake so opacity stays `0` while R3F renders the first frame of a new `act` (eliminating stale-framebuffer flashes across About/Craft/ZUNO/Work/Contact).
  - Replaced hard `p > 0.9` cliff in `focus → about` with smooth `smoothstep(p, 0.74, 0.96)` fade and removed React `setVisible` scroll re-renders.
- **Broken accordion / click-swallowing bug fixed:** Root cause was the fixed full-screen `<canvas>` inside `.camera-narrative-stage` (`z-index: 60`) overriding `pointer-events: none` and swallowing real mouse clicks (`elementFromPoint` returned `"CANVAS"`). Fixed via `pointer-events: none !important` on `.camera-narrative-stage, .camera-narrative-stage *` and inline `style={{ pointerEvents: "none" }}` on `<Canvas>` + `gl.domElement`. Rebuilt Creative Language with accessible semantic `<button aria-expanded aria-controls>` accordions, smooth grid-row reveal, rotating `+`→`×`, keyboard support, and verified skill descriptions.
- **Internal development notes removed from public UI:** Removed `(previously listed as ...)`, `(per CV)`, `Listed on supplied CV`, and defensive `individual authorship not claimed` phrasing from visible copy. Private education discrepancy remains tracked here: Amrita brief lists `B.Com + B.A. Mass Media Communication` (expected `2029`) while supplied CV lists `B.A. (Hons) with Research — Mass Communication` (`2024 – Present`) and `University of Calicut` `Bachelor of Commerce` (`2022 – 2025 (or Expected 2025)`).
- **Director's Cut visual polish:** Added travelling amber barrel sweep + restrained anamorphic streak + exposure metadata in intro; optical corner ticks, vertical rule, `01 / 07` index, and subtle pointer parallax in Hero; `02` numeral + `PERSPECTIVE` ghost typography behind the transparent portrait cutout in About; `Published` link + amber iris mark in Header; enlarged closing camera inside amber optical ring + `Copy email` button with `"Copied"` feedback in Contact; `HRITHIK SYAM / FRAME BY FRAME.` title-card footer with glowing aperture line.
- **Validation:** `npm run lint`, `npm run typecheck`, `npm run build` exited `0`; **28 / 28 headed Chromium Playwright tests passed** (`tests/phase8.spec.ts` 14/14, `tests/phase8-runtime.spec.ts` 4/4, `tests/phase9.spec.ts` 10/10); zero console errors and zero failed local requests. No commit, push, or deploy performed.

## Phase 10 — The First Frame
- **Complete intro replacement (`components/cinematic/IntroSequence.tsx`, `app/first-frame.css`, `app/layout.tsx`):** Replaced the previous camera-based opening with a pure GSAP `4.7s` editorial title sequence (zero 3D camera, zero lens zoom, zero aperture rings, zero portrait, zero HUD/metadata, zero loading spinner):
  - `0.00–0.65s` **Opening cut (`cut`):** editorial colour fields (ivory `#f1eee5`, amber `#e8a54b`, olive `#3d4832`, charcoal `#1b1f18`).
  - `0.65–1.50s` **Creative rhythm (`rhythm`):** kinetic masked words `SEE.`, `THINK.`, `CREATE.`, `COMMUNICATE.`.
  - `1.50–2.40s` **Convergence (`converge`):** layered rectangular tiles and hairline echo bars lock into a single stage.
  - `2.40–3.65s` **Signature reveal (`signature`):** optical-center `HRITHIK` (ivory `#f1eee5`) / `SYAM.` (amber `#e8a54b`) + `CREATIVE STRATEGY / MEDIA / STORYTELLING`.
  - `3.65–4.70s` **Shutter reveal (`reveal`):** split top/bottom editorial shutter wipe revealing the preloaded, already-rendered homepage camera seamlessly.
- **Stacking & camera decoupling (`app/first-frame.css`, `components/cinematic/CinematicDirector.tsx`):** Decoupled the intro from the camera `act` so the homepage camera preloads and stays settled underneath the opaque overlay; enforced `html[data-intro] .first-frame.p10-intro { z-index: 240 !important; }` and `visibility: hidden !important` on `.creator-name` and `.frame-header` while `html[data-intro]` is active to prevent z-index bleed.
- **Preservation & playback:** Homepage 3D camera geometry, materials, lighting, scale (`1.1483455210864086`), position, `explode: 0`, `aperture: 1`, `triangles: 115573`, `calls: 59`, idle animation, scroll choreography, `onRenderedAct` frame-paint handshake, About portrait, working accordions, navigation, ZUNO branding, published articles, CV PDF, and social links are preserved unchanged. Fresh loads, refreshes, and hash entries auto-play while ignoring stale storage flags; internal SPA returns do not replay; `Skip intro`, `Escape`, `Reduce motion`, `Tab` trap, focus restore, and `7.5s` failsafe remain active.
- **Mobile ambient-light seam fix (`app/directors-cut.css`):** Widened `.dc-ambient-warm` (`left: -20%; width: 140vw; height: 60vh;`) on `<768px` to remove the faint vertical mobile ambient seam behind the Hero camera without altering the camera itself.
- **Validation:** `npm run lint`, `npm run typecheck`, `npm run build` exited `0`; **37 / 37 headed Chromium Playwright tests passed** (`tests/phase10.spec.ts` 9/9 after waiting on `html[data-intro="full"]` for header visibility, `tests/phase8-runtime.spec.ts` 4/4, `tests/phase8.spec.ts` 14/14, `tests/phase9.spec.ts` 10/10). Full desktop & mobile intro recordings (`phase10-desktop-intro.webm`, `phase10-mobile-intro.webm`), frame captures, and 8-viewport checks (`320`–`1920`) passed. Live preview runs on `http://localhost:3001`.
- **Known minor notes:** During the brief `0.21s` bright-ivory `THINK.` cut, the light-text `REDUCE MOTION` / `SKIP INTRO` controls have lower contrast despite `text-shadow`. Physical mobile GPU FPS benchmarks remain unmeasured. Private education-date discrepancy remains tracked above. No `.git` repository exists; nothing committed, pushed, or deployed.

## Phase 10.1 — Remove CMA Shyam Sunder
- Removed **CMA Shyam Sunder** and its specific focus items (`Promotional advertising creatives`, `Digital banners`, `Campaign material`) from `data/experience.ts` (`meta.brandDetails` and `meta.brands` now list **6** brands indexed `01`–`06`: BMC India, Dainese India, Orion Motors, Moto Madness, AGV, Reise Moto).
- Removed `cma-shyam-sunder` from `scripts/sync-media.mjs`, regenerated `data/client-assets.ts` via `npm run media:sync`, deleted the empty `public/media/projects/meta-clutch/cma-shyam-sunder/` folder, and removed references from `ASSET_UPLOAD_GUIDE.md` and `docs/ASSET_CHECKLIST.md`.
- Verified `public/documents/hrithik-syam-cv.pdf` visually (both pages) — it does **not** contain CMA Shyam Sunder and was left untouched.
- Updated `tests/phase8.spec.ts` and `tests/phase8-runtime.spec.ts` to expect 6 brands (no weakened assertions) and added a dedicated Phase 10.1 check in `tests/phase10.spec.ts` covering homepage accordions, `/work/meta-clutch`, and mobile layout.
- Validation: `npm run media:sync`, `npm run lint`, `npm run typecheck`, `npm run build` exited `0`; **38 / 38** headed Chromium Playwright tests passed (`tests/phase10.spec.ts` 10/10, `tests/phase8-runtime.spec.ts` 4/4, `tests/phase8.spec.ts` 14/14, `tests/phase9.spec.ts` 10/10). Visually verified 6-brand accordion (`01`–`06`), even 3×2 grid on `/work/meta-clutch`, and mobile `#craft` layout with zero orphan cards or gaps. Preview live on `http://localhost:3001`.

## Phase 11 — Desktop Intro Alignment Fix
- **Root cause:** Under reduced motion (`stage === "reduced"`), the hidden `.p10-signature` (`visibility: hidden`, `337px` tall) remained in normal grid flow inside `.p10-intro` (`display: grid; place-items: center`), occupying row 1 (`76px–412px`) and pushing `.p10-reduced-title` down into row 2 (`564px–824px`, `+244px` below center on `1440×900`). Simultaneously, `.p10-cut-3` (olive-green strip `#3d4832`) and `.p10-cut-4` (charcoal/amber frame) lacked hidden initial CSS states, leaving both visible behind the displaced title whenever GSAP did not run.
- **Fix (`app/first-frame.css`, `components/cinematic/IntroSequence.tsx`):**
  - Added explicit `grid-template-rows: minmax(0, 1fr); grid-template-columns: minmax(0, 1fr);` on `.p10-intro` and `grid-area: 1 / 1` on `.p10-signature` and `.p10-reduced-title`.
  - Hid `.p10-cuts`, `.p10-beats`, `.p10-converge`, `.p10-signature`, and `.p10-shutter` under `.p10-intro[data-stage="reduced"]` (`display: none`) and centered `.p10-reduced-title` as a flex column.
  - Set `.p10-cut-3` and `.p10-cut-4` default CSS to `visibility: hidden; opacity: 0;` (avoiding a CSS `transform` vs GSAP `xPercent` collision caught during screenshot verification) with explicit GSAP `.set()` show/hide calls and `.set(q(".p10-cuts"), { visibility: "hidden", opacity: 0 }, 0.8)`.
  - Preserved the mobile intro, 3D camera, hero section, palette, typography, and content unchanged.
- **Validation:** `npm run lint`, `npm run typecheck`, `npm run build` exited `0`; **45 / 45** headed Chromium Playwright tests passed (`tests/phase10.spec.ts` 17/17 including 7 new Phase 11 reduced-motion alignment tests + `cutsVis`/`cut3Vis` full-motion checks). Visually verified before/after screenshots across `1280×720`, `1366×768`, `1440×900`, `1920×1080`, `2560×1440`, `390×844`, and `430×932` in both Chromium and Microsoft Edge (Firefox not installed locally); `dy: 0` everywhere, `dx: -5` solely from the `10px` `scrollbar-gutter: stable` track on desktop. Local preview running at `http://localhost:3001`; nothing pushed or deployed.

## Phase 11.1 — Portfolio Content Removal
- **Dainese India output statistics removed:** Removed `metrics` (`Selected project output`, `10 reels / 25 posts / 30 stories`), `meta.contribution`, and the `.archive-output` rendering blocks from `data/experience.ts`, `components/sections/Experience.tsx`, and `app/work/[slug]/page.tsx`, while preserving the Dainese India heading, accordion toggle, and all 4 focus descriptions.
- **Shot in Reality removed:** Removed the `Shot in Reality` entry from `data/projects.ts` (`experiments` now renders 2 projects numbered `01` and `02`: `Automotive Creative Explorations`, `Academic Media Productions`; 4 total `/work/` routes), cleaned `data/media.ts`, `app/work/[slug]/page.tsx`, `scripts/sync-media.mjs`, regenerated `data/client-assets.ts` via `npm run media:sync`, removed empty folders `public/media/shot-in-reality/` and `public/media/projects/shot-in-reality/`, and updated `ASSET_UPLOAD_GUIDE.md` and `docs/ASSET_CHECKLIST.md`. `/work/shot-in-reality` now returns HTTP `404`.
- **Tests updated:** Updated `tests/phase8.spec.ts` (`/work/` route count `4`) and added a Phase 11.1 test in `tests/phase10.spec.ts` covering Dainese accordion/stats removal, `01`–`02` numbering, `404` on `/work/shot-in-reality`, `/work/meta-clutch`, mobile layout, and continued absence of CMA Shyam Sunder.
- **Validation:** `npm run media:sync`, `npm run lint`, `npm run typecheck`, `npm run build` exited `0` (`8/8` static/SSG routes); **46 / 46** headed Chromium Playwright tests passed (`tests/phase10.spec.ts` 18/18, `tests/phase8-runtime.spec.ts` 4/4, `tests/phase8.spec.ts` 14/14, `tests/phase9.spec.ts` 10/10). Visually verified desktop and mobile Dainese India and Explore Work (`01`–`02`). Preview live on `http://localhost:3001`; nothing committed, pushed, or deployed.
