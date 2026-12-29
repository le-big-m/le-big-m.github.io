// =====================================================================
//  LE BIG M – effets 3D dyal t-thème luxe
//  1) rsoumat f les carrés dyal catégories w f "La boutique"
//  2) cartes kaymilou m3a l'souris (tilt 3D) + lame3 dahabi
//  3) hero b parallaxe (l'vitrine katmil m3a l'souris)
//  4) Showroom 3D: l'produits kaydouro (three.js), glisse bach tdourhom
// =====================================================================
(function () {
    const hasArt = typeof vitrineArt === 'function' && typeof PRODUCTS !== 'undefined';
    const byId = id => (typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === id) : null);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // ---- 1) rsoumat blast les emojis ----
    // Bach tbeddel l'produit li kayban f kol carré, bddel l'id hna.
    const TILE_ART = { shields: 'sh-laser', retro: 'rt-round', sport: 'sp-run', snapbacks: 'cp-snap-neon', fitted: 'ft-crown',
        dad: 'dad-smile', trucker: 'tr-sunset', fivepanel: 'fp-print', sportcap: 'sc-run' };
    if (hasArt) {
        document.querySelectorAll('.cat-tile').forEach(tile => {
            const sec = (tile.getAttribute('href') || '').split('#')[1];
            const p = byId(TILE_ART[sec]);
            const em = tile.querySelector('.emoji');
            if (p && em) { em.innerHTML = vitrineDrawing(p); em.classList.add('has-art'); }
        });
        const figs = document.querySelectorAll('.store-photos figure.ph span');
        ['sh-flamingo', 'cp-snap-logo'].forEach((id, i) => {
            const p = byId(id) || { id, section: i ? 'snapbacks' : 'shields', name: '', brand: '' };   // rasm, machi produit
            if (p && figs[i]) { figs[i].innerHTML = vitrineDrawing(p); figs[i].classList.add('has-art'); }
        });
    }

    // ---- 2) tilt 3D ----
    const TILT_SEL = '.product-card, .cat-tile, .step, .store-photos figure, .ig-follow';
    if (finePointer && !reduce) {
        let cur = null;
        const reset = el => {
            el.classList.remove('tilting');
            el.style.transform = '';
        };
        document.addEventListener('pointermove', e => {
            const el = e.target.closest(TILT_SEL);
            if (cur && cur !== el) { reset(cur); cur = null; }
            if (!el) return;
            if (!el.classList.contains('tilt')) {
                el.classList.add('tilt');
                if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
                el.insertAdjacentHTML('beforeend', '<span class="tilt-shine" aria-hidden="true"></span>');
            }
            cur = el;
            const r = el.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            const max = el.classList.contains('product-card') ? 9 : 7;
            el.classList.add('tilting');
            el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg) translateY(-4px)`;
            el.style.setProperty('--mx', (x * 100) + '%');
            el.style.setProperty('--my', (y * 100) + '%');
        }, { passive: true });
        document.addEventListener('pointerleave', () => { if (cur) { reset(cur); cur = null; } });
    }

    // ---- 3) hero parallaxe ----
    const hero = document.querySelector('.hero');
    if (hero && finePointer && !reduce) {
        const text = hero.querySelector('.hero-text');
        const vis = hero.querySelector('.hero-visual');
        let raf = 0, tx = 0, ty = 0;
        hero.addEventListener('pointermove', e => {
            const r = hero.getBoundingClientRect();
            tx = (e.clientX - r.left) / r.width - 0.5;
            ty = (e.clientY - r.top) / r.height - 0.5;
            if (!raf) raf = requestAnimationFrame(() => {
                raf = 0;
                if (text) text.style.transform = `translate3d(${-tx * 14}px, ${-ty * 10}px, 0)`;
                if (vis) vis.style.transform = `perspective(1400px) rotateY(${tx * 7}deg) rotateX(${-ty * 5}deg) translateZ(0)`;
            });
        });
        hero.addEventListener('pointerleave', () => {
            if (text) text.style.transform = '';
            if (vis) vis.style.transform = '';
        });
    }

    // ---- 4) Showroom 3D ----
    // Bddel had l'liste bach tkhtar chno kaydour f l'showroom.
    const SHOWROOM_IDS = ['cp-snap-neon', 'sh-laser', 'tr-sunset', 'rt-cateye', 'ft-crown', 'sh-flamingo', 'dad-smile', 'rt-round'];
    // 3D dyal ay produit f ay blasa (fenêtre dyal l'produit): mount3D(element, produit)
    window.mount3D = (el, p) => import('./tryon.js?v=20261229c').then(async m => {
        const THREE = await m.loadThree();
        const api = initStage(THREE, m, el, 1.3);
        api.setProduct(p);
        return api;
    });

    const stage = document.getElementById('sr-stage');
    if (!stage || typeof PRODUCTS === 'undefined') return;
    let items = SHOWROOM_IDS.map(byId).filter(Boolean);
    if (!items.length) items = PRODUCTS.slice(0, 8);          // ila l'liste khawya: l'ewlin f l'catalogue
    if (!items.length) { const s = document.getElementById('showroom'); if (s) s.hidden = true; return; }   // catalogue khawi
    const tr = typeof t === 'function' ? t : s => s;
    const nm = p => (typeof pName === 'function' ? pName(p) : p.name);
    const $ = id => document.getElementById(id);
    let idx = 0, api = null;

    const dots = $('sr-dots');
    dots.innerHTML = items.map((p, i) => `<button type="button" data-i="${i}" aria-label="${nm(p).replace(/"/g, '&quot;')}">${hasArt ? vitrineDrawing(p) : ''}</button>`).join('');

    function show(i) {
        idx = (i + items.length) % items.length;
        const p = items[idx];
        $('sr-brand').textContent = typeof pBrand === 'function' ? pBrand(p) : p.brand;
        $('sr-name').textContent = nm(p);
        $('sr-meta').textContent = typeof pMeta === 'function' ? pMeta(p) : (p.meta || '');
        dots.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === idx));
        if (hasArt && !api) $("sr-fallback").innerHTML = vitrineDrawing(p);
        if (api) api.setProduct(p);
    }
    dots.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) show(+b.dataset.i); });
    $('sr-prev').addEventListener('click', () => show(idx - 1));
    $('sr-next').addEventListener('click', () => show(idx + 1));
    $('sr-view').addEventListener('click', () => { if (typeof openQuickView === 'function') openQuickView(items[idx].id); });
    $('sr-try') && $('sr-try').addEventListener('click', () => {
        const p = items[idx];
        import('./tryon.js?v=20261229c').then(m => m.openTryOn(p, { t: tr, name: nm(p), colors: (typeof VITRINE_COLORS !== 'undefined' && VITRINE_COLORS[p.id]) || null }));
    });
    show(0);

    // l'3D kaytcharja ghir mnin l'showroom kayqrab ybane
    const start = () => import('./tryon.js?v=20261229c').then(async m => {
        const THREE = await m.loadThree();
        api = initStage(THREE, m, stage);
        $('sr-fallback').innerHTML = '';
        api.setProduct(items[idx]);
    }).catch(() => { /* bla internet: kayb9a r-rasm */ });
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '300px' });
        io.observe(stage);
    } else start();

    function initStage(THREE, m, stage, zoom = 1) {
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        stage.prepend(renderer.domElement);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
        camera.position.set(0, 1.7 / zoom, 9.2 / zoom);   // zoom > 1: l'camera 9rib, l'produit kbir
        camera.lookAt(0, -0.05, 0);

        scene.add(new THREE.HemisphereLight(0xffffff, 0x202024, 1.1));
        const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(2.5, 4, 3); scene.add(key);
        const rim = new THREE.DirectionalLight(0xffffff, 2.2); rim.position.set(-3, 2, -3); scene.add(rim);
        const fill = new THREE.PointLight(0xffffff, 6, 12); fill.position.set(0, 1, 4); scene.add(fill);

        // socle dahabi
        const ped = new THREE.Group();
        const top = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.6, 0.12, 64), new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.35, metalness: 0.4 }));
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.025, 12, 96), new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.25, metalness: 1, emissive: 0x222222 }));
        ring.rotation.x = Math.PI / 2; ring.position.y = 0.06;
        const base = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.75, 0.5, 64), new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.6, metalness: 0.2 }));
        base.position.y = -0.31;
        ped.add(top, ring, base);
        ped.position.y = -0.9;
        scene.add(ped);
        // dell rtab
        const sc = document.createElement('canvas'); sc.width = sc.height = 128;
        const sx = sc.getContext('2d'); const gr = sx.createRadialGradient(64, 64, 4, 64, 64, 62);
        gr.addColorStop(0, 'rgba(0,0,0,.65)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
        const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
        shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.83;
        scene.add(shadow);

        const holder = new THREE.Group();
        scene.add(holder);
        let model = null, modelIsCap = true, rotY = 0.6, vel = 0, dragging = false, lastX = 0, spinIn = 0, visible = true;

        function setProduct(p) {
            const isCap = ['snapbacks', 'fitted', 'dad', 'trucker', 'fivepanel', 'sportcap'].includes(p.section);
            const c = (typeof VITRINE_COLORS !== 'undefined' && VITRINE_COLORS[p.id]) || null;
            const obj = isCap ? m.buildCap(THREE, p, c) : m.buildGlasses(THREE, p, c);
            // l'aperçu: bid w k7el
            if (p.preview) obj.traverse(o => [].concat(o.material || []).forEach(mt => { if (mt.color) { const l = mt.color.r * .299 + mt.color.g * .587 + mt.color.b * .114; mt.color.setRGB(l, l, l); } }));
            // n-centriw l'modèle w nkebrouh 3la 9ed l'socle
            const box = new THREE.Box3().setFromObject(obj);
            const size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
            const k = (isCap ? 2.2 : 2.5) / Math.max(size.x, size.z * 0.9, size.y);
            const wrap = new THREE.Group();
            obj.position.sub(center);
            wrap.add(obj);
            wrap.scale.setScalar(k);
            wrap.position.y = -0.84 + (size.y * k) / 2 + (isCap ? 0.02 : 0.35);
            if (!isCap) wrap.rotation.x = -0.08;
            if (model) holder.remove(model);
            model = wrap;
            holder.add(model);
            modelIsCap = isCap;
            if (!isCap) rotY = 0;
            spinIn = 1;
        }

        const resize = () => {
            const w = stage.clientWidth, h = stage.clientHeight;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        };
        resize();
        if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage); else window.addEventListener('resize', resize);

        stage.addEventListener('pointerdown', e => {
            if (e.target.closest('button')) return;
            dragging = true; lastX = e.clientX; vel = 0; stage.setPointerCapture(e.pointerId);
        });
        stage.addEventListener('pointermove', e => {
            if (!dragging) return;
            const dx = e.clientX - lastX; lastX = e.clientX;
            vel = dx * 0.012; rotY += vel;
        });
        const up = () => { dragging = false; };
        stage.addEventListener('pointerup', up);
        stage.addEventListener('pointercancel', up);

        if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(stage);

        let last = performance.now();
        const loop = now => {
            if (dead) return;
            requestAnimationFrame(loop);
            const dt = Math.min(0.05, (now - last) / 1000); last = now;
            if (!visible) return;
            if (!dragging) {
                vel *= 0.94;
                rotY += vel + (reduce || !modelIsCap ? 0 : 0.35 * dt);
                if (!modelIsCap) rotY *= 0.985;              // l'lunettes kayrj3ou l'99eddam
            }
            holder.rotation.y = rotY + (modelIsCap || reduce ? 0 : Math.sin(now / 1300) * 0.55);
            if (model) {
                spinIn = Math.max(0, spinIn - dt * 1.8);
                const e = 1 - Math.pow(1 - (1 - spinIn), 3);
                model.rotation.y = (1 - e) * Math.PI * 1.2;
                const s = 0.6 + 0.4 * e;
                holder.scale.setScalar(s);
                holder.position.y = Math.sin(now / 900) * 0.04;
            }
            ring.material.emissiveIntensity = 0.8 + Math.sin(now / 600) * 0.3;
            renderer.render(scene, camera);
        };
        let dead = false;
        requestAnimationFrame(loop);
        // n7iydo kolchi mnin katsedd l'fenêtre (bach ma yb9awch WebGL kaykhdmo)
        const destroy = () => { dead = true; try { renderer.dispose(); renderer.forceContextLoss(); } catch (e) {} renderer.domElement.remove(); };
        return { setProduct, destroy };
    }
})();
