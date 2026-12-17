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
