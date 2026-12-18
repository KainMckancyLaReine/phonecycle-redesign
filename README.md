# PhoneCycle — KM-DEV redesign
Independent, non-production front-end design concept. This is not the official PhoneCycle selling service.

## Front end
- Fully responsive Dutch and English landing, business, sale wizard, terms and privacy pages.
- Brand and model selection, battery and condition assessment, dynamic illustrative estimates, review, shipping selection and fictional form completion.
- Business batch-value calculator; navigation, FAQ, tab controls, reduced-motion support and keyboard accessibility.
- Original public product/inspection imagery is referenced from phonecycle.nl. Hero smartphone visuals are original CSS artwork.
- TypeScript source in `src/app.ts`, checked-in compiled JavaScript in `assets/app.js` (no install required for hosting).
- No backend, submitted personal data, real offers, shipping labels or payment processing. The demo is marked noindex.
- The legal pages link to the current official terms and privacy policy instead of presenting copied legal documents as binding.

## Run locally
From the repository root run `python3 -m http.server 8000`, then open http://localhost:8000.

## Rebuild
With Node.js 24+:
```sh
node -e "const fs=require('node:fs');const {stripTypeScriptTypes}=require('node:module');fs.writeFileSync('assets/app.js',stripTypeScriptTypes(fs.readFileSync('src/app.ts','utf8'),{mode:'transform'}))"
```

## GitHub Pages
Select Settings > Pages > Deploy from a branch, branch main, folder / (root). All ten routes work as static directory index pages.

## V2 — Product Studio
- A hand-built procedural Three.js smartphone model with physically based glass, titanium-inspired materials, camera lenses, side controls, lighting, and interactive viewing modes.
- GSAP / ScrollTrigger and Lenis enhance the individual section choreographies when available. Native scrolling and real device photos remain usable when WebGL or the CDN is unavailable.
- The interactive model is an original approximation, not an official Apple 3D file. The source site's actual iPhone product photographs are used for device selection and fallback.
- Custom line icon set; no emoji icons.
- Continued static TypeScript architecture; no backend changes. All financial figures are illustrative.
- Rebuild studio JavaScript: `node -e "const fs=require('node:fs');const {stripTypeScriptTypes}=require('node:module');fs.writeFileSync('assets/studio.js',stripTypeScriptTypes(fs.readFileSync('src/studio.ts','utf8'),{mode:'transform'}))"`.

## V3 — real-asset cinematic redesign
- Product photography: Apple Newsroom iPhone 18 Pro & Pro Max launch images (September 9, 2026) and NBB product imagery, credited inline. The site retains original PhoneCycle product photos for older devices. Verify third-party image usage terms before commercial rollout.
- Exact user-selected model: [iPhone 18 Pro Max by Ranguel](https://sketchfab.com/3d-models/iphone-18-pro-max-00c7189b1cb84cc79dc4d919400f3f03), Creative Commons Attribution, embedded using the official Sketchfab Viewer API. This is a fan-made, non-official model; credits are shown beside the viewer. 
- Native scroll progress drives the viewer's camera using its original framing, and chapters transition across a sticky scene. The original photograph remains as the poster when WebGL or the external viewer is unavailable. The 3D source file was not downloaded; a licensed GLB upload would permit a direct Three.js pipeline in a later revision.
- Full-bleed editorial styling, Inter / Inter Tight type, reveal masks, photographic parallax, reduced-motion support. The static wizard and pricing approximation remain a demonstration.

## V4 — PhoneCycle brand, business landing and carbon experience
- Original PhoneCycle brand logo assets and root colour definitions from the public website; retained the KM-DEV editorial Inter / Inter Tight typography.
- Business hero, financial/security/logistics/circular benefits and interactive example fleet workflow rebuilt. All sample numbers are marked as examples, not live offers.
- The exact Ranguel Sketchfab phone is a freely orbitable viewer, without automated camera movement or model animation. The hosted viewer still requires WebGL and may show mandatory Sketchfab branding; a licensed GLB is needed for an entirely native Three.js model.
- Original Canvas2D carbon-scroll choreography: a handset particle sculpture morphs into a leaf, with a scroll-linked indicative 70 kg figure from PhoneCycle's own site. Reduced motion and non-WebGL displays are supported; actual avoided impact varies.
- The site is an independent KM-DEV redesign concept. Confirm rights for commercial use of third-party photographs and brand assets before production.

## V5 — Native handset, full photographic catalogue, living world
- Removed the Sketchfab embed, frame, overlays, names, credits and automatic camera behavior from the visual hero. A bespoke Three.js phone mesh uses real NBB iPhone 18 Pro Max product photography: isolated rear texture and an adapted front image with its partly occluded left strip reconstructed from the visible screen. The geometry is a custom approximation, not the original Sketchfab GLB or official Apple CAD. Drag or use arrow keys to inspect. Two-sided photo-based CSS rotation is available when WebGL is not supported.
- Real device photos for all 52 demo catalogue entries (32 current Apple catalog models from PhoneCycle's public catalogue, one iPhone 18 Pro Max and 19 Samsung demo models). The public PhoneCycle Samsung catalogue was empty at inspection, so the Samsung options are illustrative, not confirmed live offers. Exact sources are listed in assets/catalogue-sources.json. The photo atlas and brand logo files are stored locally for reliable page loads.
- Redesigned original photo carousel as an orbit of actual devices; links are actionable. New isometric Canvas2D ecosystem with scroll-linked tree growth, water, wind turbines and clouds; no reused scene from the original site. Distinct scroll/reveal and ambient animations across sections; reduced-motion support. The carbon figure is the brand's indicative claim, not independently validated.
- Source is TypeScript (app.ts and studio.ts), compiled JS, HTML/CSS and pinned Three.js. This is a static design demo without a production selling/pricing backend. Official site service content and structure are represented in refreshed copy; official legal pages are linked rather than presented as operative terms for this demo.
- Brand and product photograph original source attribution in this README and catalogue source manifest; confirm commercial publication permissions with rights holders. All sample estimates and reports are examples only.

## V6 — technical and editorial polish
- Replaced orbiting phone cards with a real editorial photograph, local optimized WebP, a scroll-linked crop and reduced-motion behavior.
- Rebuilt rounded camera plateau/front-back glass with UV-mapped rounded shapes and rounded buttons. The CSS fallback now has curved photo faces, rounded camera relief and metal rails. The custom model is an approximation based on photographic textures, not an official Apple CAD file.
- Self-hosted the original supplied PhoneCycle logo, real process photographs, model photos and Inter / Inter Tight webfonts. Three.js remains pinned and is loaded only after WebGL capability is detected.
- Every route has initial, readable HTML content, unique title/description, canonical URL, reciprocal Dutch/English alternates, Open Graph/Twitter metadata, and WebSite/WebPage structured data. The demo remains deliberately noindex,follow. Never publish a competing indexed copy of the official site.
- Build: `node scripts/build.mjs` (Node 24) regenerates all ten preview pages, JS and combined CSS. For the authorized official domain only: `node scripts/build.mjs --production --base=https://phonecycle.nl/ --out=/tmp/phonecycle-production` produces crawlable HTML, robots.txt and bilingual sitemap.xml. Confirm official URLs, content, asset permissions, actual backend, legal policy and canonical host before production deployment or Search Console submission. Price and business estimates remain illustrative.
- Story image: Aaditya Ailawadhi, Unsplash, https://unsplash.com/photos/person-holding-black-iphone-7-edqDGc4joDo (Unsplash license). Process photos and original brand assets from phonecycle.nl; see pre-existing product-source manifest.

## V7 — connected workflow and BotCycle
- The flagship card and model picker use the actual two-up front/rear product photo (same source as the V5 rear texture), cropped and optimized locally as WebP.
- Hero rotation is slow and automatic, with drag, keyboard controls, a pause/play control and a temporary delay after manual rotation; hidden tabs/offscreen devices stop rendering. Reduced motion starts paused.
- New responsive mobile navigation uses an animated rounded overlay, animated icon, scrim, keyboard focus containment, Escape handling and a direct selling CTA.
- Consumer and business steps use task-specific icon nodes, moving connector and selected-panel transitions. Manual selection preserves readable content.
- BotCycle is a bilingual local rule-based assistant, not a live operator or generative AI backend. It answers supported questions, suggests relevant pages and directs unknown or order-specific inquiries to official PhoneCycle support. No messages or personal data are transmitted or stored.

## V8 — business iPhone 12 teardown
The Dutch and English business pages now use Peter_D's exact animated **iPhone 12 Teardown** model, via the official Sketchfab Viewer API (not a recreated asset). Source: https://sketchfab.com/3d-models/iphone-12-teardown-708eaa5d195544918e5f70b69eedcdfa · CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. The attribution is displayed next to the visual. The local WebP poster is a cropped and resized version of the model's published preview. Sketchfab's free embed can retain its own branding; the full independent GLB is not included.
- Selects the model's existing animation and requests `loopOne`; uses `getAnimations` duration to target an approximately 5.5-second cycle (speed factor bounded to 1.8–10). The API verifies both commands before flagging configured playback. Pause/play is available and reduced-motion preferences start paused.
- Preserves a locally hosted, animated cutout preview of the licensed render while loading or if the external renderer is unavailable. This is a 2D preview, not independent 3D geometry. Both playback modes respect visibility and pause/ reduced-motion controls. Home retains the existing iPhone 18 Pro Max rotation.
- Removed the small changing CO₂ phase label from both landing pages while maintaining the diorama and counter.

## V9 — final presentation and rights
- The business visual is now entirely local, with a gentler 10.4-second layered teardown loop and unobtrusive play/pause button. No external viewer, iframe, branded overlay, or attribution in the hero. The standalone Dutch/English Credits & Licences page gives Peter_D and CC BY 4.0 attribution and describes the modifications. The original GLB is not included.
- Reviewed the typography, spacing, contrast, responsive sections, device photos, and text wrapping. Customer-facing demo terminology is removed; pricing and non-submission disclosures are retained where material.
- A proprietary notice for KM-DEV's original work is in LICENSE.txt; third-party rights are excluded. Application bundles use pinned Terser minification, no source maps. This is not a technical lock: GitHub Pages serves front-end files publicly, and a public repository exposes source and history. Keep development source in a private repository if the hosting plan supports the intended deployment. Do not change visibility without checking whether the Pages URL will remain accessible.
- Install reproducible build dependency with `npm ci`, then `npm run build` and `npm run check`. Build produces 12 localized pages. Customer-facing pages remain noindex on the presentation host.

## V9.1 — access gate and multi-component teardown
- The licences route has a local four-digit access form. Its restricted panel is AES-GCM ciphertext using a PBKDF2-derived key; the passcode is not embedded in source, presented in the interface or logged. A static, short-code gate is only a casual deterrent, not server-side authentication. GitHub history and the mandatory public licence/attribution remain accessible.
- The model credit and third-party licence notices are publicly reachable via a separate attribution route. The teardown is a photographic component animation with twelve separate layers, including the display, battery, logic board, shield, camera assembly, flex, speakers/connectors, SIM tray, screws and reconstructed housing. The original GLB is not included.
- 14 localized routes are generated.
