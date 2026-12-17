const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const english = document.documentElement.lang === 'en';
const copy = (nl, en)=>english ? en : nl;
const clamp = (x, a = 0, b = 1)=>Math.min(b, Math.max(a, x));
const lerp = (a, b, t)=>a + (b - a) * t;
const ease = (t)=>{
    t = clamp(t);
    return t * t * (3 - 2 * t);
};
const damp = (a, b, dt, rate = 7)=>lerp(a, b, 1 - Math.exp(-dt * rate));
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
let THREE;
let threePromise;
function loadThree() {
    return threePromise ??= import(CDN).catch(()=>import('https://unpkg.com/three@0.170.0/build/three.module.js'));
}
function roundedRect(w, h, r) {
    const s = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
}
function roundedSlab(w, h, r, depth, bevel, mat) {
    const geo = new THREE.ExtrudeGeometry(roundedRect(w, h, r), {
        depth,
        steps: 1,
        curveSegments: 20,
        bevelEnabled: bevel > 0,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelSegments: 4
    });
    geo.translate(0, 0, -depth / 2);
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, mat);
}
function surface(w, h, r, mat) {
    const geo = new THREE.ShapeGeometry(roundedRect(w, h, r), 28);
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    for(let i = 0; i < pos.count; i++)uv.setXY(i, pos.getX(i) / w + .5, pos.getY(i) / h + .5);
    uv.needsUpdate = true;
    return new THREE.Mesh(geo, mat);
}
function cylinder(radius, depth, material, x = 0, y = 0, z = 0) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, depth, 48, 1, false), material);
    m.rotation.x = Math.PI / 2;
    m.position.set(x, y, z);
    return m;
}
function ring(radius, tube, material, x, y, z) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 56), material);
    m.position.set(x, y, z);
    return m;
}
function canvasTexture(w, h, paint) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    paint(ctx);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
}
function wallpaper() {
    return canvasTexture(720, 1500, (ctx)=>{
        const w = 720, h = 1500;
        let bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#07131d');
        bg.addColorStop(.47, '#28616b');
        bg.addColorStop(1, '#0b141f');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
        const glows = [
            {
                x: 560,
                y: 270,
                r: 570,
                inner: '#c8f6e8',
                outer: '#14343e00'
            },
            {
                x: 160,
                y: 1040,
                r: 690,
                inner: '#29a9ad',
                outer: '#00687900'
            },
            {
                x: 620,
                y: 1320,
                r: 420,
                inner: '#173856',
                outer: '#06162600'
            }
        ];
        glows.forEach((g)=>{
            const gr = ctx.createRadialGradient(g.x, g.y, 20, g.x, g.y, g.r);
            gr.addColorStop(0, g.inner);
            gr.addColorStop(1, g.outer);
            ctx.fillStyle = gr;
            ctx.fillRect(0, 0, w, h);
        });
        for(let i = 0; i < 7; i++){
            ctx.save();
            ctx.translate(w * .47, h * .50);
            ctx.rotate(-.43);
            const grad = ctx.createLinearGradient(-360, -550, 360, 600);
            grad.addColorStop(0, '#d7fdf3');
            grad.addColorStop(.25, '#57bcbf');
            grad.addColorStop(.56, '#103b48');
            grad.addColorStop(.82, '#112a3c');
            grad.addColorStop(1, '#91e0d2');
            ctx.strokeStyle = grad;
            ctx.globalAlpha = .83 - i * .07;
            ctx.lineWidth = 34 + i * 7;
            ctx.beginPath();
            ctx.ellipse(70 - i * 8, 0, 290 + i * 33, 520 + i * 51, .16 + i * .016, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }
        ctx.globalAlpha = .24;
        const shadow = ctx.createLinearGradient(0, 0, 0, h);
        shadow.addColorStop(0, '#000');
        shadow.addColorStop(.22, '#0000');
        shadow.addColorStop(.8, '#0000');
        shadow.addColorStop(1, '#000');
        ctx.fillStyle = shadow;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#e2f5ef';
        ctx.font = '500 33px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('PhoneCycle', 360, 1260);
        ctx.strokeStyle = '#e9ffff80';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(290, 1456);
        ctx.lineTo(430, 1456);
        ctx.stroke();
    });
}
function opticalTexture() {
    return canvasTexture(256, 256, (ctx)=>{
        const g = ctx.createRadialGradient(114, 104, 4, 128, 128, 128);
        g.addColorStop(0, '#607e9c');
        g.addColorStop(.13, '#0e263b');
        g.addColorStop(.22, '#687b9c');
        g.addColorStop(.28, '#081622');
        g.addColorStop(.43, '#0b1014');
        g.addColorStop(.57, '#202d3f');
        g.addColorStop(.7, '#05080c');
        g.addColorStop(.87, '#101d2c');
        g.addColorStop(1, '#04080c');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
        const flare = ctx.createRadialGradient(85, 67, 0, 85, 67, 44);
        flare.addColorStop(0, '#b4e9ffbb');
        flare.addColorStop(.25, '#717ee044');
        flare.addColorStop(1, '#1c63a400');
        ctx.fillStyle = flare;
        ctx.fillRect(0, 0, 256, 256);
        ctx.strokeStyle = '#a1cced27';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(128, 128, 88, 3.8, 5.6);
        ctx.stroke();
    });
}
function material(color, metalness, roughness, extras = {}) {
    return new THREE.MeshPhysicalMaterial({
        color,
        metalness,
        roughness,
        clearcoat: .22,
        clearcoatRoughness: .22,
        ...extras
    });
}
function diskTexture(radius, tex) {
    const geo = new THREE.CircleGeometry(radius, 64);
    return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
        map: tex,
        color: 0xffffff
    }));
}
function phone(color, wall, optics) {
    const g = new THREE.Group();
    const skin = material(color, .62, .27), frame = material(color, .95, .18, {
        clearcoat: .55,
        clearcoatRoughness: .11
    });
    const dark = material(0x080c10, .35, .21, {
        clearcoat: .72
    });
    const silver = material(0x9ea8ab, .98, .15);
    const black = material(0x0b1115, .45, .12);
    const W = 1.48, H = 3.08, D = .145;
    const core = roundedSlab(W, H, .218, D, .024, frame);
    g.add(core);
    const front = surface(W - .063, H - .061, .20, dark);
    front.position.z = D / 2 + .026;
    g.add(front);
    const back = surface(W - .061, H - .061, .203, skin);
    back.rotation.y = Math.PI;
    back.position.z = -D / 2 - .026;
    g.add(back);
    const display = surface(W - .135, H - .139, .171, new THREE.MeshBasicMaterial({
        map: wall
    }));
    display.position.z = D / 2 + .032;
    g.add(display);
    const glass = surface(W - .127, H - .129, .172, new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: .08,
        transparent: true,
        opacity: .08,
        clearcoat: 1,
        clearcoatRoughness: .03,
        depthWrite: false
    }));
    glass.position.z = D / 2 + .035;
    g.add(glass);
    const island = surface(.37, .094, .047, new THREE.MeshBasicMaterial({
        color: 0x030507
    }));
    island.position.set(0, 1.312, D / 2 + .040);
    g.add(island);
    const islandCam = new THREE.Mesh(new THREE.CircleGeometry(.025, 40), material(0x18272e, .3, .08));
    islandCam.position.set(.128, 1.312, D / 2 + .041);
    g.add(islandCam);
    const bump = roundedSlab(.805, .835, .185, .07, .017, material(color, .68, .26));
    bump.position.set(.285, 1.025, -.126);
    g.add(bump);
    const lenses = [
        [
            .445,
            1.225
        ],
        [
            .105,
            1.045
        ],
        [
            .445,
            .865
        ]
    ];
    lenses.forEach(([x, y])=>{
        g.add(cylinder(.164, .045, frame, x, y, -.185));
        g.add(cylinder(.143, .064, black, x, y, -.214));
        g.add(ring(.144, .012, silver, x, y, -.245));
        g.add(ring(.119, .007, material(0x26374a, .85, .14), x, y, -.252));
        const optic = diskTexture(.113, optics);
        optic.rotation.y = Math.PI;
        optic.position.set(x, y, -.257);
        g.add(optic);
        const lensDome = new THREE.Mesh(new THREE.SphereGeometry(.111, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({
            color: 0x547baa,
            roughness: .05,
            metalness: 0,
            transparent: true,
            opacity: .10,
            clearcoat: 1,
            depthWrite: false
        }));
        lensDome.scale.y = .18;
        lensDome.rotation.x = -Math.PI / 2;
        lensDome.position.set(x, y, -.257);
        g.add(lensDome);
    });
    const flash = cylinder(.065, .017, material(0xf4e6b5, .13, .34, {
        emissive: 0x594522,
        emissiveIntensity: .13
    }), .098, 1.301, -.18);
    g.add(flash);
    g.add(ring(.062, .006, silver, .098, 1.301, -.19));
    g.add(cylinder(.052, .009, dark, .107, .812, -.179));
    g.add(cylinder(.019, .007, black, .259, .801, -.181));
    function sideButton(side, y, h) {
        const b = roundedSlab(.027, h, .012, .09, .008, frame);
        b.position.set(side * (W / 2 + .022), y, 0);
        g.add(b);
    }
    sideButton(-1, .98, .17);
    sideButton(-1, .63, .255);
    sideButton(-1, .28, .255);
    sideButton(1, .58, .40);
    const seamMat = material(0x34434a, .2, .4);
    [
        -1,
        1
    ].forEach((side)=>[
            1.16,
            -1.15
        ].forEach((y)=>{
            const b = new THREE.Mesh(new THREE.BoxGeometry(.012, .024, .17), seamMat);
            b.position.set(side * (W / 2 + .027), y, 0);
            g.add(b);
        }));
    const usb = new THREE.Mesh(new THREE.BoxGeometry(.218, .014, .054), black);
    usb.position.set(0, -H / 2 - .027, 0);
    g.add(usb);
    for (const side of [
        -1,
        1
    ])for(let i = 0; i < 5; i++){
        const hole = new THREE.Mesh(new THREE.CylinderGeometry(.017, .017, .007, 20), black);
        hole.position.set(side * (.245 + i * .073), -H / 2 - .031, 0);
        g.add(hole);
    }
    return g;
}
function studioEnvironment(renderer) {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x19282b);
    const room = new THREE.Mesh(new THREE.BoxGeometry(28, 28, 28), new THREE.MeshBasicMaterial({
        color: 0x243b40,
        side: THREE.BackSide
    }));
    envScene.add(room);
    function card(w, h, x, y, z, color, intensity) {
        const c = new THREE.Color(color).multiplyScalar(intensity);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({
            color: c,
            side: THREE.DoubleSide
        }));
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        envScene.add(m);
    }
    card(8, 10, -7, 4, 5, 0xd7faff, 4.0);
    card(4, 9, 7, 2, 2, 0xa5e8e4, 3);
    card(11, 3, 0, 7, 0, 0xffffff, 4.4);
    card(3, 10, -4, -1, -6, 0xc0e0ff, 2.7);
    card(8, 2, 1, -6, 3, 0x93d4d7, 1.5);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const target = pmrem.fromScene(envScene, .06, 0.1, 100);
    pmrem.dispose();
    return target;
}
function lights(scene) {
    scene.add(new THREE.AmbientLight(0xc3e6ee, 1.2));
    const key = new THREE.DirectionalLight(0xe4f6ff, 3.25);
    key.position.set(-4, 6, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x88fae8, 2);
    rim.position.set(4, 3, -4);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0xffffff, .8);
    fill.position.set(3, -2, 7);
    scene.add(fill);
}
const sceneText = {
    front: [
        copy('Het scherm, in detail', 'The display, in detail'),
        copy('Glas en dynamische reflecties', 'Glass and dynamic reflections')
    ],
    back: [
        copy('Titanium & cameramodule', 'Titanium & camera module'),
        copy('Bekijk de achterkant en randen', 'Inspect its back and edges')
    ],
    detail: [
        copy('De kleinste details tellen', 'The smallest details matter'),
        copy('Lens, glas en afwerking', 'Lens, glass and finish')
    ]
};
function createStudio(container, mode) {
    const mount = container.querySelector('.three-mount');
    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.65));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    mount.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, .1, 65);
    const env = studioEnvironment(renderer);
    scene.environment = env.texture;
    scene.environmentIntensity = 1.18;
    lights(scene);
    const wall = wallpaper(), optic = opticalTexture();
    const lead = phone(0x9aa9a7, wall, optic);
    const second = phone(0x7d939a, wall, optic);
    const third = mode === 'fleet' ? phone(0x333e49, wall, optic) : null;
    scene.add(second);
    if (third) scene.add(third);
    scene.add(lead);
    let visible = true, ready = false, drag = false, dragLast = 0, dragYaw = 0, dragPitch = 0, dragTime = 0;
    let manual = null, manualProgress = 0, progress = 0, frame = 0, last = 0;
    let lastAngle = null;
    const controls = container.querySelector('.studio-controls');
    const title = container.querySelector('[data-scene-title]');
    const sub = container.querySelector('[data-scene-sub]');
    const instruction = container.querySelector('.studio-instruction');
    const hero = container.closest('[data-cinematic]');
    const state = {
        yaw: -.23,
        pitch: .055,
        roll: -.10,
        x: .50,
        y: 0,
        zoom: 6.7,
        focus: 0,
        spread: 1
    };
    const tgt = {
        ...state
    };
    const updateLabels = (a)=>{
        if (lastAngle === a) return;
        lastAngle = a;
        title.textContent = sceneText[a][0];
        sub.textContent = sceneText[a][1];
        controls.querySelectorAll('[data-view]').forEach((x)=>x.setAttribute('aria-pressed', String(x.dataset.view === a)));
    };
    function setProgress(p) {
        progress = clamp(p);
        if (manual && Math.abs(progress - manualProgress) > .09) {
            manual = null;
            dragYaw = 0;
        }
        if (hero) {
            hero.style.setProperty('--scene-progress', String(progress));
        }
    }
    const nativeScroll = ()=>{
        if (!hero || reduced) return;
        const r = hero.getBoundingClientRect();
        const distance = Math.max(1, hero.offsetHeight - innerHeight);
        if (distance > 6) setProgress(-r.top / distance);
    };
    const G = window.gsap, ST = window.ScrollTrigger;
    if (hero && G && ST && !reduced) {
        let proxy = {
            p: 0
        };
        G.to(proxy, {
            p: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: hero,
                start: 'top top',
                end: 'bottom bottom',
                scrub: .7
            },
            onUpdate: ()=>setProgress(proxy.p)
        });
    } else {
        addEventListener('scroll', nativeScroll, {
            passive: true
        });
        nativeScroll();
    }
    controls.querySelectorAll('[data-view]').forEach((b)=>b.addEventListener('click', ()=>{
            manual = b.dataset.view;
            manualProgress = progress;
            dragYaw = 0;
            dragPitch = 0;
            updateLabels(manual);
            if (reduced) draw(performance.now());
        }));
    renderer.domElement.addEventListener('pointerdown', (e)=>{
        if (e.pointerType === 'touch') return;
        drag = true;
        dragLast = e.clientX;
        dragTime = performance.now();
        renderer.domElement.setPointerCapture(e.pointerId);
        container.classList.add('dragging');
    });
    renderer.domElement.addEventListener('pointermove', (e)=>{
        if (!drag) return;
        dragYaw += (e.clientX - dragLast) * .011;
        dragLast = e.clientX;
        dragTime = performance.now();
        if (reduced) draw(performance.now());
    });
    const stopDrag = ()=>{
        drag = false;
        container.classList.remove('dragging');
        dragTime = performance.now();
    };
    renderer.domElement.addEventListener('pointerup', stopDrag);
    renderer.domElement.addEventListener('pointercancel', stopDrag);
    const resize = ()=>{
        const rect = mount.getBoundingClientRect();
        if (rect.width < 5 || rect.height < 5) return;
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
        renderer.setSize(rect.width, rect.height, false);
        if (reduced) draw(performance.now());
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();
    const obs = new IntersectionObserver((es)=>{
        visible = !!es[0]?.isIntersecting;
        if (visible && reduced) draw(performance.now());
    }, {
        rootMargin: '100px'
    });
    obs.observe(container);
    function setTargets() {
        let phase = 'front', p = progress;
        let yaw = -.32, zoom = 6.9, focus = 0, spread = 1, x = .6, pitch = .055, roll = -.10;
        if (mode === 'fleet') {
            yaw = -.27;
            spread = 1.08;
            zoom = 7.65;
            x = .5;
        }
        if (hero && !reduced && !manual) {
            if (p < .43) {
                const v = ease(p / .43);
                yaw = lerp(-.32, Math.PI + .30, v);
                x = lerp(.6, .05, v);
                spread = lerp(1, .62, v);
                pitch = lerp(.055, -.05, v);
                phase = p < .22 ? 'front' : 'back';
            } else if (p < .76) {
                const v = ease((p - .43) / .33);
                yaw = lerp(Math.PI + .30, Math.PI + .19, v);
                zoom = lerp(6.9, 5.05, v);
                focus = lerp(0, .68, v);
                spread = lerp(.62, .16, v);
                x = lerp(.05, 0, v);
                phase = p < .54 ? 'back' : 'detail';
            } else {
                const v = ease((p - .76) / .24);
                yaw = lerp(Math.PI + .19, Math.PI * 2 - .25, v);
                zoom = lerp(5.05, 6.65, v);
                focus = lerp(.68, 0, v);
                spread = lerp(.16, .88, v);
                x = lerp(0, .42, v);
                phase = v < .5 ? 'detail' : 'front';
            }
        }
        if (manual === 'back') {
            yaw = Math.PI + .2;
            x = .05;
            spread = .5;
            phase = 'back';
            zoom = 6.5;
        }
        if (manual === 'detail') {
            yaw = Math.PI + .12;
            x = 0;
            spread = .15;
            zoom = 4.9;
            focus = .65;
            roll = .025;
            phase = 'detail';
        }
        if (manual === 'front') {
            yaw = -.25;
            x = .45;
            spread = .9;
            phase = 'front';
            zoom = 6.7;
        }
        if (drag || performance.now() - dragTime < 1600) yaw += dragYaw;
        else if (Math.abs(dragYaw) > .0001) {
            dragYaw *= .985;
            yaw += dragYaw;
        }
        if (manual) {
            while(yaw - state.yaw > Math.PI)yaw -= Math.PI * 2;
            while(yaw - state.yaw < -Math.PI)yaw += Math.PI * 2;
        }
        Object.assign(tgt, {
            yaw,
            zoom,
            focus,
            spread,
            x,
            pitch: pitch + dragPitch,
            roll,
            y: 0
        });
        updateLabels(phase);
    }
    function draw(now) {
        const dt = last ? Math.min(.06, (now - last) / 1000) : .03;
        last = now;
        if (!visible || document.hidden) return;
        setTargets();
        const time = now / 1000;
        Object.keys(state).forEach((k)=>state[k] = reduced ? tgt[k] : damp(state[k], tgt[k], dt, k === 'yaw' ? 5.8 : 6.6));
        const float = reduced ? 0 : Math.sin(time * 1.1) * .055;
        const bob = reduced ? 0 : Math.sin(time * .85 + 1.4) * .06;
        lead.position.set(state.x, float, .12);
        lead.rotation.set(state.pitch, state.yaw, state.roll);
        second.position.set(-.66 * state.spread - .22, bob + .12, -.40);
        second.rotation.set(-.036, Math.PI - .30 + progress * .22, .15);
        second.scale.setScalar(Math.max(.02, mode === 'fleet' ? .92 : state.spread));
        if (third) {
            third.position.set(-1.30, bob - .08, -.85);
            third.rotation.set(.05, 2.8, .22);
            third.scale.setScalar(.78);
        }
        const narrow = camera.aspect < .82 ? 1.12 : 1;
        camera.position.set(0, 0.055, state.zoom * narrow);
        camera.lookAt(0, state.focus, 0);
        renderer.render(scene, camera);
        if (!ready) {
            ready = true;
            container.classList.add('studio-ready');
            controls.hidden = false;
            instruction.hidden = false;
            mount.dataset.rendered = 'true';
        }
    }
    function tick(now) {
        frame = requestAnimationFrame(tick);
        draw(now);
    }
    draw(performance.now());
    if (!reduced) frame = requestAnimationFrame(tick);
    renderer.domElement.addEventListener('webglcontextlost', (e)=>{
        e.preventDefault();
        cancelAnimationFrame(frame);
        container.classList.remove('studio-ready');
        showPhotoFallback(container);
        controls.hidden = true;
        instruction.hidden = true;
        mount.dataset.rendered = 'false';
    });
    addEventListener('pagehide', ()=>{
        cancelAnimationFrame(frame);
        ro.disconnect();
        obs.disconnect();
        renderer.dispose();
        env.dispose();
    }, {
        once: true
    });
    return {
        resize
    };
}
function showPhotoFallback(s) {
    s.classList.add('studio-unavailable');
    const subtitle = s.querySelector('[data-scene-sub]');
    if (subtitle) subtitle.textContent = copy('Originele productfoto', 'Original product photo');
    const mount = s.querySelector('.three-mount');
    if (mount) mount.setAttribute('aria-hidden', 'true');
}
async function initStudios() {
    const studios = [
        ...document.querySelectorAll('[data-studio]')
    ];
    if (!studios.length) return;
    try {
        THREE = await loadThree();
        studios.forEach((s)=>{
            try {
                createStudio(s, s.dataset.studio);
            } catch (err) {
                console.warn('PhoneCycle 3D fallback:', err);
                showPhotoFallback(s);
            }
        });
    } catch (err) {
        console.warn('PhoneCycle 3D library unavailable; showing original device photography.', err);
        studios.forEach(showPhotoFallback);
    }
}
function initMotion() {
    const gsap = window.gsap, ST = window.ScrollTrigger, Lenis = window.Lenis;
    if (gsap && ST) {
        gsap.registerPlugin(ST);
    }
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
        } catch (e) {
            console.warn('Native scrolling active', e);
        }
    }
    if (reduced) return;
    const media = matchMedia('(pointer:fine)').matches;
    if (media) {
        document.querySelectorAll('.btn,.view-button').forEach((el)=>{
            el.addEventListener('pointermove', (ev)=>{
                const r = el.getBoundingClientRect();
                el.style.setProperty('--mx', (ev.clientX - r.left - r.width / 2) * .12 + 'px');
                el.style.setProperty('--my', (ev.clientY - r.top - r.height / 2) * .18 + 'px');
            });
            el.addEventListener('pointerleave', ()=>{
                el.style.setProperty('--mx', '0px');
                el.style.setProperty('--my', '0px');
            });
        });
        document.querySelectorAll('.model-card').forEach((el)=>{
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
    if (gsap && ST) {
        const products = document.querySelector('.products-section');
        if (products) {
            gsap.fromTo('.model-photo img', {
                y: 34,
                scale: .93
            }, {
                y: -7,
                scale: 1.05,
                stagger: .07,
                ease: 'none',
                scrollTrigger: {
                    trigger: products,
                    start: 'top 94%',
                    end: 'bottom 30%',
                    scrub: .9
                }
            });
        }
        const impact = document.querySelector('.impact');
        if (impact) {
            const f = {
                n: 0
            };
            gsap.to(f, {
                n: 70,
                duration: 1.45,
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
                duration: 1.8,
                ease: 'power2.inOut',
                scrollTrigger: {
                    trigger: impact,
                    start: 'top 76%',
                    once: true
                }
            });
        }
        document.querySelectorAll('.editorial-about .feature,.team-grid .feature').forEach((el, i)=>{
            gsap.fromTo(el, {
                clipPath: 'inset(0 0 15% 0 round 24px)'
            }, {
                clipPath: 'inset(0 0 0% 0 round 24px)',
                duration: .85,
                delay: i % 4 * .07,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 91%',
                    once: true
                }
            });
        });
        document.querySelectorAll('.final-cta').forEach((el)=>{
            const orbit = el.querySelector('.cta-orbit');
            if (orbit) gsap.to(orbit, {
                rotation: 60,
                scale: 1.16,
                ease: 'none',
                scrollTrigger: {
                    trigger: el,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.1
                }
            });
        });
    }
    const process = document.querySelector('.process-layout');
    if (process) {
        const panel = process.querySelector('.step-display');
        const observer = new MutationObserver(()=>{
            if (gsap) {
                const art = panel.querySelector('.stage-art');
                const txt = panel.querySelector('.stage-copy');
                if (art) gsap.fromTo(art, {
                    autoAlpha: 0,
                    scale: .94,
                    x: 12
                }, {
                    autoAlpha: 1,
                    scale: 1,
                    x: 0,
                    duration: .65,
                    ease: 'power3.out'
                });
                if (txt) gsap.fromTo(txt, {
                    autoAlpha: 0,
                    y: 16
                }, {
                    autoAlpha: 1,
                    y: 0,
                    duration: .55,
                    delay: .1,
                    ease: 'power3.out'
                });
            }
        });
        observer.observe(panel, {
            childList: true
        });
    }
    document.querySelectorAll('.faq-list details').forEach((d)=>{
        d.addEventListener('toggle', ()=>{
            if (d.open && gsap) gsap.fromTo(d.querySelector('p'), {
                autoAlpha: 0,
                y: -6
            }, {
                autoAlpha: 1,
                y: 0,
                duration: .35,
                ease: 'power2.out'
            });
        });
    });
    const wizard = document.querySelector('#wizard-content');
    if (wizard && gsap) {
        new MutationObserver(()=>{
            gsap.fromTo(wizard, {
                opacity: .1,
                y: 13
            }, {
                opacity: 1,
                y: 0,
                duration: .38,
                ease: 'power2.out',
                overwrite: true
            });
        }).observe(wizard, {
            childList: true
        });
    }
}
function start() {
    initMotion();
    initStudios();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {
    once: true
});
else start();
