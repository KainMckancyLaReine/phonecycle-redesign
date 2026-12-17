const isEn = document.documentElement.lang === 'en';
const msg = (nl, en)=>isEn ? en : nl;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n)=>Math.max(0, Math.min(1, n));
const smooth = (n)=>{
    n = clamp(n);
    return n * n * (3 - 2 * n);
};
const lerp = (a, b, t)=>a + (b - a) * t;
const UID = '00c7189b1cb84cc79dc4d919400f3f03';
const EMBED = 'https://sketchfab.com/models/' + UID + '/embed?autostart=1&transparent=1&ui_infos=0&ui_watermark=1';
let viewerLoader;
function loadViewer() {
    return viewerLoader ??= new Promise((resolve, reject)=>{
        const prior = window.Sketchfab;
        if (prior) {
            resolve(prior);
            return;
        }
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js';
        const timer = setTimeout(()=>reject(new Error('Viewer load timeout')), 8500);
        script.onload = ()=>{
            clearTimeout(timer);
            const api = window.Sketchfab;
            api ? resolve(api) : reject(new Error('Viewer API unavailable'));
        };
        script.onerror = ()=>{
            clearTimeout(timer);
            reject(new Error('Viewer SDK could not load'));
        };
        document.head.appendChild(script);
    });
}
function experience() {
    const section = document.querySelector('[data-journey]');
    if (!section) return;
    const shell = section.querySelector('[data-model-viewer]');
    const iframe = shell.querySelector('iframe');
    const status = shell.querySelector('.viewer-status');
    const chapters = [
        ...section.querySelectorAll('[data-chapter]')
    ];
    const buttons = [
        ...section.querySelectorAll('[data-orbit]')
    ];
    const interact = section.querySelector('[data-interact]');
    let api, base = null, p = 0, loop = 0, last = 0, active = -1, manual = null, manualProgress = 0, free = false, ready = false, loading = false, direct = false, directLoaded = false, lastSent = -1;
    function setChapter(n) {
        if (n === active) return;
        active = n;
        chapters.forEach((c, i)=>{
            c.classList.toggle('active', i === n);
            c.setAttribute('aria-hidden', String(i !== n));
        });
        buttons.forEach((b, i)=>b.setAttribute('aria-pressed', String(i === n)));
    }
    function applyCamera(progress, duration = .18) {
        if (!api || !base || free || !ready || reduced && manual === null) return;
        if (duration === .18 && Math.abs(progress - lastSent) < .0025) return;
        lastSent = progress;
        const a = base.position.map((v, i)=>v - base.target[i]);
        const r = Math.hypot(...a);
        if (!Number.isFinite(r) || r < .00001) return;
        let theta = 0, zoom = 1, raise = 0;
        if (progress < .50) {
            const s = smooth(progress / .5);
            theta = s * Math.PI * .92;
            zoom = lerp(1, 1.02, s);
        } else {
            const s = smooth((progress - .5) / .5);
            theta = Math.PI * .92 + s * .34;
            zoom = lerp(1.02, .64, s);
            raise = .105 * s * r;
        }
        const c = Math.cos(theta), s = Math.sin(theta);
        const target = [
            base.target[0],
            base.target[1],
            base.target[2] + raise
        ];
        const eye = [
            target[0] + (a[0] * c - a[1] * s) * zoom,
            target[1] + (a[0] * s + a[1] * c) * zoom,
            target[2] + a[2] * zoom
        ];
        try {
            api.setCameraLookAt(eye, target, duration, ()=>{});
        } catch (e) {
            console.warn('PhoneCycle camera control unavailable', e);
        }
    }
    function setInteractive(value) {
        free = value;
        iframe.tabIndex = value ? 0 : -1;
        shell.classList.toggle('viewer-interactive', value);
        interact.setAttribute('aria-pressed', String(value));
        interact.innerHTML = value ? msg('Terug naar scroll', 'Back to scroll') : msg('Zelf draaien', 'Explore in 3D');
        if (value && !ready && !direct) {
            openDirect();
        } else if (value && direct && directLoaded) {
            shell.classList.add('viewer-ready');
            status.hidden = true;
        }
        if (!value) {
            manual = null;
            if (direct) {
                shell.classList.remove('viewer-ready');
                status.hidden = false;
                status.textContent = msg('Productfoto · kies Zelf draaien voor het originele model.', 'Product photo · choose Explore in 3D for the original model.');
            }
            applyCamera(p, .6);
        }
    }
    function openDirect() {
        direct = true;
        shell.classList.add('viewer-direct');
        iframe.src = EMBED;
        status.textContent = msg('Open de 3D-weergave hieronder of via Sketchfab.', 'Open the 3D viewer below or on Sketchfab.');
        iframe.addEventListener('load', ()=>{
            directLoaded = true;
            if (free) {
                shell.classList.add('viewer-ready');
                status.hidden = true;
            }
        }, {
            once: true
        });
    }
    function fallback() {
        if (ready || direct) return;
        shell.classList.add('viewer-fallback');
        status.hidden = false;
        status.textContent = msg('3D-weergave niet geladen. Je ziet de interactieve productfoto.', '3D viewer not loaded. You are viewing the interactive product image.');
    }
    async function startViewer() {
        if (loading) return;
        loading = true;
        try {
            const SDK = await loadViewer();
            if (direct) return;
            const client = new SDK('1.12.1', iframe);
            const timer = setTimeout(fallback, 12500);
            client.init(UID, {
                autostart: 1,
                transparent: 1,
                ui_infos: 0,
                ui_controls: 1,
                ui_help: 0,
                ui_settings: 0,
                ui_watermark: 1,
                ui_inspector: 0,
                preload: 1,
                success: (controller)=>{
                    if (direct) return;
                    api = controller;
                    api.addEventListener('viewerready', ()=>{
                        if (direct) return;
                        clearTimeout(timer);
                        ready = true;
                        shell.classList.remove('viewer-fallback');
                        shell.classList.add('viewer-ready');
                        status.hidden = true;
                        api.getCameraLookAt((err, camera)=>{
                            if (!err && camera?.position?.length === 3 && camera?.target?.length === 3) {
                                base = camera;
                                applyCamera(p, .6);
                            }
                        });
                    });
                    api.start();
                },
                error: ()=>{
                    clearTimeout(timer);
                    fallback();
                }
            });
        } catch (e) {
            fallback();
        }
    }
    function update() {
        const rect = section.getBoundingClientRect();
        const dist = Math.max(1, section.offsetHeight - innerHeight);
        p = reduced ? 0 : clamp(-rect.top / dist);
        section.style.setProperty('--journey-progress', p.toFixed(4));
        if (manual !== null && Math.abs(p - manualProgress) > .075) manual = null;
        const vp = manual ?? p;
        section.style.setProperty('--view-progress', vp.toFixed(4));
        const chapter = vp < .33 ? 0 : vp < .68 ? 1 : 2;
        setChapter(chapter);
        const now = performance.now();
        if (rect.bottom > 60 && rect.top < innerHeight && now - last > 115) {
            last = now;
            if (!free && manual === null) applyCamera(p, .18);
        }
        loop = requestAnimationFrame(update);
    }
    buttons.forEach((b, i)=>b.addEventListener('click', ()=>{
            setInteractive(false);
            manual = [
                0,
                .5,
                1
            ][i];
            manualProgress = p;
            setChapter(i);
            applyCamera(manual, .85);
            if (!ready && !direct && !loading) {
                startViewer();
            }
        }));
    interact.addEventListener('click', ()=>setInteractive(!free));
    const io = new IntersectionObserver((es)=>{
        if (es.some((e)=>e.isIntersecting)) {
            startViewer();
            io.disconnect();
        }
    }, {
        rootMargin: '900px 0px'
    });
    io.observe(section);
    loop = requestAnimationFrame(update);
    addEventListener('pagehide', ()=>{
        cancelAnimationFrame(loop);
        io.disconnect();
        try {
            api?.stop();
        } catch  {}
    }, {
        once: true
    });
}
function motion() {
    const gsap = window.gsap, ST = window.ScrollTrigger, Lenis = window.Lenis;
    if (gsap && ST) gsap.registerPlugin(ST);
    if (!reduced && Lenis && matchMedia('(pointer:fine)').matches) {
        try {
            const lenis = new Lenis({
                duration: 1.04,
                smoothWheel: true,
                anchors: true
            });
            if (gsap && ST) {
                lenis.on('scroll', ST.update);
                gsap.ticker.add((s)=>lenis.raf(s * 1000));
                gsap.ticker.lagSmoothing(0);
            } else {
                const raf = (n)=>{
                    lenis.raf(n);
                    requestAnimationFrame(raf);
                };
                requestAnimationFrame(raf);
            }
        } catch  {}
    }
    if (reduced) return;
    const hero = document.querySelector('.v3-hero');
    if (hero) {
        const photo = hero.querySelector('.flagship-stage');
        const update = ()=>{
            const r = hero.getBoundingClientRect();
            const p = clamp(-r.top / Math.max(1, r.height));
            hero.setAttribute('style', '--hero-scroll:' + p.toFixed(3));
        };
        addEventListener('scroll', update, {
            passive: true
        });
        update();
        if (matchMedia('(pointer:fine)').matches) {
            hero.addEventListener('pointermove', (e)=>{
                const ev = e;
                const r = photo.getBoundingClientRect();
                photo.style.setProperty('--hero-x', Math.max(-20, Math.min(20, (ev.clientX - r.left - r.width / 2) * .07)) + 'px');
                photo.style.setProperty('--hero-y', Math.max(-18, Math.min(18, (ev.clientY - r.top - r.height / 2) * .06)) + 'px');
            });
            hero.addEventListener('pointerleave', ()=>{
                photo.style.setProperty('--hero-x', '0px');
                photo.style.setProperty('--hero-y', '0px');
            });
        }
    }
    document.querySelectorAll('.section-heading h2,.about-text h2,.story-text h2,.final-cta h2').forEach((el)=>{
        if (el.childNodes.length !== 1 || el.firstChild?.nodeType !== 3) return;
        const words = (el.textContent || '').trim().split(/\s+/);
        el.setAttribute('aria-label', el.textContent || '');
        el.innerHTML = words.map((w, i)=>'<span class="motion-word" style="--word-delay:' + Math.min(i * 47, 470) + 'ms"><span>' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span></span>').join(' ');
        const obs = new IntersectionObserver((es)=>{
            if (es.some((e)=>e.isIntersecting)) {
                el.classList.add('words-in');
                obs.disconnect();
            }
        }, {
            threshold: .17
        });
        obs.observe(el);
    });
    if (gsap && ST) {
        const visuals = document.querySelectorAll('[data-photo-story]');
        visuals.forEach((v)=>{
            const im = v.querySelector('img');
            if (im) gsap.fromTo(im, {
                scale: 1.13,
                yPercent: -4
            }, {
                scale: 1,
                yPercent: 4,
                ease: 'none',
                scrollTrigger: {
                    trigger: v,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.05
                }
            });
        });
        const product = document.querySelector('.products-section');
        if (product) gsap.fromTo('.model-photo img', {
            y: 46,
            scale: .92
        }, {
            y: -10,
            scale: 1.045,
            stagger: .07,
            ease: 'none',
            scrollTrigger: {
                trigger: product,
                start: 'top 94%',
                end: 'bottom 30%',
                scrub: .95
            }
        });
        const impact = document.querySelector('.impact');
        if (impact) {
            const f = {
                n: 0
            };
            gsap.to(f, {
                n: 70,
                duration: 1.55,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: impact,
                    start: 'top 78%',
                    once: true
                },
                onUpdate: ()=>{
                    const v = impact.querySelector('[data-impact-number]');
                    if (v) v.textContent = String(Math.round(f.n));
                }
            });
            gsap.to('.impact-arc', {
                strokeDashoffset: 0,
                duration: 1.65,
                ease: 'power2.inOut',
                scrollTrigger: {
                    trigger: impact,
                    start: 'top 76%',
                    once: true
                }
            });
        }
        const process = document.querySelector('.process-layout .step-display');
        if (process) new MutationObserver(()=>{
            const art = process.querySelector('.stage-art');
            const txt = process.querySelector('.stage-copy');
            if (art) gsap.fromTo(art, {
                autoAlpha: 0,
                scale: .94,
                x: 25
            }, {
                autoAlpha: 1,
                scale: 1,
                x: 0,
                duration: .72,
                ease: 'power3.out'
            });
            if (txt) gsap.fromTo(txt, {
                autoAlpha: 0,
                y: 18
            }, {
                autoAlpha: 1,
                y: 0,
                duration: .54,
                delay: .1,
                ease: 'power3.out'
            });
        }).observe(process, {
            childList: true
        });
        const wiz = document.querySelector('#wizard-content');
        if (wiz) new MutationObserver(()=>{
            gsap.fromTo(wiz, {
                autoAlpha: .2,
                y: 12
            }, {
                autoAlpha: 1,
                y: 0,
                duration: .34,
                ease: 'power2.out',
                overwrite: true
            });
        }).observe(wiz, {
            childList: true
        });
    }
    document.querySelectorAll('.model-card,.feature').forEach((el)=>{
        el.addEventListener('pointermove', (ev)=>{
            const r = el.getBoundingClientRect();
            el.style.setProperty('--tiltx', ((ev.clientY - r.top) / r.height - .5) * -8 + 'deg');
            el.style.setProperty('--tilty', ((ev.clientX - r.left) / r.width - .5) * 8 + 'deg');
            el.style.setProperty('--spotx', ev.clientX - r.left + 'px');
            el.style.setProperty('--spoty', ev.clientY - r.top + 'px');
        });
        el.addEventListener('pointerleave', ()=>{
            el.style.setProperty('--tiltx', '0deg');
            el.style.setProperty('--tilty', '0deg');
        });
    });
}
function start() {
    motion();
    experience();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {
    once: true
});
else start();
