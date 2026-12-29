# Asset Upload Guide — Hrithik Syam Portfolio

Place supplied original photos, logos, posters, and videos into the exact folders below, then run:

```powershell
npm run media:sync
```

That updates `data/client-assets.ts` automatically without redesigning or touching component code. Restart/rebuild (`npm run build`) to publish updated assets.

To open the folders quickly in Windows File Explorer:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\open-client-assets.ps1
```

## Supported Formats & Target Sizes

- **Images:** `.webp` (preferred), `.avif`, `.jpg`, `.jpeg`, `.png`, `.svg` (authorized logos only)
- **Videos:** `.mp4` (H.264, web-optimized, fast-start), `.webm`
- **Recommended photo size:** max 1920 px wide, under 400 KB (WebP/AVIF)
- **Recommended reels:** 1080 × 1920 (9:16), under 12 MB
- **Recommended landscape videos / showreel:** 1920 × 1080 (16:9), under 25 MB

## Mandatory Core Assets

| Section | Exact Windows Path | Source Filename Reference | Notes |
| --- | --- | --- | --- |
| Hero / About / Closing portrait | `C:\collegeproject\hrithiks-portfolio\public\media\portrait\hrithik-main.webp` | `IMG-20260729-WA0017.jpg.webp` | 4:5 portrait, natural skin tones, unedited face |
| ZUNO original logo | `C:\collegeproject\hrithiks-portfolio\public\media\brands\zuno-logo.webp` | `WhatsApp Image 2026-12-29 at 1.03.53 PM.webp` | Preserve white typography & neon-lime marks |

## Optional Portrait & Brand Assets

| Section | Exact Windows Path | Dimensions |
| --- | --- | --- |
| Secondary portrait | `C:\collegeproject\hrithiks-portfolio\public\media\portrait\hrithik-secondary.webp` | 4:5 (1200 × 1500) |
| Working / behind-the-scenes portrait | `C:\collegeproject\hrithiks-portfolio\public\media\portrait\hrithik-working.webp` | 4:5 or 16:9 |
| Meta Clutch logo | `C:\collegeproject\hrithiks-portfolio\public\media\brands\meta-clutch-logo.webp` | Transparent PNG/WebP or SVG |

## Project & Campaign Media Folders

Drop any number of images or videos into these folders — `npm run media:sync` picks up every valid file automatically:

- **Shot in Reality:** `C:\collegeproject\hrithiks-portfolio\public\media\projects\shot-in-reality\` (posters 4:5 or 1600 × 2000)
- **Automotive Explorations:** `C:\collegeproject\hrithiks-portfolio\public\media\projects\automotive\` (16:9 or 4:5)
- **Academic Productions (`Safe on Paper?`, `BAJA 20`):** `C:\collegeproject\hrithiks-portfolio\public\media\projects\academic\` (16:9 MP4/WebP)
- **Meta Clutch Brands:**
  - `C:\collegeproject\hrithiks-portfolio\public\media\projects\meta-clutch\bmc-india\`
  - `C:\collegeproject\hrithiks-portfolio\public\media\projects\meta-clutch\dainese-india\`
  - `C:\collegeproject\hrithiks-portfolio\public\media\projects\meta-clutch\orion-motors\`
  - `C:\collegeproject\hrithiks-portfolio\public\media\projects\meta-clutch\moto-madness\`
  - `C:\collegeproject\hrithiks-portfolio\public\media\projects\meta-clutch\agv\`
  - `C:\collegeproject\hrithiks-portfolio\public\media\projects\meta-clutch\reise-moto\`
- **KEALPS / Christmas at KEALPS:** `C:\collegeproject\hrithiks-portfolio\public\media\projects\kealps\christmas\` (authorized school/event media only)
- **Published Work thumbnails:**
  - `C:\collegeproject\hrithiks-portfolio\public\media\published\ferrari-hc25.webp` (16:9)
  - `C:\collegeproject\hrithiks-portfolio\public\media\published\honda-hornet.webp` (16:9)
- **Showreel:**
  - `C:\collegeproject\hrithiks-portfolio\public\media\showreel\showreel.mp4` (16:9)
  - `C:\collegeproject\hrithiks-portfolio\public\media\showreel\showreel-poster.webp` (1920 × 1080)

## Replacing or Adding New Media

1. Replace a file using the same filename or add new descriptive filenames (lowercase, hyphenated).
2. Run `npm run media:sync` — inspect console warnings for missing required assets or unsupported extensions.
3. Run `npm run build` and refresh the browser preview.
