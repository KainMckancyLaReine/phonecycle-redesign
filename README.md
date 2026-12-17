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
