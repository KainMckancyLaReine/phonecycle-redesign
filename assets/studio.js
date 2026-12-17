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
    const shells = [
        ...document.querySelectorAll('[data-model-viewer]')
    ];
    if (!shells.length) return;
    shells.forEach((shell)=>{
        const iframe = shell.querySelector('iframe'), status = shell.querySelector('.viewer-status'), instruction = shell.querySelector('.spin-instruction');
        let started = false, ready = false, api;
        const fallback = ()=>{
            if (ready) return;
            shell.classList.add('viewer-fallback');
            status.hidden = false;
            status.textContent = msg('3D is niet geladen. Open het originele model via de link.', '3D did not load. Open the original model using the link.');
            instruction.textContent = msg('Originele productfoto', 'Original product photo');
        };
        async function begin() {
            if (started) return;
            started = true;
            try {
                const SDK = await loadViewer();
                const client = new SDK('1.12.1', iframe);
                const timer = setTimeout(fallback, 17000);
                client.init(UID, {
                    autostart: 1,
                    camera: 0,
                    autospin: 0,
                    annotation_cycle: 0,
                    transparent: 1,
                    ui_controls: 0,
                    ui_infos: 0,
                    ui_stop: 0,
                    ui_help: 0,
                    ui_settings: 0,
                    ui_inspector: 0,
                    ui_watermark: 1,
                    ui_hint: 0,
                    ui_ar: 0,
                    preload: 1,
                    success: (controller)=>{
                        api = controller;
                        api.addEventListener('viewerready', ()=>{
                            clearTimeout(timer);
                            ready = true;
                            shell.classList.remove('viewer-fallback');
                            shell.classList.add('viewer-ready');
                            status.hidden = true;
                            instruction.textContent = msg('Sleep om zelf te draaien', 'Drag to rotate freely');
                            try {
                                api.setUserInteraction?.(true);
                                api.getAnimations?.((err, list)=>{
                                    if (!err && list?.length) api.pause?.(()=>{});
                                });
                            } catch  {}
                        });
                        api.start();
                    },
                    error: ()=>{
                        clearTimeout(timer);
                        fallback();
                    }
                });
            } catch  {
                fallback();
            }
        }
        if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver((es)=>{
                if (es.some((e)=>e.isIntersecting)) {
                    begin();
                    obs.disconnect();
                }
            }, {
                rootMargin: '500px'
            });
            obs.observe(shell);
        } else begin();
        addEventListener('pagehide', ()=>{
            try {
                api?.stop();
            } catch  {}
        }, {
            once: true
        });
    });
}
function carbon() {
    document.querySelectorAll('[data-carbon]').forEach((section)=>{
        const canvas = section.querySelector('[data-carbon-canvas]'), ctx = canvas.getContext('2d'), card = section.querySelector('.carbon-card'), art = section.querySelector('.carbon-art'), metric = section.querySelector('[data-carbon-value]'), phase = section.querySelector('[data-carbon-phase]');
        if (!ctx) return;
        let seed = 910237;
        const random = ()=>{
            seed = Math.imul(seed, 1664525) + 1013904223 | 0;
            return (seed >>> 0) / 4294967296;
        };
        const particles = [];
        const N = 880;
        const phonePoint = (i)=>{
            const w = .43, h = .85, r = .13;
            if (i < N * .63) {
                const t = i / (N * .63) * Math.PI * 2;
                const px = Math.cos(t), py = Math.sin(t);
                return {
                    x: (w - r) * Math.sign(px) * Math.pow(Math.abs(px), .22) + r * px,
                    y: (h - r) * Math.sign(py) * Math.pow(Math.abs(py), .22) + r * py,
                    z: (random() - .5) * .06
                };
            }
            if (i < N * .78) {
                let t = (i - N * .63) / (N * .15) * Math.PI * 2;
                return {
                    x: -.25 + Math.cos(t) * .12,
                    y: .55 + Math.sin(t) * .12,
                    z: .045
                };
            }
            return {
                x: (random() - .5) * .65,
                y: (random() - .5) * 1.32,
                z: (random() - .5) * .08
            };
        };
        const leafPoint = (i)=>{
            const u = random(), v = random() * 2 - 1;
            const angle = -.5;
            let x = Math.sin(Math.PI * u) * (.58 * v), y = (u - .5) * 1.76, z = .16 * Math.sin(Math.PI * u) * (1 - v * v) + .035 * Math.sin(u * 19);
            if (i < 110) {
                x = 0;
                y = (u - .5) * 1.92;
                z = .18 * Math.sin(Math.PI * u);
            } else if (i < 310) {
                const s = i % 2 === 0 ? 1 : -1;
                const du = (Math.floor(i / 17) % 7 + 1) / 9;
                const vv = random();
                x = s * vv * .52 * Math.sin(Math.PI * du);
                y = (du - .5) * 1.76 + vv * .13;
                z = .11 * Math.sin(Math.PI * du);
            } else if (i > 790) {
                const theta = u * Math.PI * 2;
                const rr = .80 + random() * .20;
                x = Math.cos(theta) * rr;
                y = Math.sin(theta) * rr;
                z = (random() - .5) * .36;
            }
            return {
                x: x * Math.cos(angle) - y * Math.sin(angle),
                y: x * Math.sin(angle) + y * Math.cos(angle),
                z
            };
        };
        for(let i = 0; i < N; i++)particles.push({
            a: phonePoint(i),
            b: leafPoint(i),
            seed: random() * Math.PI * 2,
            radius: .65 + random() * 1.15,
            glint: random()
        });
        let w = 1, h = 1, dpr = 1, visible = false, raf = 0, p = 0, progress = 0, entered = 0, lastCount = -1, lastPhase = -1, time = 0;
        const colors = [
            '#8af4e5',
            '#5bcdd0',
            '#2f99a9',
            '#d5fff7'
        ];
        const stepLabels = [
            msg('Eén toestel, nieuwe waarde', 'One device, new value'),
            msg('Verantwoord hergebruik', 'Responsible reuse'),
            msg('Minder nieuwe grondstoffen', 'Fewer new resources')
        ];
        function resize() {
            const r = art.getBoundingClientRect();
            if (r.width < 2 || r.height < 2) return;
            w = r.width;
            h = r.height;
            dpr = Math.min(devicePixelRatio || 1, 1.8);
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            draw(performance.now(), true);
        }
        function updateProgress(now) {
            const r = section.getBoundingClientRect();
            const distance = Math.max(1, section.offsetHeight - innerHeight);
            if (reduced) {
                p = 1;
                return;
            }
            if (section.offsetHeight > innerHeight + 120) {
                p = clamp((-r.top + innerHeight * .17) / (distance + innerHeight * .17));
            } else {
                p = clamp((innerHeight - r.top) / (innerHeight + r.height * .22));
                if (entered) p = Math.max(p, clamp((now - entered) / 4000) * .9);
            }
        }
        function draw(now, force = false) {
            if (!visible && !force) return;
            time = now / 1000;
            updateProgress(now);
            progress = reduced ? p : lerp(progress, p, .085);
            const v = smooth(progress), morph = smooth((progress - .12) / .65), swirl = Math.sin(Math.PI * morph) * .65;
            const val = reduced ? 70 : Math.round(70 * smooth((progress + .10) / .82));
            if (val !== lastCount) {
                lastCount = val;
                metric.textContent = String(val);
            }
            const ph = progress < .26 ? 0 : progress < .72 ? 1 : 2;
            if (ph !== lastPhase) {
                lastPhase = ph;
                phase.textContent = stepLabels[ph];
            }
            ctx.clearRect(0, 0, w, h);
            const cx = w * .50, cy = h * .49, scale = Math.min(w * .38, h * .45);
            const theta = (reduced ? 0 : time * .17) * (.22 + .12 * morph) + .12 + v * .48;
            const ct = Math.cos(theta), st = Math.sin(theta);
            const glow = ctx.createRadialGradient(cx, cy, scale * .05, cx, cy, scale * 1.35);
            glow.addColorStop(0, 'rgba(40,162,165,.23)');
            glow.addColorStop(.55, 'rgba(24,113,135,.10)');
            glow.addColorStop(1, 'rgba(11,39,57,0)');
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, w, h);
            for(let j = 0; j < 3; j++){
                const rr = scale * (.86 + j * .145), ang = -.30 + j * .35;
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(ang);
                ctx.strokeStyle = 'rgba(121,225,222,' + (.07 + j * .018) + ')';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.ellipse(0, 0, rr, rr * (.50 + j * .12), 0, 0, Math.PI * 2);
                ctx.stroke();
                let a = (time * .16 + j * 1.38 + v * 3) % (Math.PI * 2);
                ctx.fillStyle = '#a8fbec';
                ctx.globalAlpha = .65;
                ctx.beginPath();
                ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr * (.50 + j * .12), 2.4, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
            const projected = [];
            for(let i = 0; i < particles.length; i++){
                let q = particles[i], angle = q.seed + v * 5.2, weight = swirl * (.4 + q.glint * .9);
                const x = lerp(q.a.x, q.b.x, morph) + Math.cos(angle) * weight, y = lerp(q.a.y, q.b.y, morph) + Math.sin(angle) * weight * .68, z = lerp(q.a.z, q.b.z, morph) + Math.sin(angle * 1.37) * weight;
                const xx = x * ct + z * st, zz = -x * st + z * ct, depth = 1 / (1 + zz * .24), yy = y + (reduced ? 0 : Math.sin(time * .7 + q.seed) * .013);
                projected.push({
                    x: cx + xx * scale * depth,
                    y: cy - yy * scale * depth,
                    r: Math.max(.5, q.radius * depth * (.9 + .15 * morph)),
                    a: .28 + .56 * q.glint,
                    c: i % colors.length,
                    z: zz
                });
            }
            projected.sort((a, b)=>b.z - a.z);
            for (const q of projected){
                ctx.globalAlpha = q.a;
                ctx.fillStyle = colors[q.c];
                ctx.beginPath();
                ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            if (morph > .70) {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(.44);
                ctx.globalAlpha = (morph - .7) * .75;
                ctx.strokeStyle = '#cefdf2';
                ctx.lineWidth = 1.1;
                ctx.beginPath();
                ctx.moveTo(0, scale * .93);
                ctx.quadraticCurveTo(-scale * .14, 0, 0, -scale * .88);
                ctx.stroke();
                ctx.restore();
            }
            section.style.setProperty('--carbon-progress', progress.toFixed(3));
            section.classList.add('carbon-ready');
        }
        function tick(now) {
            if (!visible) {
                raf = 0;
                return;
            }
            draw(now);
            if (!reduced) raf = requestAnimationFrame(tick);
        }
        const ro = new ResizeObserver(resize);
        ro.observe(art);
        resize();
        const io = new IntersectionObserver((entries)=>{
            visible = !!entries[0]?.isIntersecting;
            if (visible) {
                if (!entered) entered = performance.now();
                if (!raf) {
                    if (reduced) {
                        draw(performance.now(), true);
                    } else raf = requestAnimationFrame(tick);
                }
            } else if (raf) {
                cancelAnimationFrame(raf);
                raf = 0;
            }
        }, {
            rootMargin: '75px'
        });
        io.observe(section);
        addEventListener('pagehide', ()=>{
            cancelAnimationFrame(raf);
            io.disconnect();
            ro.disconnect();
        }, {
            once: true
        });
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
    carbon();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {
    once: true
});
else start();
