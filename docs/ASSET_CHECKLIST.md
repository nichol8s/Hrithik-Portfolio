# Portfolio Asset Checklist — Hrithik Syam (Olive & Sand)

All paths below are relative to `public/`. Wire populated entries in `data/media.ts` (use a leading slash for `src`, set `kind`, supply accurate `alt` text, and keep unavailable entries `null`).

## Supplied Assets — Integrated

Both mandatory client assets are now supplied in `public/media/`, detected by `npm run media:sync` (`data/client-assets.ts`), and integrated across the live site:

| Asset | Active Path | Specs | Placement | Status |
| --- | --- | --- | --- | --- |
| Hrithik Syam portrait | `public/media/portrait/hrithik-main.jpeg` | `1534 × 1025` (`3:2`), `114,936` B | `IntroSequence.tsx`, `Hero.tsx`, `LensBridge.tsx`, `About.tsx`, `Contact.tsx` | Integrated & verified |
| ZUNO original brand logo | `public/media/brands/zuno-logo.jpeg` | `1600 × 1157` (`1.38:1`), `40,702` B | `ZunoProcess.tsx` & `/work/zuno-media-management` (`ZunoSignalStage.tsx` on `#121417`) | Integrated & verified |
| Official Curriculum Vitae (CV) | `public/documents/hrithik-syam-cv.pdf` | PDF, 2 pages, `239,285` B (copied from `Hrithik syam CV (2).pdf`) | Header, Mobile nav, Hero, `CvFeature.tsx` (`#credentials`), Contact, Footer (`npm run media:sync` tracked) | Integrated & verified |

> Replacement note: Replacing `public/documents/hrithik-syam-cv.pdf` updates every `View CV`, `Download CV` (`Hrithik-Syam-CV.pdf`), and live PDF preview automatically — no application code edits required. Run `npm run media:sync` to refresh metadata in `data/client-assets.ts`.
> Note: Original ZUNO white & neon-lime logo is preserved uncropped and unrecoloured at its native aspect ratio. Hrithik's natural facial features, skin tones, and clothing are preserved. Phone number from CV is intentionally omitted from website UI pending explicit approval.

## Completed Technical Assets

| Asset | Path | Status |
| --- | --- | --- |
| Cinema camera Blender master | `assets/blender/cinema-camera.blend` | Complete (Blender 5.3.1) |
| Cinema camera production GLB | `public/models/cinema-camera.glb` | Complete (`5,068,456` B, `115,573` tris, `59` meshes, `16` assemblies) |
| Cinema camera manifest | `public/models/cinema-camera.manifest.json` | Complete |
| Blender Cycles previews | `assets/blender/previews/{assembled,lens,exploded}.png` | Complete (pinhole defect fixed) |
| Personal monogram favicon | `app/icon.svg` | Complete (`HS` monogram) |
| Subtle film grain texture | `public/grain.svg` | Complete |

## Optional / Future Portfolio Media Still Needed

| Asset | Format & Suggested Size | Suggested Path | Placement | Status |
| --- | --- | --- | --- | --- |
| Showreel & poster | MP4 & WebP, 1920 × 1080 | `media/showreel/reel.mp4`, `poster.webp` | Hero showreel link | Pending |
| Meta Clutch creatives & reels | WebP 4:5, MP4 9:16 | `media/meta-clutch/` | Chapter 04 & `/work/meta-clutch` | Pending |
| Authorized brand logos (BMC, Dainese, Orion, Moto Madness, AGV, Reise Moto) | SVG / WebP | `images/brands/` | `/work/meta-clutch` | Pending |
| ZUNO brand identity showcases | WebP 16:9 | `media/zuno/` | `/work/zuno-media-management` | Pending |
| KEALPS / Christmas at KEALPS authorized media | WebP 4:5, MP4 9:16 | `media/kealps/` | KEALPS feature & ZUNO case study | Pending |
| Shot in Reality posters & concepts | WebP, 1600 × 2000 | `media/shot-in-reality/` | `/work/shot-in-reality` | Pending |
| Automotive creative explorations | WebP, 1920 × 1080 | `media/automotive/` | `/work/automotive-explorations` | Pending |
| Academic productions (`Safe on Paper?`, `BAJA 20`) | MP4 / WebP, 16:9 | `media/academic/` | `/work/academic-productions` | Pending |
| Beyond the Brief photographs | WebP, 1600 × 1200 | `media/interests/` | Chapter 08 | Pending |
| Résumé | PDF, A4 | `media/profile/resume.pdf` | Contact download (`data/profile.ts`) | Pending |

## Remaining Personal Information Pending Confirmation

- `contact.phone` (present on supplied CV, intentionally omitted from website UI pending explicit approval)
- Education date/qualification confirmation:
  - Amrita: portfolio brief lists `B.Com + B.A. Mass Media Communication`, Expected `2029`; CV lists `B.A. (Hons) with Research — Mass Communication`, Minor in `Business Management & Media`, `2024 – Present`.
  - University of Calicut: CV lists `Bachelor of Commerce`, `2022 – 2025 (or Expected 2025)`.
- Contact form delivery provider (currently uses direct `mailto:hrithiksyam2004@gmail.com`).

Configured & verified in `data/profile.ts`:
- `contact.instagram`: `https://www.instagram.com/hrithik_syam/`
- `contact.linkedin`: `https://www.linkedin.com/in/hrithik-syam-b3547627b/`
- `contact.email`: `hrithiksyam2004@gmail.com`
- `contact.resume`: `/documents/hrithik-syam-cv.pdf` (downloads as `Hrithik-Syam-CV.pdf`)
