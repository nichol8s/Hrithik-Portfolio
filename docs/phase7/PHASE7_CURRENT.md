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
