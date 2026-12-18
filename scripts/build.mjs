import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {stripTypeScriptTypes} from 'node:module';
import {fileURLToPath} from 'node:url';
import {minify} from 'terser';
const project=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2);
const production=args.includes('--production');
const flag=k=>args.find(a=>a.startsWith('--'+k+'='))?.split('=').slice(1).join('=');
const base=new URL(flag('base')||(production?'https://phonecycle.nl/':'https://kainmckancylareine.github.io/phonecycle-redesign/'));
if(base.protocol!=='https:'||!base.pathname.endsWith('/'))throw new Error('Use an HTTPS base ending in /');
const out=path.resolve(flag('out')||project);
if(production&&out===project)throw new Error('Production output must be separate from the preview repository');
fs.mkdirSync(out,{recursive:true});
if(out!==project){fs.copyFileSync(path.join(project,'LICENSE.txt'),path.join(out,'LICENSE.txt'));fs.cpSync(path.join(project,'assets'),path.join(out,'assets'),{recursive:true});fs.writeFileSync(path.join(out,'.nojekyll'),'')}
const put=(name,data)=>{const file=path.join(out,name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data)};
const copyright='/*! Copyright (c) 2026 KM-DEV. Original custom code: all rights reserved. Third-party rights remain unaffected. See LICENSE.txt. */';
for(const name of ['app','studio']){
 const input=stripTypeScriptTypes(fs.readFileSync(path.join(project,'src',name+'.ts'),'utf8'),{mode:'strip'});
 const result=await minify(input,{module:name==='studio',compress:{passes:2},mangle:true,format:{comments:false},sourceMap:false});
 if(!result.code)throw new Error('JavaScript minification failed: '+name);
 put('assets/'+name+'.js',copyright+'\n'+result.code+'\n');
}
const cssFiles=['style','premium','cinema','brand','experience','polish','v7','v8','v9'];
let css=cssFiles.map(name=>fs.readFileSync(path.join(project,'assets',name+'.css'),'utf8')).join('\n');
css=fs.readFileSync(path.join(project,'assets/fonts.css'),'utf8')+'\n'+css.replace(/^@import[^\n]+$/gm,'');
put('assets/site.css',copyright+'\n'+css);
const app=fs.readFileSync(path.join(out,'assets/app.js'),'utf8');
const pages=[
 ['home','',['Telefoon verkopen | Snel en veilig | PhoneCycle','Verkoop je oude telefoon, ontvang een vrijblijvende prijsindicatie en ontdek hoe gratis verzending, veilige dataverwijdering en hergebruik werken.'],['Sell your phone | Fast and secure | PhoneCycle','Explore the value of your old phone, free shipping, secure data erasure and a second life for your device.']],
 ['business','for-businesses/',['Bedrijfstelefoons verkopen | PhoneCycle','Verkoop gebruikte bedrijfstelefoons in één partij. Ontdek zakelijke ophaling, professionele dataverwijdering en een indicatieve waardeberekening.'],['Sell business phones | PhoneCycle','Sell used business phones in one batch. Explore collection, professional data erasure and an illustrative value estimate.']],
 ['sell','sell/',['Wat is mijn telefoon waard? | PhoneCycle','Kies een Apple- of Samsung-model, opslag en conditie en doorloop de telefoonwaardecheck.'],['What is my phone worth? | PhoneCycle','Choose an Apple or Samsung model, storage and condition to explore your device value.']],
 ['terms','terms/',['Algemene voorwaarden | PhoneCycle','Lees de belangrijkste informatie over verkoop, toestelconditie, verzending, controle en uitbetaling; raadpleeg de officiële voorwaarden.'],['Terms and conditions | PhoneCycle','Read information about phone sales, condition checks, shipping and payment; consult the official terms.']],
 ['privacy','privacy/',['Privacybeleid | PhoneCycle','Lees de informatie over persoonlijke gegevens, toestelgegevens en dataverwijdering; raadpleeg het officiële privacybeleid.'],['Privacy policy | PhoneCycle','Read information about personal data, device data and data erasure; consult the official privacy policy.']],
 ['credits','credits/',['Bronnen & licenties | PhoneCycle','Beveiligde toegang tot licentie-informatie.'],['Credits & licences | PhoneCycle','Restricted access to licence information.']],
 ['attribution','attribution/',['Bronvermelding | PhoneCycle','Openbare bronvermelding voor gebruikte media, lettertypen en software.'],['Attribution | PhoneCycle','Public attribution for media, fonts and software.']]
];
const escape=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=p=>new URL(p,base).href;
const urls=[];
for(const [page,slug,nl,en] of pages)for(const lang of ['nl','en']){
 const english=lang==='en', rel=(english?'en/':'')+slug, root='../'.repeat(rel.split('/').filter(Boolean).length)||'./';
 const [pageTitle,description]=english?en:nl;
 const title=pageTitle;
 const desc=description;
 const canonical=url(rel), alternateNL=url(slug),alternateEN=url('en/'+slug);
 const context={document:{body:{dataset:{root,page,lang}},querySelector:()=>null},console,Intl,URLSearchParams};
 vm.runInNewContext(app,context,{filename:'app.js'});
 const rendered=context.pcRender;if(typeof rendered!=='string')throw new Error('Static render failed '+rel);
 const image=url('assets/media/story.webp');
 const schema={"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":url('')+'#website',"url":url(''),"name":"PhoneCycle","inLanguage":["nl","en"]},{"@type":"WebPage","@id":canonical+"#webpage","url":canonical,"name":title,"description":desc,"inLanguage":lang,"isPartOf":{"@id":url('')+'#website'}}]};
 const landing=page==='home'||page==='business';
 put(rel+'index.html',`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#062533">
<title>${escape(title)}</title>
<meta name="description" content="${escape(desc)}">
<meta name="robots" content="${production?'index,follow,max-image-preview:large':'noindex,follow'}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="nl" href="${alternateNL}">
<link rel="alternate" hreflang="en" href="${alternateEN}">
<link rel="alternate" hreflang="x-default" href="${alternateNL}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PhoneCycle">
<meta property="og:locale" content="${english?'en_GB':'nl_NL'}">
<meta property="og:locale:alternate" content="${english?'nl_NL':'en_GB'}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="800">
<meta property="og:image:alt" content="${english?'A smartphone in the hand of its user':'Een smartphone in de hand van zijn gebruiker'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(desc)}">
<meta name="twitter:image" content="${image}">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
<link rel="stylesheet" href="${root}assets/site.css?v=14">
${page==='home'?`<link rel="preload" as="image" href="${root}assets/device/iphone-18-pro-max-rear.webp" fetchpriority="high">`:page==='business'?`<link rel="preload" as="image" href="${root}assets/media/iphone-12-teardown-preview.webp" fetchpriority="high">`:''}
<script defer src="${root}assets/app.js?v=14"></script>
${landing?`<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>`:''}
<script type="module" src="${root}assets/studio.js?v=14"></script>
</head>
<body data-page="${page}" data-lang="${lang}" data-root="${root}">
<div id="app">${rendered}</div>
${page==='sell'?'<noscript><p class="wrap">'+(english?'Enable JavaScript to test the calculator, or use the ':'Schakel JavaScript in voor de prijscheck, of gebruik de ')+'<a href="https://phonecycle.nl/sell">'+(english?'official selling page':'officiële verkooppagina')+'</a>.</p></noscript>':''}
</body>
</html>
`);
 urls.push({loc:canonical,nl:alternateNL,en:alternateEN});
}
const xml=items=>'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+items.map(({loc,nl,en})=>`  <url><loc>${loc}</loc><xhtml:link rel="alternate" hreflang="nl" href="${nl}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${nl}"/></url>`).join('\n')+'\n</urlset>\n';
if(production){put('sitemap.xml',xml(urls));put('robots.txt','User-agent: *\nAllow: /\nSitemap: '+url('sitemap.xml')+'\n')}
else{put('robots.txt','User-agent: *\nAllow: /\n# Preview pages deliberately declare noindex,follow in HTML.\n');const official='https://phonecycle.nl/';put('seo/sitemap.production.xml',xml(urls.map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,v.replace(base.href,official)])))));put('seo/robots.production.txt','User-agent: *\nAllow: /\nSitemap: '+official+'sitemap.xml\n')}
console.log('Built',urls.length,'prerendered pages to',out,production?'(production SEO)':'(noindex preview)');
