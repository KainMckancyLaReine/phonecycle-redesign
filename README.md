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
