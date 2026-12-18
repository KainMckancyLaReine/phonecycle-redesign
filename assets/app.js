(()=>{
    const body = document.body;
    const root = body.dataset.root || './';
    const page = body.dataset.page || 'home';
    const en = body.dataset.lang === 'en';
    const t = (nl, english)=>en ? english : nl;
    const app = document.querySelector('#app');
    const original = 'https://phonecycle.nl/';
    const paths = {
        home: '',
        sell: 'sell/',
        business: 'for-businesses/',
        terms: 'terms/',
        privacy: 'privacy/'
    };
    const path = (p, english = en)=>root + (english ? 'en/' : '') + paths[p];
    const official = (p)=>original + (en ? 'en/' : '') + paths[p].replace(/\/$/, '');
    const esc = (x)=>String(x ?? '').replace(/[&<>"']/g, (c)=>({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            })[c]);
    const money = (x)=>new Intl.NumberFormat(en ? 'en-IE' : 'nl-NL', {
            style: 'currency',
            currency: 'EUR',
            maximumFractionDigits: 0
        }).format(x);
    const logo = '<span class="brand brand-original"><img class="logo-color" src="https://phonecycle.nl/brand/logo.svg?dpl=dpl_HnWGsxS8WigjxiRdYhwGNSGhwNX4" alt="PhoneCycle" width="160" height="32"><img class="logo-white" src="https://phonecycle.nl/brand/logo-white.svg?dpl=dpl_HnWGsxS8WigjxiRdYhwGNSGhwNX4" alt="" width="160" height="32"></span>';
    const iconPaths = {
        arrow: '<path d="M5 19 19 5M8 5h11v11"/>',
        back: '<path d="M19 12H5m7-7-7 7 7 7"/>',
        right: '<path d="m9 6 6 6-6 6"/>',
        check: '<path d="m5 12 4 4L19 6"/>',
        speed: '<path d="M12 3 4 14h7l-1 7 10-12h-8l1-6Z"/>',
        box: '<path d="m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 5 9-5M12 12v9M7 5l9 5"/>',
        shield: '<path d="M12 3 4 6v6c0 4 3.2 7.3 8 9 4.8-1.7 8-5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
        grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
        cycle: '<path d="M20 8a8.3 8.3 0 0 0-14-2L3 9m0-5v5h5m-4 7a8.3 8.3 0 0 0 14 2l3-3m0 5v-5h-5"/>',
        wallet: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M16 10h5v4h-5a2 2 0 0 1 0-4ZM3 8h18"/>',
        menu: '<path d="M5 8h14M5 16h14"/>',
        close: '<path d="m6 6 12 12M18 6 6 18"/>',
        phone: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10 5h4M10 19h4"/>',
        lens: '<rect x="3" y="5" width="18" height="14" rx="4"/><circle cx="12" cy="12" r="3.5"/><path d="M6 8h1"/>',
        touch: '<path d="M9 12V6a2 2 0 0 1 4 0v5l2-1c2-1 4 1 4 3v3a5 5 0 0 1-5 5h-2c-2 0-3-1-4-3l-3-5a2 2 0 0 1 3-2l1 1Z"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        chart: '<path d="M4 20V4m0 16h16M8 15l4-4 4 2 5-7"/>',
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>'
    };
    const svgIcon = (name, cls = 'pc-icon')=>'<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (iconPaths[name] || iconPaths.arrow) + '</svg>';
    const arrow = svgIcon('arrow', 'arrow pc-icon');
    const sellLabel = t('Telefoon verkopen', 'Sell your phone');
    const quoteLabel = t('Offerte aanvragen', 'Request a quote');
    const btn = (label, href, style = 'primary')=>'<a class="btn ' + style + '" href="' + href + '">' + label + arrow + '</a>';
    const sectionHeading = (heading, sub, label = '')=>'<div class="section-heading reveal"><div>' + (label ? '<div class="eyebrow">' + label + '</div>' : '') + '<h2>' + heading + '</h2></div><p>' + sub + '</p></div>';
    const pictures = {
        p18max: 'https://media2.nbb-cdn.de/images/products/iPhone_18_Pro_Max_Burgundy_2-up_Screen__USEN.png',
        p18press: 'https://www.apple.com/newsroom/images/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/article/Apple-iPhone-18-Pro-2up-260909_inline.jpg.large.jpg',
        p18line: 'https://www.apple.com/newsroom/images/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/article/Apple-iPhone-18-Pro-color-lineup-260909_big.jpg.large.jpg',
        p15: original + 'steps/phones/iphone-15.png',
        p15pro: original + 'steps/phones/iphone-15-pro.jpg',
        p15promax: original + 'steps/phones/iphone-15-pro-max.jpg',
        p15plus: original + 'steps/phones/iphone-15-plus.jpg',
        p14: original + 'steps/phones/iphone-14.png',
        p14pro: original + 'steps/phones/iphone-14-pro.jpg',
        inspection: original + '_next/static/immutable/media/inspect.08i2rzefqhvpd.jpg',
        payout: original + '_next/static/immutable/media/payout.05owsicbjwkml.jpg'
    };
    const img = (src, alt, className)=>'<img class="' + className + '" src="' + src + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" />';
    const icon = (s)=>'<span class="symbol">' + svgIcon(s) + '</span>';
    const trusts = (items)=>'<div class="hero-trust">' + items.map(([i, l])=>'<div>' + icon(i) + esc(l) + '</div>').join('') + '</div>';
    const consumerTrust = [
        [
            'speed',
            t('Binnen 24 uur uitbetaald', 'Paid within 24 hours')
        ],
        [
            'box',
            t('Gratis verzending', 'Free shipping')
        ],
        [
            'shield',
            t('Veilig gewist', 'Secure data erasure')
        ],
        [
            'check',
            t('Geen verkoopkosten', 'No hidden fees')
        ]
    ];
    const bizTrust = [
        [
            'grid',
            t('Vanaf 10 toestellen', 'From 10 devices')
        ],
        [
            'box',
            t('Gratis opgehaald', 'Free collection')
        ],
        [
            'shield',
            t('Wisrapport per toestel', 'Erasure report per device')
        ],
        [
            'speed',
            t('Binnen 24 uur uitbetaald', 'Paid within 24 hours')
        ]
    ];
    const navigation = ()=>'<div id="progress-line"></div><a class="skip" href="#main">' + t('Direct naar inhoud', 'Skip to content') + '</a><div class="nav-shell"><nav class="nav" aria-label="' + t('Hoofdnavigatie', 'Main navigation') + '"><a href="' + path('home') + '" aria-label="PhoneCycle Home">' + logo + '</a><div class="nav-links"><a class="' + (page === 'home' ? 'active' : '') + '" href="' + path('home') + '">Home</a><a href="' + (page === 'business' ? path('business') : path('home')) + '#how-it-works">' + t('Hoe het werkt', 'How it works') + '</a><a href="' + path('home') + '#about">' + t('Over ons', 'About us') + '</a><a class="' + (page === 'business' ? 'active' : '') + '" href="' + path('business') + '">' + t('Voor bedrijven', 'For businesses') + '</a></div><div class="nav-right"><a class="language" href="' + path(page, !en) + '" aria-label="' + t('English', 'Nederlands') + '">' + (en ? 'EN / NL' : 'NL / EN') + '</a><span class="desktop-cta">' + btn(sellLabel, path('sell'), 'teal') + '</span><button class="menu-button" aria-label="' + t('Menu openen', 'Open menu') + '" aria-expanded="false" aria-controls="mobile-menu">' + svgIcon('menu') + '</button></div></nav><div class="mobile-menu" id="mobile-menu"><a href="' + path('home') + '">Home</a><a href="' + path('home') + '#how-it-works">' + t('Hoe het werkt', 'How it works') + '</a><a href="' + path('home') + '#about">' + t('Over ons', 'About us') + '</a><a href="' + path('business') + '">' + t('Voor bedrijven', 'For businesses') + '</a>' + btn(sellLabel, path('sell'), 'teal') + '</div></div>';
    const footer = ()=>'<footer class="footer"><div class="wrap"><div class="footer-grid"><div><a href="' + path('home') + '">' + logo + '</a><p>' + t('Maak geld van je oude telefoon. Eerlijk, snel en gratis verzonden.', 'Turn your old phone into money. Fair, fast and free shipping.') + '</p></div><div><h4>' + t('Verkopen', 'Sell') + '</h4><div class="footer-links"><a href="' + path('home') + '#how-it-works">' + t('Hoe het werkt', 'How it works') + '</a><a href="' + path('sell') + '">' + sellLabel + '</a><a href="mailto:info@phonecycle.com">Contact</a></div></div><div><h4>' + t('Bedrijf', 'Company') + '</h4><div class="footer-links"><a href="' + path('home') + '#about">' + t('Over ons', 'About us') + '</a><a href="' + path('business') + '">' + t('Voor bedrijven', 'For businesses') + '</a><a href="' + path('terms') + '">' + t('Algemene voorwaarden', 'Terms & conditions') + '</a><a href="' + path('privacy') + '">Privacy</a></div></div></div><div class="footer-end"><span>© 2026 PhoneCycle · ' + t('Onafhankelijk ontwerpconcept door KM-DEV', 'Independent design concept by KM-DEV') + '</span><a href="' + official('home') + '">' + t('Naar de officiële website', 'Go to the official website') + '</a><a href="' + path(page, !en) + '">' + (en ? 'Nederlands' : 'English') + '</a></div></div></footer>';
    const loader = '<div class="loader" aria-hidden="true"><div class="loader-inner"><div class="loader-title">' + logo + '</div><div class="loader-track"></div></div></div>';
    const assetDevice = root + 'assets/device/';
    const photo18 = (cls = 'flagship-photo', alt = 'iPhone 18 Pro Max')=>'<img class="' + cls + '" src="' + assetDevice + 'iphone-18-pro-max-rear.webp" alt="' + alt + '" decoding="async" fetchpriority="high">';
    const spinPanel = ()=>'<div class="bare-phone" data-native-phone tabindex="0" role="application" aria-label="' + t('iPhone 18 Pro Max. Sleep of gebruik de pijltjestoetsen om de telefoon te draaien.', 'iPhone 18 Pro Max. Drag or use arrow keys to rotate the phone.') + '"><div class="device-aura" aria-hidden="true"></div><div class="native-shadow"></div><div class="photo-orbit" aria-hidden="true"><div class="photo-device"><img class="device-front" src="' + assetDevice + 'iphone-18-pro-max-front.webp" alt=""><img class="device-rear" src="' + assetDevice + 'iphone-18-pro-max-rear.webp" alt=""><div class="device-side"></div></div></div><canvas class="native-canvas" aria-hidden="true"></canvas></div>';
    const homeHero = ()=>'<header class="v3-hero"><div class="v3-hero-inner wrap"><div class="v3-hero-copy"><h1><span class="title-line"><span>' + t('Verander je oude', 'Turn your old') + '</span></span><span class="title-line"><span>' + t('telefoon in geld.', 'phone into cash.') + '</span></span></h1><p>' + t('Ontdek in enkele seconden de waarde van je telefoon. Verstuur hem kosteloos en ontvang je geld binnen 24 uur na goedkeuring. Zonder verborgen kosten.', 'Give your smartphone a second life and instantly discover its potential value.') + '</p><div class="actions">' + btn(sellLabel, path('sell')) + btn(t('Hoe het werkt', 'How it works'), '#how-it-works', 'ghost') + '</div><div class="v3-scroll-cue"><span></span>' + t('Scroll om te ontdekken', 'Scroll to explore') + '</div></div>' + spinPanel() + '</div><div class="v3-trust wrap">' + trusts(consumerTrust) + '</div></header>';
    const orbitModels = [
        [
            'iPhone 15 Pro Max',
            pictures.p15promax
        ],
        [
            'iPhone 14 Pro',
            pictures.p14pro
        ],
        [
            'iPhone 15',
            pictures.p15
        ],
        [
            'iPhone 15 Pro',
            pictures.p15pro
        ],
        [
            'iPhone 14',
            pictures.p14
        ],
        [
            'iPhone 15 Plus',
            pictures.p15plus
        ]
    ];
    const orbitScene = ()=>'<div class="orbit-scene" data-orbit aria-label="' + t('Draaiende collectie van telefoons', 'Rotating collection of phones') + '"><div class="orbit-track orbit-track-a"></div><div class="orbit-track orbit-track-b"></div><div class="orbit-center"><span>' + svgIcon('cycle') + '</span></div>' + orbitModels.map(([name, src], i)=>'<a class="orbit-device" href="' + path('sell') + '?model=' + encodeURIComponent(name) + '" aria-label="' + name + '" style="--orbit-i:' + i + ';--orbit-count:' + orbitModels.length + '"><img src="' + src + '" alt="' + name + '" loading="lazy" decoding="async"></a>').join('') + '</div>';
    const photoStory = ()=>'<section class="orbit-story"><div class="wrap orbit-layout"><div class="orbit-copy reveal"><h2>' + t('Je oude telefoon.<br>Een nieuw leven.', 'Your old phone.<br>A new life.') + '</h2><p>' + t('Telefoons die ongebruikt in een lade liggen verliezen elke maand waarde. Via het zakelijke netwerk van PhoneCycle krijgen ze een nieuwe gebruiker, en jij krijgt een eerlijke vergoeding.', 'Phones sitting unused lose value every month. Through PhoneCycle’s business network they find a new owner, and you receive a fair price.') + '</p>' + btn(sellLabel, path('sell')) + '</div>' + orbitScene() + '</div></section>';
    const modelCards = ()=>'<div class="model-strip v3-models">' + [
            [
                'iPhone 18 Pro Max',
                pictures.p18max
            ],
            [
                'iPhone 15 Pro Max',
                pictures.p15promax
            ],
            [
                'iPhone 15 Pro',
                pictures.p15pro
            ],
            [
                'iPhone 14 Pro',
                pictures.p14pro
            ]
        ].map(([m, p], i)=>'<a class="model-card reveal" href="' + path('sell') + '?model=' + encodeURIComponent(m) + '"><div class="model-photo">' + (i === 0 ? photo18('product-image', m) : img(p, m, 'product-image')) + '</div><div class="model-name">' + m + '</div><div class="model-next">' + t('Bereken waarde', 'Calculate value') + '<span>' + arrow + '</span></div></a>').join('') + '</div>';
    const consumerSteps = [
        [
            t('Zie wat hij waard is', 'Check your device value'),
            t('Kies merk, model en conditie. Bekijk direct een indicatie.', 'Choose the brand, model and condition for an instant estimate.'),
            t('Een paar vragen over je toestel zijn genoeg voor een vrijblijvende prijscheck.', 'Answer a few questions about your phone for a no-obligation estimate.')
        ],
        [
            t('Accepteer je bod', 'Accept your offer'),
            t('Als het bod past, kies je gratis verzending of inleveren.', 'If the offer works for you, choose free shipping or drop-off.'),
            t('Na een echte aanvraag ontvang je verzendinstructies. Je kunt je telefoon ook inleveren.', 'After a real request you receive shipping instructions, or you can drop off your phone.')
        ],
        [
            t('Wij controleren hem', 'We inspect your device'),
            t('Je opgegeven conditie wordt zorgvuldig gecontroleerd.', 'Your stated condition is carefully checked.'),
            t('PhoneCycle controleert of de hardware en conditie overeenkomen met de beschrijving. Bij een afwijking krijg je een nieuw voorstel.', 'PhoneCycle verifies the hardware and condition against your description. A discrepancy results in a revised offer.')
        ],
        [
            t('Ontvang je geld', 'Receive your payment'),
            t('Na akkoord wordt de overeengekomen prijs overgemaakt.', 'After approval, the agreed amount is transferred.'),
            t('Na ontvangst, controle en akkoord volgt de betaling binnen 24 uur.', 'After receipt, inspection and approval, payment follows within 24 hours.')
        ]
    ];
    const businessSteps = [
        [
            t('Geef je toestellen door', 'Share your device list'),
            t('Een spreadsheet, MDM-export of globale schatting is voldoende.', 'A spreadsheet, MDM export or rough estimate is enough.'),
            t('Stuur aantallen, modellen, opslag en conditie. Ophalen kan vanaf tien toestellen.', 'Provide counts, models, storage and condition. Collection starts at ten devices.')
        ],
        [
            t('Ontvang een vaste offerte', 'Receive one quote'),
            t('Een prijs per toestel en een totaal voor de hele partij.', 'A per-device price and total for the whole batch.'),
            t('PhoneCycle stelt een voorstel op aan de hand van de actuele marktwaarde en conditie.', 'PhoneCycle prepares an offer based on market value and condition.')
        ],
        [
            t('Wij halen op en wissen', 'Collection and erasure'),
            t('De toestellen worden opgehaald, gecontroleerd en gewist.', 'Devices are collected, inspected and securely erased.'),
            t('De verwerking wordt per toestel gedocumenteerd zodat je IT-team overzicht houdt.', 'Processing is documented per device so your IT team stays informed.')
        ],
        [
            t('Ontvang je geld en een rapport', 'Get paid and receive a report'),
            t('Eén betaling en documentatie voor je administratie.', 'One payment and documentation for your records.'),
            t('Na akkoord volgt een overschrijving en ontvang je het overzicht van de verwerkte toestellen.', 'Following approval you receive a transfer and device processing overview.')
        ]
    ];
    const businessDesk = (i)=>{
        const demo = t('Voorbeeld', 'Example');
        const models = [
            [
                'iPhone 15 Pro',
                '20',
                pictures.p15pro,
                '€ 350',
                '€ 7.000'
            ],
            [
                'iPhone 14',
                '14',
                pictures.p14,
                '€ 220',
                '€ 3.080'
            ],
            [
                'iPhone 15',
                '8',
                pictures.p15,
                '€ 150',
                '€ 1.200'
            ]
        ];
        const row = (m, mode)=>'<div class="desk-device">' + (mode !== 2 ? '<img src="' + m[2] + '" alt="" loading="lazy">' : svgIcon('shield')) + '<div><strong>' + m[0] + '</strong><small>' + m[1] + t(' toestellen', ' devices') + '</small></div><span>' + (mode === 0 ? t('Geregistreerd', 'Registered') : mode === 1 ? m[4] : t('Gewist', 'Erased')) + '</span></div>';
        if (i === 3) return '<div class="business-desk report-desk"><div class="desk-top"><span>' + svgIcon('chart') + t('Impactoverzicht', 'Impact overview') + '</span><small>' + demo + '</small></div><div class="desk-report-metric"><label>' + t('Indicatief CO₂ bespaard', 'Indicative CO₂ saved') + '</label><strong>2.940 <small>kg</small></strong><div class="desk-track"><i></i></div></div><div class="desk-report-bottom"><div><span>' + t('Toestellen', 'Devices') + '</span><strong>42/42</strong></div><div><span>' + t('Voorbeeld uitbetaling', 'Example payout') + '</span><strong>€ 11.280</strong></div></div></div>';
        const headings = [
            t('Toestelinventaris', 'Device inventory'),
            t('Voorbeeldwaardering', 'Example valuation'),
            t('Wisrapport', 'Erasure report')
        ];
        return '<div class="business-desk"><div class="desk-top"><span>' + svgIcon(i === 0 ? 'grid' : i === 1 ? 'wallet' : 'shield') + headings[i] + '</span><small>' + demo + '</small></div><div class="desk-list">' + models.map((m)=>row(m, i)).join('') + '</div><div class="desk-total"><span>' + t('42 toestellen', '42 devices') + '</span><strong>' + (i === 1 ? '€ 11.280' : i === 2 ? svgIcon('check') + t('Gereed', 'Complete') : t('3 modellen', '3 models')) + '</strong></div></div>';
    };
    const processFacts = (biz, i)=>(biz ? [
            [
                t('Spreadsheet, MDM-export of schatting', 'Spreadsheet, MDM export or estimate'),
                t('Start vanaf 10 telefoons', 'From 10 phones'),
                t('Ook gebruikte of beschadigde toestellen', 'Used or damaged devices too'),
                t('Vrijblijvend en kosteloos', 'Free, no obligation')
            ],
            [
                t('Een duidelijke prijs per toestel', 'A clear price per device'),
                t('Gebaseerd op marktwaarde', 'Based on market value'),
                t('Offerte 14 dagen geldig', 'Quote valid 14 days'),
                t('Geen extra kosten', 'No extra costs')
            ],
            [
                t('Gratis ophalen bij kantoor', 'Free office collection'),
                t('Registratie op IMEI-nummer', 'IMEI tracking'),
                t('Professioneel en definitief wissen', 'Professional permanent erasure'),
                t('Wisrapport voor ieder toestel', 'Erasure report per device')
            ],
            [
                t('Binnen 24 uur na goedkeuring betaald', 'Paid within 24 hours of approval'),
                t('Overzicht per toestel', 'Overview of each device'),
                t('CO₂-cijfers voor ESG', 'CO₂ data for ESG'),
                t('Hergebruik via zakelijk netwerk', 'Reuse through business network')
            ]
        ] : [
            [
                t('Kies merk, model en conditie', 'Choose brand, model and condition'),
                t('Meteen een indicatie', 'Instant estimate'),
                t('Ook beschadigde telefoons', 'Damaged phones too'),
                t('Gratis en vrijblijvend', 'Free, no obligation')
            ],
            [
                t('Gratis verzendlabel per e-mail', 'Free label by email'),
                t('Lever in bij een pakketpunt', 'Hand over at a parcel point'),
                t('Volg je pakket', 'Track your package'),
                t('Bankgegevens voor betaling', 'Bank details for payout')
            ],
            [
                t('Scherm en touchscreen getest', 'Screen and touchscreen tested'),
                t('Batterijcapaciteit gecontroleerd', 'Battery capacity checked'),
                t('Camera’s, speakers en knoppen getest', 'Cameras, speakers and buttons tested'),
                t('Persoonlijke gegevens gewist', 'Personal data erased')
            ],
            [
                t('Binnen 24 uur na goedkeuring', 'Within 24 hours of approval'),
                t('Rechtstreeks naar je bankrekening', 'Direct bank transfer'),
                t('Bevestiging per e-mail', 'Confirmation by email'),
                t('Zonder verborgen kosten', 'No hidden costs')
            ]
        ])[i];
    const stepVisual = (i, biz)=>biz ? businessDesk(i) : i === 2 ? img(pictures.inspection, t('Telefoons worden gecontroleerd', 'Phones undergoing inspection'), 'stage-photo') : i === 3 ? img(pictures.payout, t('Telefoon in gebruik', 'Phone in use'), 'stage-photo') : '<div class="mini-preview"><div class="mini-row"><strong>' + t(i === 0 ? 'Toestellen' : 'Verzendoptie', i === 0 ? 'Devices' : 'Shipping option') + '</strong><span>' + svgIcon('check') + '</span></div><div class="mini-row">' + img(pictures.p15pro, 'iPhone 15 Pro', '') + '<strong>' + (biz ? '50 × Smartphones' : 'iPhone 15 Pro') + '</strong><span>' + svgIcon('right') + '</span></div><div class="mini-row">' + img(pictures.p15, 'iPhone 15', '') + '<span>' + t(i === 0 ? 'Conditie selecteren' : 'Gratis verzendlabel', i === 0 ? 'Select condition' : 'Free shipping label') + '</span><span>' + svgIcon('check') + '</span></div><div class="mini-bar"></div><span class="fake-btn">' + t('Bekijk je waarde', 'View your estimate') + '</span></div>';
    const process = (biz = false)=>'<section id="how-it-works" class="section process-section"><div class="wrap">' + sectionHeading(t(biz ? 'In 4 stappen van toestellijst tot uitbetaling.' : 'In 4 stappen geld voor je telefoon.', biz ? 'From device list to payment.' : 'Sell in four simple steps.'), t(biz ? 'Eén partner voor het volledige proces.' : 'Van de eerste prijscheck tot het moment dat je geld ontvangt.', biz ? 'One partner for the entire process.' : 'From the first price check until your payment.')) + '<div class="process-layout reveal" data-process="' + (biz ? 'business' : 'home') + '"><div class="step-tabs" role="tablist" aria-label="' + t('Verkoopstappen', 'Selling steps') + '">' + (biz ? businessSteps : consumerSteps).map(([h, d], i)=>'<button role="tab" id="step-tab-' + i + '" aria-controls="step-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? '0' : '-1') + '" class="step-tab" data-step="' + i + '"><span class="step-n">' + (i + 1) + '</span><span><strong>' + h + '</strong><small>' + d + '</small></span><span class="step-arrow">' + svgIcon('arrow') + '</span></button>').join('') + '</div><div class="step-display" role="tabpanel" id="step-panel" aria-labelledby="step-tab-0"></div></div></div></section>';
    const feature = (symbol, h, d)=>'<article class="feature reveal"><span class="feature-icon" aria-hidden="true">' + svgIcon(symbol) + '</span><h3>' + h + '</h3><p>' + d + '</p></article>';
    const consumerFeatures = [
        [
            'arrow',
            t('Een eerlijke prijs', 'A fair price'),
            t('Een bod op basis van model, opslag en de opgegeven conditie.', 'An offer based on model, storage and the stated condition.')
        ],
        [
            'speed',
            t('Snel je geld', 'Get paid quickly'),
            t('Binnen 24 uur uitbetaald na ontvangst, controle en akkoord.', 'Paid within 24 hours of receipt, inspection and approval.')
        ],
        [
            'shield',
            t('Veilig met je gegevens', 'Your data stays safe'),
            t('Professionele dataverwijdering voordat een toestel wordt doorverkocht.', 'Professional data erasure before a device is resold.')
        ],
        [
            'box',
            t('Geen extra kosten', 'No extra costs'),
            t('Gratis verzendlabel en geen kosten voor het verkoopproces.', 'Free shipping label and no selling fees.')
        ]
    ];
    const businessFeatures = [
        [
            'arrow',
            t('Waarde terugwinnen', 'Recover value'),
            t('Maak budget vrij voor de volgende generatie zakelijke toestellen.', 'Free up budget for your next generation of business devices.')
        ],
        [
            'shield',
            t('Dataveiligheid', 'Data security'),
            t('Professionele verwijdering van data met documentatie per toestel.', 'Professional data erasure with device-specific documentation.')
        ],
        [
            'box',
            t('Geen logistieke rompslomp', 'Simplified logistics'),
            t('Eén ophaalmoment voor je volledige batch, vanaf tien toestellen.', 'One collection for the entire batch, from ten devices.')
        ],
        [
            'cycle',
            t('Duurzaamheidsdoelen', 'Sustainability goals'),
            t('Hergebruik van toestellen en inzicht in de mogelijke milieu-impact.', 'Device reuse and insight into potential environmental impact.')
        ]
    ];
    const about = ()=>'<section id="about" class="section editorial-about"><div class="wrap split-about"><div class="about-text reveal"><h2>' + t('Je oude telefoon verdient meer dan een plekje in de la.', 'More than a phone in your drawer.') + '</h2><p>' + t('In Nederland liggen miljoenen nog werkende telefoons ongebruikt in lades. Ze verliezen waarde terwijl ze prima een nieuwe gebruiker kunnen vinden.', 'A device you no longer use can still mean a lot to someone else. PhoneCycle simplifies resale through a business network, giving used smartphones a new destination.') + '</p><p>' + t('Via PhoneCycle krijg je snel een marktconform bod, gratis verzending en betaling zonder zelf met kopers te onderhandelen. Doorverkoop verloopt via het professionele zakelijke netwerk.', 'No conversations with dozens of buyers, just one clear process from quote to payment.') + '</p><div class="stats-row"><div><strong>5 mln+</strong><small>' + t('ongebruikte telefoons in Nederland, volgens PhoneCycle', 'unused phones in the Netherlands, according to PhoneCycle') + '</small></div><div><strong>B2B</strong><small>' + t('professioneel netwerk voor doorverkoop', 'professional resale network') + '</small></div></div></div><div class="feature-grid editorial-features">' + consumerFeatures.map((x)=>feature(x[0], x[1], x[2])).join('') + '</div></div></section>';
    const impact = ()=>'<section id="impact" class="carbon-experience" data-carbon><div class="carbon-sticky"><div class="carbon-card wrap"><div class="carbon-copy"><div class="carbon-kicker">' + svgIcon('cycle') + t('De impact van hergebruik', 'The impact of reuse') + '</div><div class="carbon-number" aria-hidden="true"><span data-carbon-value>70</span><small>kg</small></div><h2>' + t('Minder CO₂.<br>Meer toekomst.', 'Less CO₂.<br>More future.') + '</h2><p>' + t('Per hergebruikte telefoon noemt PhoneCycle een indicatieve besparing van 70 kg CO₂. De werkelijke besparing hangt af van het toestel.', 'PhoneCycle estimates an indicative saving of 70 kg CO₂ per reused phone. Actual savings depend on the device.') + '</p><div class="carbon-source">' + t('Indicatie op basis van informatie van PhoneCycle.', 'Estimate based on PhoneCycle’s information.') + '</div></div><div class="carbon-art"><canvas aria-hidden="true" data-carbon-canvas></canvas><div class="carbon-fallback" aria-hidden="true"><svg viewBox="0 0 360 360" fill="none"><circle cx="180" cy="180" r="127" stroke="currentColor" opacity=".3"/><circle cx="180" cy="180" r="151" stroke="currentColor" stroke-dasharray="2 12" opacity=".5"/><path d="M92 235C75 125 213 72 268 83c-4 101-64 191-154 170m-26 24c58-55 104-102 158-165" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M134 222c14-35 42-71 76-94m-35 57c24-3 46-13 68-32" stroke="currentColor" opacity=".6"/></svg></div><div class="carbon-phase" aria-hidden="true"><span class="phase-dot"></span><span data-carbon-phase>' + t('Van toestel naar hergebruik', 'From device to reuse') + '</span></div></div></div></div></section>';
    const homeFaq = [
        [
            t('Hoe bepaal ik de waarde van mijn telefoon?', 'How do I find my phone’s value?'),
            t('Door merk, model, opslag en conditie in te vullen. De prijscheck is vrijblijvend; de echte prijs wordt door PhoneCycle vastgesteld.', 'Enter its brand, model, storage and condition. The estimate is non-binding; PhoneCycle determines the actual price.')
        ],
        [
            t('Wat bij een afwijkende staat?', 'What if its condition differs?'),
            t('Bij een verschil tussen omschrijving en controle neemt PhoneCycle contact met je op met een aangepast voorstel. Je kunt kiezen voor accepteren of retourneren.', 'If inspection finds a discrepancy, PhoneCycle contacts you with a revised offer. You can accept it or request a return.')
        ],
        [
            t('Hoe verstuur ik mijn toestel?', 'How do I ship my phone?'),
            t('Bij een officiële aanvraag krijg je gratis verzendinstructies. Verpak je toestel stevig, lever het in bij een pakketpunt en bewaar het verzendbewijs.', 'After an official request you receive free shipping instructions. Pack it securely, drop it off at a parcel point and keep your receipt.')
        ],
        [
            t('Wat gebeurt er met mijn gegevens?', 'What happens to my data?'),
            t('Maak vooraf een back-up, verwijder je accounts en reset het toestel. PhoneCycle voert daarna professionele dataverwijdering uit.', 'Back up your data, remove your accounts and reset the device. PhoneCycle then carries out professional data erasure.')
        ],
        [
            t('Welke telefoons zijn geschikt?', 'Which phones are eligible?'),
            t('Je kunt in de officiële verkoopflow controleren of je toestel wordt ingekocht. De demo bevat een selectie van Apple- en Samsung-modellen.', 'Check the official selling flow to see if your device is eligible. This demo includes selected Apple and Samsung models.')
        ]
    ];
    const bizFaq = [
        [
            t('Vanaf hoeveel telefoons komen jullie ophalen?', 'What is the minimum batch size?'),
            t('Zakelijke ophaling is beschikbaar vanaf tien toestellen. Bij kleinere aantallen kun je de individuele verkoopflow gebruiken.', 'Business collection is available from ten devices. For smaller batches use the individual selling flow.')
        ],
        [
            t('Wat met vergrendelde toestellen of MDM?', 'What about locked or MDM-managed devices?'),
            t('Verwijder toestelbeheer en accountvergrendelingen voordat je de toestellen overdraagt. Zonder vrijgave is hergebruik niet mogelijk.', 'Remove device management and account locks before handing over devices. Locked devices cannot be reused.')
        ],
        [
            t('Zijn beschadigde telefoons welkom?', 'Are damaged phones accepted?'),
            t('Ja, de conditie beïnvloedt wel de prijs. De offerte specificeert de waarde per toestel.', 'Yes, although condition affects the price. The quote specifies the per-device value.')
        ],
        [
            t('Hoe worden bedrijfsgegevens behandeld?', 'How is corporate data handled?'),
            t('De toestellen worden professioneel gewist vóór verdere verwerking; er is een rapport per toestel voor je administratie.', 'Devices are professionally erased before further processing, with a report per device for your records.')
        ],
        [
            t('Hoe verloopt de betaling?', 'How does payment work?'),
            t('Via een zakelijke overschrijving binnen 24 uur na goedkeuring, met een overzicht van de toestellen en prijzen.', 'By business bank transfer within 24 hours of approval, with a device and price overview.')
        ]
    ];
    const faq = (biz = false)=>'<section class="section" id="faq"><div class="wrap faq-layout"><div class="reveal"><h2>' + t(biz ? 'Vragen van bedrijven' : 'Nog vragen?', biz ? 'Business questions.' : 'Still have questions?') + '</h2><p class="subhead">' + t('Staat je vraag er niet tussen? Neem contact op.', 'Can’t find your question? Get in touch.') + '</p><div class="actions"><a class="link-arrow" href="mailto:info@phonecycle.com">info@phonecycle.com ' + svgIcon('arrow') + '</a></div></div><div class="faq-list reveal">' + (biz ? bizFaq : homeFaq).map(([q, a])=>'<details><summary>' + q + '</summary><p>' + a + '</p></details>').join('') + '</div></div></section>';
    const cta = (biz = false)=>'<section class="section-tight"><div class="wrap final-cta reveal"><div class="cta-orbit" aria-hidden="true"></div><h2>' + t(biz ? 'Telefoons in de la? Vraag een vaste offerte aan.' : 'Je oude telefoon is geld waard.', biz ? 'Unlock the value of unused business phones.' : 'Ready for a second life?') + '</h2><p>' + t(biz ? 'Vraag via PhoneCycle een voorstel aan voor je toestellijst.' : 'Start met een vrijblijvende prijsindicatie voor je telefoon.', biz ? 'Request a proposal for your device list through PhoneCycle.' : 'Start with a no-obligation estimate for your phone.') + '</p><div class="actions">' + btn(biz ? quoteLabel : sellLabel, biz ? 'mailto:info@phonecycle.com?subject=' + encodeURIComponent(t('Zakelijke offerte', 'Business quote')) : path('sell'), 'teal') + (biz ? btn(t('Eén telefoon verkopen', 'Sell one phone'), path('sell'), 'secondary') : '') + '</div></div></section>';
    const home = ()=>homeHero() + '<section class="section-tight products-section"><div class="wrap">' + sectionHeading(t('Wat ligt er in jouw la?', 'What’s in your drawer?'), t('Kies een populair model of ontdek andere toestellen in de verkoopflow.', 'Select a popular model or discover more devices in the selling flow.')) + modelCards() + '</div></section>' + process() + photoStory() + about() + impact() + faq() + cta();
    const businessBenefits = ()=>'<section class="section b2b-benefits"><div class="wrap"><div class="b2b-section-title reveal"><h2>' + t('Oude telefoons.<br>Drie verborgen kosten.', 'One partner.<br>Everything handled.') + '</h2><p>' + t('Afgeschreven toestellen verliezen waarde, bevatten bedrijfsgegevens en kunnen als e-waste eindigen. PhoneCycle zorgt voor terugwinning van waarde, veilige verwerking en hergebruik.', 'Business phones are capital. We make value, secure processing and documented reuse straightforward for your organisation.') + '</p></div><div class="b2b-benefit-grid">' + businessFeatures.map((x, i)=>'<article class="b2b-benefit reveal"><div class="benefit-top">' + icon(x[0]) + '<span>' + t([
                'Financieel',
                'Dataveiligheid',
                'Logistiek',
                'Duurzaamheid'
            ][i], [
                'Financial',
                'Data security',
                'Logistics',
                'Sustainability'
            ][i]) + '</span></div><div class="benefit-art benefit-art-' + i + '" aria-hidden="true">' + [
                '<svg viewBox="0 0 260 100" fill="none"><path d="M10 91h240" stroke="currentColor" opacity=".2"/><path d="M14 79 65 64 107 69 162 44 204 48 246 10" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 79 65 64 107 69 162 44 204 48 246 10V91H14Z" fill="currentColor" opacity=".09"/><circle cx="246" cy="10" r="5" fill="currentColor"/></svg>',
                '<svg viewBox="0 0 260 100" fill="none"><path d="M130 5 184 25v29c0 21-22 35-54 42-32-7-54-21-54-42V25L130 5Z" stroke="currentColor" stroke-width="2" opacity=".8"/><path d="m108 50 16 15 31-31" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="51" r="16" stroke="currentColor" opacity=".25"/><circle cx="208" cy="51" r="16" stroke="currentColor" opacity=".25"/></svg>',
                '<svg viewBox="0 0 260 100" fill="none"><path d="M31 50h198" stroke="currentColor" stroke-dasharray="5 7" opacity=".7"/><rect x="15" y="25" width="50" height="50" rx="14" fill="currentColor" opacity=".14"/><rect x="105" y="25" width="50" height="50" rx="14" fill="currentColor" opacity=".25"/><rect x="195" y="25" width="50" height="50" rx="14" fill="currentColor" opacity=".4"/><path d="m33 50 6 6 13-13m72 7 6 6 13-13m72 7 6 6 13-13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
                '<svg viewBox="0 0 260 100" fill="none"><circle cx="130" cy="50" r="40" stroke="currentColor" stroke-width="1" opacity=".28"/><path d="M130 10a40 40 0 0 1 36 58m-36 22a40 40 0 0 1-36-58" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="m162 55 4 14 13-6m-80-18-5-13-13 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M107 67c4-26 29-34 47-33-2 23-19 39-41 34m-4 10 38-37" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
            ][i] + '</div><h3>' + x[1] + '</h3><p>' + x[2] + '</p></article>').join('') + '</div></div></section>';
    const business = ()=>'<header class="b2b-hero"><div class="wrap b2b-hero-grid"><div class="b2b-copy"><div class="b2b-kicker"><span></span>' + t('PhoneCycle voor bedrijven', 'PhoneCycle for business') + '</div><h1><span class="title-line"><span>' + t('Neem afscheid van', 'From old') + '</span></span><span class="title-line"><span>' + t('bedrijfstelefoons.', 'business phones.') + '</span></span><span class="title-line b2b-accent"><span>' + t('Krijg ervoor betaald.', 'To new budget.') + '</span></span></h1><p>' + t('Vervang je de bedrijfstelefoons? PhoneCycle koopt de hele partij tegelijk, wist de toestellen professioneel en biedt een marktconforme prijs met een impactrapport.', 'Sell your entire device fleet at once. We collect the phones for free, erase them securely and pay you after approval.') + '</p><div class="actions">' + btn(quoteLabel, 'mailto:info@phonecycle.com?subject=' + encodeURIComponent(t('Zakelijke offerte', 'Business quote'))) + btn(t('Bereken je waarde', 'Calculate your value'), '#estimate', 'ghost') + '</div></div><div class="b2b-product">' + spinPanel() + '</div></div><div class="wrap b2b-trust">' + trusts(bizTrust) + '</div></header>' + businessBenefits() + process(true) + '<section class="section" id="estimate"><div class="wrap">' + sectionHeading(t('Wat zijn je bedrijfstelefoons waard?', 'What is your device batch worth?'), t('Pas het aantal en de gemiddelde leeftijd aan voor een voorbeeldberekening.', 'Adjust the quantity and average age for an illustrative estimate.')) + '<div class="fleet-quote reveal"><div class="fleet-controls"><div class="range-line"><label for="fleet">' + t('Aantal telefoons', 'Number of phones') + '</label><output id="fleet-count" for="fleet">50</output></div><input id="fleet" type="range" min="10" max="1000" step="10" value="50"><div class="range-limits"><span>10</span><span>1.000</span></div><strong>' + t('Hoe oud zijn de meeste?', 'How old are most devices?') + '</strong><div class="radios">' + [
            [
                220,
                t('Recent', 'Recent'),
                t('Maximaal 2 jaar', 'Up to 2 years')
            ],
            [
                110,
                t('Gemengd', 'Mixed'),
                t('Verschillende leeftijden', 'Different ages')
            ],
            [
                45,
                t('Ouder', 'Older'),
                t('3 jaar of ouder', '3 years or older')
            ]
        ].map(([v, h, d], i)=>'<label class="choice"><input type="radio" name="age" value="' + v + '" ' + (i === 1 ? 'checked' : '') + '><strong>' + h + '</strong><small>' + d + '</small></label>').join('') + '</div></div><div class="fleet-result"><span class="label">' + t('Voorbeeldwaarde · geen echt bod', 'Example value · not a real offer') + '</span><output id="fleet-value">' + money(5500) + '</output><div class="co2" id="fleet-carbon"></div><p>' + t('Een definitieve offerte vereist model, opslag en werkelijke conditie van ieder toestel.', 'A final quote requires the model, storage and actual condition of each device.') + '</p>' + btn(quoteLabel, 'mailto:info@phonecycle.com?subject=' + encodeURIComponent(t('Zakelijke offerte', 'Business quote')), 'primary') + '</div></div></div></section><section class="section-tight"><div class="wrap">' + sectionHeading(t('Voor teams die telefoons beheren', 'For every team.'), t('Van IT-beheer tot inkoop en duurzaamheidsrapportage.', 'From IT management to procurement and sustainability reporting.')) + '<div class="team-grid">' + [
            [
                'grid',
                t('IT & werkplek', 'IT & workplace'),
                t('Vervang toestellen zonder losse verkoopacties.', 'Replace devices without individual selling tasks.')
            ],
            [
                'wallet',
                t('Finance & inkoop', 'Finance & procurement'),
                t('Een duidelijk overzicht van waarde en betaling.', 'A clear value and payment overview.')
            ],
            [
                'cycle',
                t('Duurzaamheid', 'Sustainability'),
                t('Geef toestellen een tweede gebruiksfase.', 'Give devices a second use phase.')
            ],
            [
                'shield',
                t('Lease & MDM', 'Lease & MDM'),
                t('Een partner voor teruggekomen apparatuur.', 'A partner for returned equipment.')
            ]
        ].map((x)=>feature(x[0], x[1], x[2])).join('') + '</div></div></section>' + impact() + faq(true) + cta(true);
    const iphones = [
        {
            name: 'iPhone 11',
            base: 95,
            storage: [
                64,
                128,
                256
            ]
        },
        {
            name: 'iPhone 11 Pro',
            base: 115,
            storage: [
                64,
                256,
                512
            ]
        },
        {
            name: 'iPhone 11 Pro Max',
            base: 140,
            storage: [
                64,
                256,
                512
            ]
        },
        {
            name: 'iPhone 12',
            base: 145,
            storage: [
                64,
                128,
                256
            ]
        },
        {
            name: 'iPhone 12 Mini',
            base: 110,
            storage: [
                64,
                128,
                256
            ]
        },
        {
            name: 'iPhone 12 Pro',
            base: 185,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'iPhone 12 Pro Max',
            base: 225,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'iPhone 13 Mini',
            base: 180,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'iPhone 13',
            base: 220,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'iPhone 13 Pro',
            base: 285,
            storage: [
                128,
                256,
                512,
                1024
            ]
        },
        {
            name: 'iPhone 13 Pro Max',
            base: 330,
            storage: [
                128,
                256,
                512,
                1024
            ]
        },
        {
            name: 'iPhone 14',
            base: 260,
            storage: [
                128,
                256,
                512
            ],
            photo: pictures.p14
        },
        {
            name: 'iPhone 14 Plus',
            base: 280,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'iPhone 14 Pro',
            base: 335,
            storage: [
                128,
                256,
                512,
                1024
            ],
            photo: pictures.p14pro
        },
        {
            name: 'iPhone 14 Pro Max',
            base: 400,
            storage: [
                128,
                256,
                512,
                1024
            ]
        },
        {
            name: 'iPhone 15',
            base: 315,
            storage: [
                128,
                256,
                512
            ],
            photo: pictures.p15
        },
        {
            name: 'iPhone 15 Plus',
            base: 350,
            storage: [
                128,
                256,
                512
            ],
            photo: pictures.p15plus
        },
        {
            name: 'iPhone 15 Pro',
            base: 450,
            storage: [
                128,
                256,
                512,
                1024
            ],
            photo: pictures.p15pro
        },
        {
            name: 'iPhone 15 Pro Max',
            base: 515,
            storage: [
                256,
                512,
                1024
            ],
            photo: pictures.p15promax
        },
        {
            name: 'iPhone SE 2020',
            base: 55,
            storage: [
                64,
                128,
                256
            ]
        },
        {
            name: 'iPhone SE 2022',
            base: 115,
            storage: [
                64,
                128,
                256
            ]
        },
        {
            name: 'iPhone 16',
            base: 440,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'iPhone 16e',
            base: 320,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'iPhone 16 Plus',
            base: 500,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'iPhone 16 Pro',
            base: 615,
            storage: [
                128,
                256,
                512,
                1024
            ]
        },
        {
            name: 'iPhone 16 Pro Max',
            base: 700,
            storage: [
                256,
                512,
                1024
            ]
        },
        {
            name: 'iPhone 17',
            base: 610,
            storage: [
                256,
                512
            ]
        },
        {
            name: 'iPhone 17e',
            base: 480,
            storage: [
                256,
                512
            ]
        },
        {
            name: 'iPhone Air',
            base: 670,
            storage: [
                256,
                512,
                1024
            ]
        },
        {
            name: 'iPhone 17 Pro',
            base: 790,
            storage: [
                256,
                512,
                1024
            ]
        },
        {
            name: 'iPhone 17 Pro Max',
            base: 870,
            storage: [
                256,
                512,
                1024,
                2048
            ]
        },
        {
            name: 'iPhone 18 Pro',
            base: 930,
            storage: [
                256,
                512,
                1024,
                2048
            ]
        },
        {
            name: 'iPhone 18 Pro Max',
            base: 1000,
            storage: [
                256,
                512,
                1024,
                2048
            ],
            photo: pictures.p18max
        }
    ];
    const samsung = [
        {
            name: 'Galaxy S21',
            base: 100,
            storage: [
                128,
                256
            ]
        },
        {
            name: 'Galaxy S21 Ultra',
            base: 170,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'Galaxy S22',
            base: 150,
            storage: [
                128,
                256
            ]
        },
        {
            name: 'Galaxy S22 Ultra',
            base: 225,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'Galaxy S23',
            base: 235,
            storage: [
                128,
                256
            ]
        },
        {
            name: 'Galaxy S23 Plus',
            base: 280,
            storage: [
                256,
                512
            ]
        },
        {
            name: 'Galaxy S23 Ultra',
            base: 335,
            storage: [
                256,
                512,
                1024
            ]
        },
        {
            name: 'Galaxy S24',
            base: 300,
            storage: [
                128,
                256
            ]
        },
        {
            name: 'Galaxy S24 Plus',
            base: 360,
            storage: [
                256,
                512
            ]
        },
        {
            name: 'Galaxy S24 Ultra',
            base: 450,
            storage: [
                256,
                512,
                1024
            ]
        },
        {
            name: 'Galaxy S25',
            base: 430,
            storage: [
                128,
                256,
                512
            ]
        },
        {
            name: 'Galaxy S25 Plus',
            base: 500,
            storage: [
                256,
                512
            ]
        },
        {
            name: 'Galaxy S25 Ultra',
            base: 630,
            storage: [
                256,
                512,
                1024
            ]
        },
        {
            name: 'Galaxy Z Flip 5',
            base: 230,
            storage: [
                256,
                512
            ]
        },
        {
            name: 'Galaxy Z Flip 6',
            base: 320,
            storage: [
                256,
                512
            ]
        },
        {
            name: 'Galaxy Z Fold 5',
            base: 380,
            storage: [
                256,
                512,
                1024
            ]
        },
        {
            name: 'Galaxy Z Fold 6',
            base: 530,
            storage: [
                256,
                512,
                1024
            ]
        },
        {
            name: 'Galaxy A54',
            base: 75,
            storage: [
                128,
                256
            ]
        },
        {
            name: 'Galaxy A55',
            base: 110,
            storage: [
                128,
                256
            ]
        }
    ];
    const catalogPhotoPositions = {
        "iPhone 11": [
            0,
            0
        ],
        "iPhone 11 Pro": [
            1,
            0
        ],
        "iPhone 11 Pro Max": [
            2,
            0
        ],
        "iPhone 12": [
            3,
            0
        ],
        "iPhone 12 Mini": [
            4,
            0
        ],
        "iPhone 12 Pro": [
            5,
            0
        ],
        "iPhone 12 Pro Max": [
            6,
            0
        ],
        "iPhone 13 Mini": [
            7,
            0
        ],
        "iPhone 13": [
            0,
            1
        ],
        "iPhone 13 Pro": [
            1,
            1
        ],
        "iPhone 13 Pro Max": [
            2,
            1
        ],
        "iPhone 14": [
            3,
            1
        ],
        "iPhone 14 Plus": [
            4,
            1
        ],
        "iPhone 14 Pro": [
            5,
            1
        ],
        "iPhone 14 Pro Max": [
            6,
            1
        ],
        "iPhone 15": [
            7,
            1
        ],
        "iPhone 15 Plus": [
            0,
            2
        ],
        "iPhone 15 Pro": [
            1,
            2
        ],
        "iPhone 15 Pro Max": [
            2,
            2
        ],
        "iPhone SE 2022": [
            3,
            2
        ],
        "iPhone SE 2020": [
            4,
            2
        ],
        "iPhone 16": [
            5,
            2
        ],
        "iPhone 16e": [
            6,
            2
        ],
        "iPhone 16 Plus": [
            7,
            2
        ],
        "iPhone 16 Pro": [
            0,
            3
        ],
        "iPhone 16 Pro Max": [
            1,
            3
        ],
        "iPhone 17": [
            2,
            3
        ],
        "iPhone 17e": [
            3,
            3
        ],
        "iPhone Air": [
            4,
            3
        ],
        "iPhone 17 Pro": [
            5,
            3
        ],
        "iPhone 17 Pro Max": [
            6,
            3
        ],
        "iPhone 18 Pro": [
            7,
            3
        ],
        "Galaxy S21": [
            0,
            4
        ],
        "Galaxy S21 Ultra": [
            1,
            4
        ],
        "Galaxy S22": [
            2,
            4
        ],
        "Galaxy S22 Ultra": [
            3,
            4
        ],
        "Galaxy S23": [
            4,
            4
        ],
        "Galaxy S23 Plus": [
            5,
            4
        ],
        "Galaxy S23 Ultra": [
            6,
            4
        ],
        "Galaxy S24": [
            7,
            4
        ],
        "Galaxy S24 Plus": [
            0,
            5
        ],
        "Galaxy S24 Ultra": [
            1,
            5
        ],
        "Galaxy S25": [
            2,
            5
        ],
        "Galaxy S25 Plus": [
            3,
            5
        ],
        "Galaxy S25 Ultra": [
            4,
            5
        ],
        "Galaxy Z Flip 5": [
            5,
            5
        ],
        "Galaxy Z Flip 6": [
            6,
            5
        ],
        "Galaxy Z Fold 5": [
            7,
            5
        ],
        "Galaxy Z Fold 6": [
            0,
            6
        ],
        "Galaxy A54": [
            1,
            6
        ],
        "Galaxy A55": [
            2,
            6
        ],
        "iPhone 18 Pro Max": [
            3,
            6
        ]
    };
    const photoTile = (name)=>{
        const pos = catalogPhotoPositions[name];
        return pos ? '<span class="model-photo-sprite" role="img" aria-label="' + esc(name) + '" style="--col:' + pos[0] + ';--row:' + pos[1] + '"></span>' : '';
    };
    let answers = {};
    let current = 0;
    let done = false;
    const keys = [
        'brand',
        'model',
        'storage',
        'battery',
        'functions',
        'screenIssues',
        'screenDamage',
        'screenWear',
        'sides',
        'back',
        'review',
        'shipping',
        'details'
    ];
    const activeKeys = ()=>answers.screenDamage && answers.screenDamage !== 'none' ? keys.filter((x)=>x !== 'screenWear') : keys;
    const selectedModel = ()=>[
            ...iphones,
            ...samsung
        ].find((m)=>m.name === answers.model);
    const gb = (x)=>Number(x) >= 1024 ? Number(x) / 1024 + ' TB' : x + ' GB';
    const tests = [
        [
            'power',
            t('Gaat het toestel normaal aan en uit?', 'Does the device turn on and off normally?'),
            t('Controleer of de telefoon opstart en aan blijft.', 'Check that it starts and stays on.')
        ],
        [
            'network',
            t('Werkt mobiele netwerkverbinding?', 'Does the mobile network connection work?'),
            t('Controleer of je kunt bellen en mobiele data kunt gebruiken.', 'Check that you can call and use mobile data.')
        ],
        [
            'biometric',
            t('Werkt Face ID of de vingersensor?', 'Does Face ID or fingerprint recognition work?'),
            t('Probeer je toestel biometrisch te ontgrendelen.', 'Try unlocking your phone biometrically.')
        ],
        [
            'frontcam',
            t('Werkt de frontcamera?', 'Does the front camera work?'),
            t('Open de camera-app en test de selfiecamera.', 'Open the camera app and test the selfie camera.')
        ],
        [
            'rearcam',
            t('Werkt de achtercamera?', 'Does the rear camera work?'),
            t('Controleer of het beeld scherp en stabiel is.', 'Check that the image is sharp and stable.')
        ],
        [
            'speaker',
            t('Werkt de oorspeaker?', 'Does the earpiece work?'),
            t('Test of je iemand tijdens het bellen goed kunt verstaan.', 'Test whether you can hear someone clearly during a call.')
        ]
    ];
    const wear = [
        [
            'heavy',
            t('Zwaar beschadigd', 'Heavily damaged'),
            t('Barsten, vervorming of flinke beschadigingen.', 'Cracks, deformation or substantial damage.')
        ],
        [
            'clear',
            t('Duidelijke gebruikssporen', 'Visible wear'),
            t('Zichtbare krassen of deuken.', 'Visible scratches or dents.')
        ],
        [
            'light',
            t('Lichte gebruikssporen', 'Light wear'),
            t('Enkele kleine krassen of slijtage.', 'A few small scratches or signs of wear.')
        ],
        [
            'minimal',
            t('Minimale gebruikssporen', 'Minimal wear'),
            t('Alleen kleine sporen onder bepaald licht.', 'Small marks visible only under certain lighting.')
        ],
        [
            'mint',
            t('Zo goed als nieuw', 'Like new'),
            t('Geen zichtbare beschadigingen.', 'No visible damage.')
        ]
    ];
    const screenDamage = [
        [
            'cracked',
            t('Gebarsten scherm', 'Cracked screen'),
            t('Je ziet één of meer duidelijke barsten.', 'One or more obvious cracks.')
        ],
        [
            'damaged',
            t('Beschadigd scherm', 'Damaged screen'),
            t('Andere zichtbare beschadiging.', 'Other visible damage.')
        ],
        [
            'scratched',
            t('Zwaar bekrast', 'Deeply scratched'),
            t('Diepe of veel krassen.', 'Deep or numerous scratches.')
        ],
        [
            'none',
            t('Geen schade', 'No damage'),
            t('Het scherm is intact.', 'The screen is intact.')
        ]
    ];
    const screenIssues = [
        [
            'burn',
            t('Strepen of inbranding', 'Lines or screen burn-in')
        ],
        [
            'pixels',
            t('Dode pixels', 'Dead pixels')
        ],
        [
            'spots',
            t('Lichte vlekken', 'Bright spots')
        ],
        [
            'none',
            t('Geen van deze', 'None of these')
        ]
    ];
    const shipOptions = [
        [
            'post',
            t('Gratis verzendlabel', 'Free shipping label'),
            t('Verstuur je toestel via PostNL met de instructies van PhoneCycle.', 'Ship your device via PostNL with PhoneCycle’s instructions.')
        ],
        [
            'drop',
            t('Zelf inleveren', 'Drop off in person'),
            t('Breng het toestel naar een officieel inleverpunt.', 'Bring the device to an official drop-off point.')
        ]
    ];
    const estimate = ()=>{
        const m = selectedModel();
        if (!m || !answers.storage) return null;
        let price = m.base + Math.max(0, m.storage.indexOf(+answers.storage)) * 25;
        if (answers.battery === 'known' && +answers.batteryPercent < 80) price *= .78;
        for (const [k] of tests)if (answers[k] === 'no') price *= k === 'power' ? .35 : .89;
        if (answers.screenIssues && answers.screenIssues !== 'none') price *= .64;
        price *= ({
            cracked: .52,
            damaged: .65,
            scratched: .76,
            none: 1
        })[answers.screenDamage] || 1;
        for (const k of [
            'screenWear',
            'sides',
            'back'
        ])price *= ({
            heavy: .70,
            clear: .86,
            light: .94,
            minimal: .98,
            mint: 1
        })[answers[k]] || 1;
        return Math.max(0, Math.round(price / 5) * 5);
    };
    const title = (h, p = '')=>'<h2 tabindex="-1" id="question-title">' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '');
    const choice = (key, opt, extra = '')=>'<label class="choice ' + extra + '"><input type="radio" name="' + esc(key) + '" value="' + esc(opt[0]) + '" ' + (answers[key] === opt[0] ? 'checked' : '') + '><strong>' + esc(opt[1]) + '</strong>' + (opt[2] ? '<small>' + esc(opt[2]) + '</small>' : '') + '</label>';
    const choices = (key, opts, one = false)=>'<div class="options-grid ' + (one ? 'one' : '') + '">' + opts.map((o)=>choice(key, o)).join('') + '</div>';
    const modelChoices = ()=>'<div class="search-wrap"><input id="model-search" type="search" placeholder="' + t('Zoek je model…', 'Search your model…') + '" aria-label="' + t('Zoek je model', 'Search model') + '"></div><div class="options-grid models" id="model-list">' + (answers.brand === 'Samsung' ? samsung : iphones).map((m)=>'<label class="choice model-option" data-model="' + esc(m.name.toLowerCase()) + '"><input type="radio" name="model" value="' + esc(m.name) + '" ' + (answers.model === m.name ? 'checked' : '') + '>' + photoTile(m.name) + '<strong>' + esc(m.name) + '</strong></label>').join('') + '</div><p id="no-model" hidden>' + t('Geen model gevonden. Probeer een andere zoekterm.', 'No model found. Try another search term.') + '</p>';
    const optionLabel = (k, v)=>{
        const map = {
            screenDamage,
            screenWear: wear,
            sides: wear,
            back: wear,
            shipping: shipOptions
        };
        return map[k]?.find((o)=>o[0] === v)?.[1] || v;
    };
    const summary = ()=>{
        const rows = [
            [
                t('Toestel', 'Device'),
                answers.model || '—'
            ],
            [
                t('Opslag', 'Storage'),
                gb(answers.storage)
            ],
            [
                t('Batterij', 'Battery'),
                answers.battery === 'known' ? answers.batteryPercent + '%' : t('Niet gecontroleerd', 'Not checked')
            ],
            [
                t('Functies', 'Functions'),
                tests.every(([k])=>answers[k] === 'yes') ? t('Alles werkt', 'All working') : t('Afwijkingen aangegeven', 'Issues reported')
            ],
            [
                t('Schermproblemen', 'Screen issues'),
                (answers.screenIssues || 'none').split(',').map((v)=>screenIssues.find((o)=>o[0] === v)?.[1] || v).join(', ')
            ],
            [
                t('Schermschade', 'Screen damage'),
                optionLabel('screenDamage', answers.screenDamage)
            ],
            ...answers.screenDamage === 'none' ? [
                [
                    t('Schermslijtage', 'Screen wear'),
                    optionLabel('screenWear', answers.screenWear)
                ]
            ] : [],
            [
                t('Zijkanten', 'Sides'),
                optionLabel('sides', answers.sides)
            ],
            [
                t('Achterkant', 'Back'),
                optionLabel('back', answers.back)
            ]
        ];
        return '<div class="summary-table">' + rows.map(([k, v])=>'<div class="summary-row"><span>' + esc(k) + '</span><strong>' + esc(v) + '</strong></div>').join('') + '<div class="summary-row total"><strong>' + t('Demo-indicatie', 'Demo estimate') + '</strong><strong>' + money(estimate() || 0) + '</strong></div></div>';
    };
    const field = (key, label, type = 'text', placeholder = '')=>'<div class="field"><label for="' + key + '">' + label + '</label><input id="' + key + '" name="' + key + '" type="' + type + '" placeholder="' + esc(placeholder) + '" required autocomplete="off" /></div>';
    const detailsForm = ()=>title(t('Rond je demo af', 'Complete your demo'), t('Gebruik alleen fictieve gegevens. Dit formulier verstuurt niets en plaatst geen verkoopaanvraag.', 'Use fictional details only. This form sends nothing and does not create a sale request.')) + '<button type="button" class="btn secondary" id="demo-fill" style="margin-top:16px">' + t('Vul fictieve testgegevens in', 'Fill in fictional test details') + '</button><div class="field-set"><h3>' + t('Persoonlijke gegevens', 'Personal information') + '</h3><div class="two-fields">' + field('firstName', t('Voornaam', 'First name')) + field('lastName', t('Achternaam', 'Last name')) + field('email', t('E-mailadres', 'Email'), 'email', 'demo@example.com') + field('phone', t('Telefoonnummer', 'Phone number'), 'tel') + '</div></div><div class="field-set"><h3>' + t('Adres', 'Address') + '</h3><div class="two-fields">' + field('street', t('Straat', 'Street')) + field('house', t('Huisnummer', 'House number')) + field('zip', t('Postcode', 'Postal code')) + field('city', t('Plaats', 'City')) + '</div></div><p class="wizard-notice">' + t('Er wordt geen verzendlabel gegenereerd. Voor een echte verkoop ga je naar de officiële PhoneCycle-website.', 'No shipping label will be generated. For a real sale, go to the official PhoneCycle website.') + ' <a class="link-arrow" href="' + official('sell') + '">' + t('Officieel verkopen', 'Sell on the official site') + ' ' + svgIcon('arrow') + '</a></p>';
    const stepContent = (key)=>{
        switch(key){
            case 'brand':
                return title(t('Kies het merk van je telefoon', 'Choose your phone brand'), t('Start met je toestel.', 'Start with your device.')) + '<div class="options-grid">' + [
                    [
                        'Apple',
                        'Apple',
                        'phone'
                    ],
                    [
                        'Samsung',
                        'Samsung',
                        'phone'
                    ]
                ].map(([v, h, s])=>'<label class="choice brand-choice"><input type="radio" name="brand" value="' + v + '" ' + (answers.brand === v ? 'checked' : '') + '><span class="brand-symbol">' + '<img src="' + assetDevice + (v === 'Apple' ? 'apple.png' : 'samsung.svg') + '" alt="' + h + '" decoding="async">' + '</span><strong>' + h + '</strong></label>').join('') + '</div>';
            case 'model':
                return title(t('Welk model heb je?', 'Which model do you have?'), t('Zoek of selecteer je toestel.', 'Search or select your device.')) + modelChoices();
            case 'storage':
                return title(t('Hoeveel opslag heeft je telefoon?', 'How much storage does your phone have?'), t('Kijk bij de toestelgegevens in je instellingen.', 'Check the device information in your settings.')) + choices('storage', (selectedModel()?.storage || [
                    128,
                    256,
                    512
                ]).map((s)=>[
                        String(s),
                        gb(s)
                    ]));
            case 'battery':
                return title(t('Wat is de batterijconditie?', 'What is the battery health?'), t('Controleer de maximale capaciteit in de batterij-instellingen, indien beschikbaar.', 'Check maximum capacity in battery settings, if available.')) + choices('battery', [
                    [
                        'known',
                        t('Batterijconditie invullen', 'Enter battery health')
                    ],
                    [
                        'unknown',
                        t('Kan ik niet controleren', 'I cannot check')
                    ]
                ], true) + '<div class="field" id="battery-field" ' + (answers.battery === 'known' ? '' : 'hidden') + ' style="margin-top:19px"><label for="batteryPercent">' + t('Maximale capaciteit (%)', 'Maximum capacity (%)') + '</label><input type="number" id="batteryPercent" name="batteryPercent" min="1" max="100" step="1" value="' + esc(answers.batteryPercent || '') + '" placeholder="85"></div>';
            case 'functions':
                return title(t('Werken alle functies?', 'Do all functions work?'), t('Geef voor elk onderdeel aan of het werkt.', 'Indicate whether each function works.')) + '<div style="margin-top:18px">' + tests.map(([k, q, d])=>'<fieldset class="question"><legend>' + q + '</legend><p>' + d + '</p><div class="choices-inline">' + choice(k, [
                        'yes',
                        t('Ja', 'Yes')
                    ]) + choice(k, [
                        'no',
                        t('Nee', 'No')
                    ]) + '</div></fieldset>').join('') + '</div>';
            case 'screenIssues':
                return title(t('Heeft het scherm beeldproblemen?', 'Does the display have image issues?'), t('Selecteer alle problemen die je ziet, of geen.', 'Select all issues you see, or none.')) + '<div class="options-grid one">' + screenIssues.map(([v, l])=>'<label class="choice"><input type="checkbox" name="screenIssues" value="' + v + '" ' + ((answers.screenIssues || '').split(',').includes(v) ? 'checked' : '') + '><strong>' + l + '</strong></label>').join('') + '</div>';
            case 'screenDamage':
                return title(t('Is het scherm beschadigd?', 'Is the screen damaged?'), t('Bekijk het toestel bij goed licht.', 'Inspect the device in good lighting.')) + choices('screenDamage', screenDamage, true);
            case 'screenWear':
                return title(t('Hoe ziet je scherm eruit?', 'How does the screen look?'), t('Let op lichte krasjes en gebruikssporen.', 'Look for minor scratches or signs of wear.')) + choices('screenWear', wear.slice(1), true);
            case 'sides':
                return title(t('Hoe zien de randen eruit?', 'What condition are the edges in?'), t('Controleer ook de hoeken en oplaadpoort.', 'Check the corners and charging port too.')) + choices('sides', wear, true);
            case 'back':
                return title(t('Hoe ziet de achterkant eruit?', 'What condition is the back in?'), t('Let op de behuizing en de cameralenzen.', 'Inspect the casing and camera lenses.')) + choices('back', wear, true);
            case 'review':
                return title(t('Controleer jouw telefoon', 'Review your device'), t('Je kunt teruggaan om antwoorden aan te passen.', 'Go back to edit any answers.')) + summary();
            case 'shipping':
                return title(t('Hoe wil je het toestel inleveren?', 'How would you like to hand over the device?'), t('In de echte verkoopflow heb je veertien dagen om het toestel in te leveren.', 'In the real selling flow you have fourteen days to hand over the device.')) + choices('shipping', shipOptions, true) + '<p class="wizard-notice">' + t('Stuur geen telefoon met een opgezwollen, beschadigde of oververhitte batterij op. Neem contact op met PhoneCycle.', 'Do not ship a phone with a swollen, damaged or overheating battery. Contact PhoneCycle.') + '</p>';
            case 'details':
                return detailsForm();
            default:
                return '';
        }
    };
    const sell = ()=>'<section class="page-head"><div class="wrap"><div class="eyebrow">' + t('Verkoopwizard · demonstratie', 'Selling wizard · demonstration') + '</div><h1>' + t('Wat is je telefoon waard?', 'What is your phone worth?') + '</h1><p class="subhead">' + t('Van merk en model tot een volledige conditiecheck. Je ziet een voorbeeldindicatie die verandert met je antwoorden.', 'From brand and model to a full condition assessment. See an illustrative estimate that changes with your answers.') + '</p></div></section><section class="wrap wizard-wrap"><form id="wizard" class="wizard-box" autocomplete="off"><div class="wizard-top"><div class="topline"><button type="button" class="back-top" id="top-back">' + svgIcon('back') + ' ' + t('Stoppen', 'Exit') + '</button><span id="step-counter"></span></div><div class="progress-track" role="progressbar" aria-label="' + t('Voortgang', 'Progress') + '" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill"></div></div></div><div class="wizard-content" id="wizard-content"></div><div class="wizard-actions"><button type="button" class="btn secondary" id="prev">' + svgIcon('back') + ' ' + t('Stoppen', 'Exit') + '</button><button type="submit" class="btn teal" id="next">' + t('Volgende', 'Next') + ' ' + arrow + '</button></div></form><aside class="wizard-aside"><div class="quote-panel"><div class="label">' + t('Geschatte waarde · demo', 'Estimated value · demo') + '</div><div class="estimate" id="price" aria-live="polite">—</div><p>' + t('Illustratieve prijzen, geen officieel bod of uitbetaling.', 'Illustrative prices, not an official offer or payout.') + '</p><div class="selected-device-preview" id="aside-device" hidden></div><div class="selected-model" id="aside-model"></div></div><div class="aside-benefits">' + consumerTrust.map(([i, l])=>'<div>' + icon(i) + l + '</div>').join('') + '</div></aside></section>';
    function validStep(k) {
        if (k === 'functions') return tests.every(([q])=>!!answers[q]);
        if (k === 'battery') return answers.battery === 'unknown' || answers.battery === 'known' && Number(answers.batteryPercent) >= 1 && Number(answers.batteryPercent) <= 100;
        if (k === 'review' || k === 'details') return true;
        return !!answers[k];
    }
    function updateAside() {
        const p = estimate();
        document.querySelector('#price').textContent = p === null ? '—' : money(p);
        const preview = document.querySelector('#aside-device');
        const model = selectedModel();
        if (preview) {
            preview.hidden = !model;
            preview.innerHTML = model ? photoTile(model.name) : '';
        }
        document.querySelector('#aside-model').textContent = answers.model ? answers.model + (answers.storage ? ' · ' + gb(answers.storage) : '') : t('Selecteer een toestel', 'Select a device');
    }
    function renderWizard(focus = false) {
        const steps = activeKeys();
        current = Math.min(current, steps.length - 1);
        const k = steps[current];
        const form = document.querySelector('#wizard');
        const box = document.querySelector('#wizard-content');
        const next = document.querySelector('#next');
        const back = document.querySelector('#prev');
        const topBack = document.querySelector('#top-back');
        document.querySelector('#step-counter').textContent = t('Stap ', 'Step ') + (current + 1) + t(' van ', ' of ') + steps.length;
        const progress = Math.round((current + 1) / steps.length * 100);
        document.querySelector('.progress-fill').style.width = progress + '%';
        document.querySelector('.progress-track').setAttribute('aria-valuenow', String(progress));
        next.innerHTML = (k === 'details' ? t('Voltooi demo', 'Finish demo') : t('Volgende', 'Next')) + ' ' + arrow;
        back.innerHTML = svgIcon('back') + ' ' + (current === 0 ? t('Stoppen', 'Exit') : t('Terug', 'Back'));
        topBack.innerHTML = back.innerHTML;
        box.innerHTML = stepContent(k);
        next.disabled = !validStep(k);
        updateAside();
        if (focus) {
            box.querySelector('#question-title')?.focus({
                preventScroll: true
            });
            const rect = form.getBoundingClientRect();
            if (innerWidth < 760 || rect.top < 105 || rect.top > innerHeight * .45) form.scrollIntoView({
                block: 'start',
                behavior: 'smooth'
            });
        }
        const search = box.querySelector('#model-search');
        search?.addEventListener('input', ()=>{
            let count = 0;
            box.querySelectorAll('[data-model]').forEach((n)=>{
                const show = n.dataset.model.includes(search.value.trim().toLowerCase());
                n.hidden = !show;
                if (show) count++;
            });
            const no = box.querySelector('#no-model');
            if (no) no.hidden = count > 0;
        });
        box.querySelector('#demo-fill')?.addEventListener('click', ()=>{
            const sample = {
                firstName: 'Demo',
                lastName: 'Gebruiker',
                email: 'demo@example.com',
                phone: '0612345678',
                street: 'Voorbeeldstraat',
                house: '1',
                zip: '1234 AB',
                city: 'Demostad'
            };
            Object.entries(sample).forEach(([id, value])=>{
                const input = box.querySelector('#' + id);
                if (input) input.value = value;
            });
        });
    }
    function clearAfter(k) {
        if (k === 'brand') {
            for (const name of Object.keys(answers))if (name !== 'brand') delete answers[name];
        }
        if (k === 'model') {
            delete answers.storage;
            for (const key of [
                'battery',
                'batteryPercent',
                'screenIssues',
                'screenDamage',
                'screenWear',
                'sides',
                'back',
                'shipping',
                ...tests.map((x)=>x[0])
            ])delete answers[key];
        }
        if (k === 'screenDamage' && answers.screenDamage !== 'none') delete answers.screenWear;
    }
    function initWizard() {
        const candidate = new URLSearchParams(location.search).get('model');
        if (candidate && [
            ...iphones,
            ...samsung
        ].some((m)=>m.name === candidate)) {
            answers.brand = iphones.some((m)=>m.name === candidate) ? 'Apple' : 'Samsung';
            answers.model = candidate;
            current = 2;
        }
        const form = document.querySelector('#wizard');
        const handle = (event)=>{
            const el = event.target;
            if (!(el instanceof HTMLInputElement) || !el.name || activeKeys()[current] === 'details') return;
            if (el.name === 'screenIssues') {
                const checks = [
                    ...form.querySelectorAll('[name="screenIssues"]')
                ];
                if (el.checked && el.value === 'none') checks.filter((c)=>c !== el).forEach((c)=>c.checked = false);
                else if (el.checked) checks.find((c)=>c.value === 'none').checked = false;
                answers.screenIssues = checks.filter((c)=>c.checked).map((c)=>c.value).join(',');
            } else if (el.type === 'radio' || el.name === 'batteryPercent') {
                const changed = answers[el.name] !== el.value;
                answers[el.name] = el.value;
                if (changed) clearAfter(el.name);
            }
            if (el.name === 'battery') {
                const b = form.querySelector('#battery-field');
                if (b) b.hidden = answers.battery !== 'known';
            }
            form.querySelector('#next').disabled = !validStep(activeKeys()[current]);
            updateAside();
        };
        form.addEventListener('change', handle);
        form.addEventListener('input', (e)=>{
            if (e.target.name === 'batteryPercent') handle(e);
        });
        const back = ()=>{
            if (current === 0) {
                location.href = path('home');
                return;
            }
            current--;
            renderWizard(true);
        };
        form.querySelector('#prev').addEventListener('click', back);
        form.querySelector('#top-back').addEventListener('click', back);
        form.addEventListener('submit', (e)=>{
            e.preventDefault();
            const k = activeKeys()[current];
            if (!validStep(k) || done) return;
            if (k === 'details') {
                if (!form.reportValidity()) return;
                done = true;
                form.querySelector('#wizard-content').innerHTML = '<div class="success-screen"><div class="success-icon">' + svgIcon('check') + '</div><h2>' + t('Demo voltooid!', 'Demo completed!') + '</h2><p>' + t('Je hebt de volledige verkoopflow getest. Er is geen echte aanvraag verstuurd en er is geen geld overgemaakt.', 'You completed the whole selling flow. No real request was sent and no money was transferred.') + '</p><div class="actions">' + btn(t('Echt verkopen', 'Sell for real'), official('sell'), 'teal') + btn(t('Opnieuw testen', 'Test again'), path('sell'), 'secondary') + '</div></div>';
                form.querySelector('.wizard-actions').hidden = true;
                form.querySelector('.wizard-top').hidden = true;
            } else {
                current++;
                renderWizard(true);
            }
        });
        renderWizard();
    }
    const legal = ()=>{
        const terms = page === 'terms';
        const h = terms ? t('Algemene voorwaarden', 'Terms & conditions') : t('Privacybeleid', 'Privacy policy');
        const topics = terms ? [
            [
                t('Wie kan een telefoon verkopen?', 'Who may sell a phone?'),
                t('De officiële voorwaarden beschrijven leeftijd, woonplaats, eigendom en verkoopbevoegdheid.', 'The official terms describe age, residence, ownership and permission to sell.')
            ],
            [
                t('Indicatie en echte prijs', 'Estimate and actual offer'),
                t('Een echte prijs is afhankelijk van de opgegeven specificaties, conditie en fysieke controle. Een demo-indicatie is geen bindend aanbod.', 'An actual offer depends on specifications, condition and physical inspection. A demo estimate is not binding.')
            ],
            [
                t('Verzending en controle', 'Shipping and inspection'),
                t('Bij een officiële verkoop gelden de verzendinstructies, termijnen en het controleproces van PhoneCycle.', 'Official sales follow PhoneCycle’s shipping instructions, timelines and inspection process.')
            ],
            [
                t('Uitbetaling en eigendom', 'Payment and ownership'),
                t('Betaling, annulering, retourzending en eigendomsoverdracht worden afgehandeld via de echte PhoneCycle-omgeving.', 'Payment, cancellation, returns and transfer of ownership are handled through the real PhoneCycle service.')
            ],
            [
                t('Eigendom, accounts en verzending', 'Ownership, accounts and shipping'),
                t('Verkoop uitsluitend een eigen toestel dat niet geblokkeerd of gefinancierd is. Verwijder activeringssloten en simkaarten; volg de officiële verzendtermijn van 14 dagen.', 'Only sell a device you own that is not blocked or subject to financing. Remove activation locks and SIM cards; follow the official 14-day shipping period.')
            ],
            [
                t('Controle, retour en klachten', 'Inspection, returns and complaints'),
                t('Bij afwijkingen volgt een aangepast voorstel of gratis retour volgens de officiële voorwaarden. Contact: info@phonecycle.com.', 'If the condition differs, a revised proposal or free return follows under the official terms. Contact info@phonecycle.com.')
            ],
            [
                t('Aansprakelijkheid en toepasselijk recht', 'Liability and applicable law'),
                t('Lees de actuele officiële voorwaarden voor de volledige bepalingen over aansprakelijkheid, Nederlands recht en geschillen.', 'Read the current official terms for the full provisions on liability, Dutch law and disputes.')
            ]
        ] : [
            [
                t('Verwerking in dit redesignconcept', 'Processing in this redesign concept'),
                t('De demo heeft geen backend en verstuurt geen ingevulde verkoopgegevens. Ingevoerde testgegevens blijven op de pagina zolang deze geopend is en worden niet opgeslagen door deze applicatie.', 'This demo has no backend and sends no filled-in sale details. Entered test details remain on the page while it is open and are not stored by this application.')
            ],
            [
                t('Externe diensten', 'External services'),
                t('Afbeeldingen en lettertypen kunnen worden geladen vanaf de oorspronkelijke website of externe lettertypeprovider. De links naar PhoneCycle openen hun eigen omgeving.', 'Images and fonts may load from the original website or an external font provider. Links to PhoneCycle open their own environment.')
            ],
            [
                t('De officiële dienst', 'The official service'),
                t('PhoneCycle heeft een eigen privacybeleid over gegevens bij verkoop, verzending, controle, betaling, bewaartermijnen en je rechten. Gebruik de officiële pagina voor de volledige actuele informatie.', 'PhoneCycle has its own privacy policy covering data for sales, shipping, inspection, payment, retention and your rights. See the official page for complete current information.')
            ],
            [
                t('Bewaartermijn en rechten', 'Retention and rights'),
                t('De officiële dienst vermeldt een bewaartermijn van zeven jaar voor verkoopadministratie en beschrijft rechten op inzage, correctie, verwijdering en bezwaar. Raadpleeg de officiële tekst voor de precieze grondslagen.', 'The official service states a seven-year retention period for sales administration and describes access, correction, erasure and objection rights. See its official text for precise legal bases.')
            ],
            [
                t('Gegevens op het toestel', 'Data on the device'),
                t('Maak een back-up en reset het toestel voordat je het verstuurt. PhoneCycle beschrijft professioneel wissen in zijn officiële beleid.', 'Back up and reset your phone before sending it. PhoneCycle describes professional erasure in its official policy.')
            ]
        ];
        return '<section class="page-head"><div class="wrap"><div class="eyebrow">' + t('Juridische informatie', 'Legal information') + '</div><h1>' + h + '</h1><p class="subhead">' + t('Dit is een onafhankelijke KM-DEV ontwerpdemonstratie, geen officiële verkoopomgeving.', 'This is an independent KM-DEV design demonstration, not an official selling service.') + '</p></div></section><div class="wrap"><article class="legal"><div class="official"><h3>' + t('Lees de officiële versie', 'Read the official version') + '</h3><p>' + t('De voorwaarden en het beleid op phonecycle.nl zijn leidend voor echte transacties. Onderstaande informatie is uitsluitend een samenvattende demo.', 'The terms and policy on phonecycle.nl govern actual transactions. The information below is a demonstration summary only.') + '</p>' + btn(t('Officiële pagina openen', 'Open official page'), official(page), 'teal') + '</div>' + topics.map(([h, p])=>'<h2>' + h + '</h2><p>' + p + '</p>').join('') + '<div class="actions">' + btn(t('Terug naar home', 'Back to home'), path('home'), 'secondary') + '</div></article></div>';
    };
    function init() {
        app.innerHTML = loader + navigation() + '<main id="main">' + (page === 'home' ? home() : page === 'business' ? business() : page === 'sell' ? sell() : legal()) + '</main>' + footer();
        document.documentElement.classList.add('js');
        const menu = document.querySelector('.menu-button');
        const mobile = document.querySelector('.mobile-menu');
        menu.addEventListener('click', ()=>{
            const open = mobile.classList.toggle('open');
            menu.setAttribute('aria-expanded', String(open));
            menu.innerHTML = svgIcon(open ? 'close' : 'menu');
        });
        mobile.querySelectorAll('a').forEach((a)=>a.addEventListener('click', ()=>{
                mobile.classList.remove('open');
                menu.setAttribute('aria-expanded', 'false');
                menu.innerHTML = svgIcon('menu');
            }));
        const reveal = document.querySelectorAll('.reveal');
        if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver((entries)=>entries.forEach((e)=>{
                    if (e.isIntersecting) {
                        e.target.classList.add('visible');
                        obs.unobserve(e.target);
                    }
                }), {
                threshold: .08
            });
            reveal.forEach((x)=>obs.observe(x));
        } else reveal.forEach((x)=>x.classList.add('visible'));
        const updateScroll = ()=>{
            const max = document.documentElement.scrollHeight - innerHeight;
            document.querySelector('#progress-line').style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
        };
        addEventListener('scroll', updateScroll, {
            passive: true
        });
        addEventListener('resize', updateScroll);
        updateScroll();
        let seen = false;
        try {
            seen = sessionStorage.getItem('pc-intro-v5') === 'yes';
            sessionStorage.setItem('pc-intro-v5', 'yes');
        } catch  {}
        setTimeout(()=>document.querySelector('.loader')?.classList.add('done'), seen ? 0 : 340);
        document.querySelectorAll('[data-parallax]').forEach((v)=>{
            if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
                v.addEventListener('pointermove', (e)=>{
                    const r = v.getBoundingClientRect();
                    v.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5) * 24 + 'px');
                    v.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5) * 18 + 'px');
                });
                v.addEventListener('pointerleave', ()=>{
                    v.style.setProperty('--px', '0px');
                    v.style.setProperty('--py', '0px');
                });
            }
        });
        document.querySelectorAll('[data-process]').forEach((el)=>{
            const biz = el.dataset.process === 'business';
            const steps = biz ? businessSteps : consumerSteps;
            const tabs = [
                ...el.querySelectorAll('[role=tab]')
            ];
            const panel = el.querySelector('[role=tabpanel]');
            const select = (index, focus = false)=>{
                tabs.forEach((tab, i)=>{
                    tab.setAttribute('aria-selected', String(index === i));
                    tab.tabIndex = index === i ? 0 : -1;
                });
                panel.setAttribute('aria-labelledby', tabs[index].id);
                panel.dataset.activeStep = String(index);
                panel.innerHTML = '<div class="stage-art">' + stepVisual(index, biz) + '</div><div class="stage-copy"><h3>' + steps[index][0] + '</h3><p>' + steps[index][2] + '</p><ul class="process-facts">' + processFacts(biz, index).map((x)=>'<li>' + svgIcon('check') + x + '</li>').join('') + '</ul><div class="actions">' + btn(biz ? quoteLabel : sellLabel, biz ? 'mailto:info@phonecycle.com' : path('sell'), 'teal') + '</div></div>';
                if (focus) tabs[index].focus();
            };
            tabs.forEach((tab, i)=>{
                tab.addEventListener('click', ()=>select(i));
                tab.addEventListener('keydown', (e)=>{
                    if ([
                        'ArrowDown',
                        'ArrowUp',
                        'ArrowLeft',
                        'ArrowRight',
                        'Home',
                        'End'
                    ].includes(e.key)) {
                        e.preventDefault();
                        select(e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + ([
                            'ArrowDown',
                            'ArrowRight'
                        ].includes(e.key) ? 1 : -1) + tabs.length) % tabs.length, true);
                    }
                });
            });
            select(0);
        });
        if (page === 'business') {
            const range = document.querySelector('#fleet');
            const update = ()=>{
                const count = +range.value;
                const per = +(document.querySelector('[name=age]:checked')?.value || 110);
                document.querySelector('#fleet-count').textContent = String(count);
                document.querySelector('#fleet-value').textContent = money(count * per);
                document.querySelector('#fleet-carbon').textContent = t('Indicatieve CO₂-impact: ', 'Illustrative CO₂ impact: ') + (count * .07).toLocaleString(en ? 'en-IE' : 'nl-NL', {
                    maximumFractionDigits: 2
                }) + t(' ton', ' tonnes');
            };
            range.addEventListener('input', update);
            document.querySelectorAll('[name=age]').forEach((r)=>r.addEventListener('change', update));
            update();
        }
        if (page === 'sell') initWizard();
        document.addEventListener('error', (e)=>{
            const im = e.target;
            if (im instanceof HTMLImageElement) {
                if (im.dataset.fallback) {
                    const next = im.dataset.fallback;
                    im.dataset.fallback = im.dataset.fallback2 || '';
                    im.dataset.fallback2 = '';
                    im.src = next;
                    return;
                }
                if (im.classList.contains('flagship-photo') || im.classList.contains('viewer-photo')) {
                    const fallback = document.createElement('span');
                    fallback.className = 'product-image-unavailable';
                    fallback.textContent = t('Productfoto tijdelijk niet beschikbaar', 'Product photo temporarily unavailable');
                    im.replaceWith(fallback);
                    return;
                }
                if (im.classList.contains('stage-photo')) {
                    const fallback = document.createElement('div');
                    fallback.className = 'image-fallback';
                    fallback.textContent = im.alt;
                    im.replaceWith(fallback);
                } else {
                    const fallback = document.createElement('span');
                    fallback.className = 'model-placeholder image-device-fallback';
                    fallback.setAttribute('aria-hidden', 'true');
                    im.replaceWith(fallback);
                }
            }
        }, true);
    }
    init();
})();
