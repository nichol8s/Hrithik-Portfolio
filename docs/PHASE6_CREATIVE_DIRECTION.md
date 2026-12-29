# PHASE 6 — FRAME BY FRAME
## Creative Direction & Motion Storyboard

**Identity:** Hrithik Syam — *See differently. Think creatively. Communicate meaningfully.*
**Master Narrative:** `LIGHT → LENS → HUMAN PERSPECTIVE → CREATIVE PROCESS → BRAND → MEDIA OUTPUT → COMMUNICATION`

---

### 1. Phase 5 Diagnosis & Root Intro Bug
- **Why Phase 5 failed visually:** Generic fixed corporate header, predictable left-text/right-camera hero with a tiny `186px` portrait thumbnail, camera vanishing across 60% of the page or sitting behind low-opacity dark sections, static 2-column resume About section, flat muted olive/beige colour monotony, static ZUNO logo beside text, empty dark title-only project rectangles, and spreadsheet-like capability rows.
- **Why the previous intro was reported as not playing:**
  1. `IntroSequence.tsx` checked `window.location.pathname === "/" && !window.location.hash` — navigating to `/#hero` (the Header's own Home link!) or refreshing with any hash silently skipped the intro.
  2. Initial SSR/client state was `"done"` (`return null`) followed by a `40ms` timer to mount `.first-frame`, causing a brief un-covered flash of the Hero before the overlay popped in.
  3. Under `prefers-reduced-motion: reduce`, it returned `null` with no shortened accessible alternative.

### 2. Typography & Colour System
- **Display:** `Space Grotesk` (`400`–`700`, tight `-0.045em` display tracking) — bold contemporary studio voice.
- **Body:** `Inter` (variable) — crisp reading clarity.
- **Accents / Timecodes:** `IBM Plex Mono` (`400`, `500`, used sparingly for frame indices & metadata).
- **Palette:**
  - Deep studio black `#10120F`, Dark olive `#242C20`, Rich olive `#414D32`
  - Warm photographic ivory `#F2EEE5`
  - Cinema amber `#F4A340`, Burnt orange `#E5683E`, Muted cinematic blue `#427F9D`, Electric cyan `#64D6D2`, Film red `#D94A42`
  - ZUNO original lime `#BFFF2E` (strictly reserved inside the ZUNO chapter and case study)

### 3. Eight-Chapter Storyboard & Camera Choreography
One persistent WebGL `<Canvas>` (`CinematicDirector.tsx` + `CameraActor.tsx` + `SceneTimeline.ts`) using the preserved Blender 5.3.1 GLB (`5,068,456` B, `115,573` tris, `59` meshes, `16` named assemblies):

| Chapter | Environment | Camera Actor State | Motion Language |
| --- | --- | --- | --- |
| **Opening — The First Exposure** | `#050605` → `#F4A340` / `#64D6D2` | Animated optical lens blades & reflections | Beam → Lens alignment → Aperture iris → Hrithik portrait glimpse → Kinetic `HRITHIK / SYAM / FRAME BY FRAME` → seamless handoff to Hero (4.4s) |
| **Act I — Hero Poster** | `#10120F` + `#242C20` studio wash | Lower-left hero plane, warm amber key + cyan coating fill, pointer tilt | 3-protagonist film poster: oversized background `HRITHIK / SYAM`, substantial right-center sunlit portrait gazing left toward the camera & title, foreground-left 3D cinema camera |
| **Transition — Through the Lens** | Olive-black → Warm Ivory | Rotates frontal (`ry → 0`), scales lens up, spins focus & iris rings | Synchronized 3D lens push + circular optical mask revealing full-scale documentary portrait |
| **Act II — Behind the Lens (About)** | `#F2EEE5` Warm Ivory | Exits cleanly after lens handoff | Large documentary portrait plate with scroll parallax, short editorial beats, `CREATIVITY × COMMUNICATION × BUSINESS` kinetic axis, 4-beat philosophy reel |
| **Act III — Meta Clutch (Craft)** | `#141913` + dynamic brand wash | Re-enters left/upper-left stage, **16-assembly exploded view** | Interactive 7-brand showcase shifts accent wash, 3D rim light, brand typography & Dainese output (`10 reels`, `25 posts`, `30 stories`) |
| **Act IV — ZUNO (Signal to Identity)** | Radial charcoal `#1B1E21`→`#101214` + `#BFFF2E` | Sensor pulse hands off cleanly | Animated waveform converges on original `zuno-logo.jpeg` + lime broadcast arcs; animated 4-stage `UNDERSTAND → PLAN → CREATE → COMMUNICATE` path; KEALPS Christmas showcase |
| **Act V — Selected Work (Editing Room)** | `#10120F` + `#F4A340` / `#64D6D2` | Steps offstage for clear contact sheet | Film-strip timecode header + desktop horizontal reel (prev/next + drag + native vertical scroll unaffected) with custom abstract poster compositions labeled as concepts |
| **Act VI — Published Work** | `#F2EEE5` + `#E5683E` / `#427F9D` | Offstage | Bold digital-journalism feature spread with exact verified Pune Mirror headlines, dates & `PuneMirror Bureau` bylines |
| **Act VII — Capabilities** | `#1D241B` + per-discipline colour fields | Offstage | Interactive colour-field capability explorer (zero fake percentages), Amrita education (`2029`), Beyond the Brief visual cards |
| **Act VIII — Final Frame (Contact)** | `#0D0F0C` + `#F4A340` | Returns **reassembled** beside closing portrait | Alternate cropped portrait, `LET'S MAKE SOMETHING WORTH REMEMBERING.`, unbroken `hrithiksyam2004@gmail.com ↗`, Replay intro, shutter-blade closing strip |

### 4. Retained vs Rebuilt
- **Retained:** All verified `data/*.ts`, `public/models/cinema-camera.glb`, `public/media/**`, `scripts/sync-media.mjs`, `scripts/open-client-assets.ps1`, `ASSET_UPLOAD_GUIDE.md`, `app/work/[slug]/page.tsx` routes (restyled cleanly to match Phase 6).
- **Rebuilt:** `app/layout.tsx`, `app/globals.css`, `app/cinematic.css`, `IntroSequence.tsx`, `Header.tsx`, `Footer.tsx`, `CinematicDirector.tsx`, `SceneTimeline.ts`, `CameraActor.tsx`, `CinemaCamera.tsx` (upgraded amber/cyan lighting realism), `Hero.tsx`, `About.tsx` (including optical transition), `Experience.tsx`, `ZunoProcess.tsx`, `SelectedWork.tsx`, `PublishedWork.tsx`, `CreativeControlRoom.tsx`, `Contact.tsx`, `ChapterRail.tsx`.

### 5. Reference Study Summary
Inspected live at `https://nikhil-biju.vercel.app/` (`1440×900` & `390×844`): noted its strong floating translucent nav pill, oversized confident multi-tone hero typography, full-viewport continuous 3D focal center, on-hero replay controls, and crisp edge chapter indicator. Phase 6 adopts that level of ambition and continuity while translating 100% of the visual language to cinematography, film posters, optical lenses, and creative media production.
