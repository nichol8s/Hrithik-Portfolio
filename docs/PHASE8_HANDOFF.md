# Phase 8 — Through the Lens

Completed and ready for design review. Latest production preview: **http://localhost:3001**. Build: `UX8C3z7aaXNtEQju7_7Jy`. Keep the production process running. No commit, push or deployment; this workspace has no Git repository and none was initialized.

## Actual cause and recovery

Phase 7's active implementation deliberately replaced the camera introduction and hero with a portrait narrative. Its director mounted the camera only around the standalone lens bridge, suppressed the entire camera in reduced motion, and did not dispatch the professional-practice or contact camera acts. The actor's idle motion was also disabled. The GLB was intact and loading was not the underlying cause.

The existing in-app browser displayed Reduced Motion. Fresh installed Chrome reported normal OS motion and no persisted completion flags. Windows animation registry values were disabled, but those values alone do not establish a browser's media-query result. Both browser conditions were explicitly tested. No service worker was registered in the recorded production contexts. The old port-3000 development server was stopped to avoid reviewing an obsolete implementation.

Phase 7 was archived before modification: `backups/phase7-before-phase8.zip`. The available prior archive was `backups/phase6-before-phase7.zip`; Phase 3–5 archives were not found. Useful legacy camera controllers and assembly choreography were inspected and recovered without rebuilding the project. The supplied reference site was inspected in the actual browser.

## Camera assets preserved

- Runtime model: `public/models/cinema-camera.glb` — 5,068,456 bytes, 115,573 triangles, 59 meshes, 16 assemblies.
- Editable source: `assets/blender/cinema-camera.blend`.
- Manifest: `public/models/cinema-camera.manifest.json`.
- Reproducible original build: `scripts/blender/build_cinema_camera.py`.
- New fallback renderer: `scripts/blender/render_camera_fallback.py`, using the installed Blender executable in background mode against the existing source. It does not overwrite the source model.
- New optimized real-camera fallback: `public/media/camera/cinema-camera-fallback.webp` (41,838 bytes, transparency).

[Asset integrity results](phase8/asset-integrity.json) confirm that the original model, Blender source, manifest, portrait, ZUNO logo and CV remain unchanged.

## Final experience

The camera leads the opening and homepage. The approximately 4.9-second full-motion sequence begins after the model's first actual rendered draw: darkness, exploded mechanical assembly, focus/aperture movement, frontal lens/name close-up and pullback into the hero. Cold asset/GPU preparation may precede that sequence. Fresh loads and refreshes play it; internal case-study navigation uses only in-memory suppression. Stale storage completion flags are ignored. Skip, Escape, Replay Intro and persistent explicit full/reduced preferences work. Enabling full motion replays the experience; the initial OS preference is respected until an explicit choice.

One persistent WebGL canvas connects power-on, focus and the optical reveal into About, mechanical deconstruction beside Meta Clutch, ZUNO internals/process, capture/Selected Work and closing reassembly. Scroll changes actual position, rotation, scale and assembly separation and reverses those transforms. The standalone empty Lens Shift viewport is removed. A shared optical mask reveals the actual About DOM. Dedicated camera regions preserve readable copy and mobile framing.

The genuine transparent portrait appears only in About. The hero, intro, contact and footer have no portrait. Olive, charcoal, ivory, amber, burnt orange and restrained optical teal restore the production identity; ZUNO lime stays in its brand chapter. All seven Meta Clutch brands, biography, professional content, case-study routes, ZUNO/KEALPS material, published-article URLs, socials and CV actions remain accessible. Projects without supplied real media use typography-led presentation.

Startup now waits for an actual rendered mesh, preventing animation from finishing behind loading. An early Skip cancels the pending startup frame, preventing accidental restart. Focus/inert/scroll locks have cleanup and independent fail-safes. Reduced motion keeps the camera visibly assembled. WebGL failure and no-JavaScript modes retain readable content and a real-camera fallback.

Rendering uses adaptive DPR, no dynamic shadows, a small static environment and visibility-aware rendering. It pauses behind reading sections/offscreen, resumes on reverse scrolling, and uses demand rendering for reduced motion.

## Review evidence

- [Before/after gallery, all captures, recordings and transform table](phase8/visual-review.html).
- Actual intro: [desktop](phase8/recordings/1440-intro.webm), [mobile](phase8/recordings/390-intro.webm).
- Fresh load, refresh, complete forward/reverse chapters and contact: [desktop recording](phase8/recordings/1440-fresh-refresh-scroll-reverse.webm), [mobile recording](phase8/recordings/390-fresh-refresh-scroll-reverse.webm).
- [Reduced motion and explicit full-motion recording](phase8/recordings/reduced-and-explicit-full.webm).
- Recording-derived visual review: [desktop filmstrip](phase8/motion-review/1440-filmstrip.jpg), [mobile filmstrip](phase8/motion-review/390-filmstrip.jpg).
- Final hero: [desktop](phase8/after/1440-hero.jpg), [mobile](phase8/after/390-hero.jpg).
- [Actual runtime camera transforms and timestamps](phase8/camera-transforms.json).
- [Browser log](phase8/browser-log.json), [headed Chrome regression report](phase8/test-report/index.html).

Actual screenshots and recording frames were visually inspected, including assembly, lens close-up, hero, optical reveal, About portrait, Meta Clutch, ZUNO, Work, contact and reverse traversal. The gallery includes retained Phase 7 before captures, clearly identified as historical images. Final evidence contains 84 production screenshots plus desktop/mobile motion filmstrips.

## Validation and limits

Media synchronization, lint, TypeScript and production build passed. Final production regression: **18 passed, 0 failed, 0 flaky, 0 skipped**, in installed **headed Chrome**, with a single worker. This includes fresh/refresh/stale flags, full/reduced preference, replay/skip/focus/locks, pointer motion, actual model draw, assembly transforms, forward/reverse scrolling, internal navigation, all seven brands, process interaction, CV, social/email/article links, no-JS, unavailable/lost WebGL and invisible-render suspension. Viewports: 320, 375, 390, 430, 768, 1366, 1440 and 1920 pixels.

There were **no critical console errors or failed local asset requests**. One non-fatal ANGLE shader-program warning remains: X4122 precision warnings and X4008 floating-point division warnings from compiled Three.js material/environment shaders. It did not prevent visible rendering or the production checks and is retained verbatim in the browser log.

The actual tested renderer was Intel Iris Xe through ANGLE/D3D11, not the laptop's discrete RTX GPU. No physical-mobile, Safari or sustained FPS/thermal benchmark is claimed. External destinations are preserved and link targets checked; their future availability is outside this local validation. No editorial/contact integrations or deployment were started.

Reproduction: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:e2e`; capture the running production site with `npm run capture:phase8`, then `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/phase8-finalize.ps1` and `node scripts/phase8-gallery.mjs`. Do not rebuild while a recording/test run is using the current production assets.
