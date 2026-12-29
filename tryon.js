// =====================================================================
//  LE BIG M – Essayage 3D b l'caméra
//  Kay7el l'caméra, kayl9a l'wjeh (MediaPipe Face Landmarker), w kayrkkeb
//  l'casquette ola l'lunettes b 3D (three.js) 3la r-ras.
//  Walou ma kaytsift: l'video kat9ra ghir f l'appareil dyal z-zaboun.
//  ⚠️ L'caméra khdama ghir f https:// ola f localhost.
// =====================================================================

const MP_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const CAP_SECTIONS = ['snapbacks', 'fitted', 'dad', 'trucker', 'fivepanel', 'sportcap'];

export const loadThree = () => import(THREE_URL);

let libsPromise = null;
export function loadLibs() {
    if (!libsPromise) {
        libsPromise = (async () => {
            const [THREE, vision] = await Promise.all([import(THREE_URL), import(MP_URL + '/vision_bundle.mjs')]);
            const files = await vision.FilesetResolver.forVisionTasks(MP_URL + '/wasm');
            const make = delegate => vision.FaceLandmarker.createFromOptions(files, {
                baseOptions: { modelAssetPath: MODEL_URL, delegate },
                runningMode: 'VIDEO', numFaces: 1
            });
            let landmarker;
            try { landmarker = await make('GPU'); } catch (e) { landmarker = await make('CPU'); }
            return { THREE, landmarker };
        })();
        libsPromise.catch(() => { libsPromise = null; });
    }
    return libsPromise;
}

// ---------------------------------------------------------------------
//  Les modèles 3D (unité = l'masafa bin jouj 3iyoun, d)
// ---------------------------------------------------------------------
export function buildCap(THREE, p, c) {
    c = c || { crown: '#151515', brim: '#151515', accent: '#8d2929' };
    const g = new THREE.Group();
    const s = p.section;
    const low = s === 'dad' || s === 'fivepanel';
    const flat = s === 'snapbacks' || s === 'fitted';
    const H = low ? 0.7 : 0.86;

    // l'ras (dome)
    const domeGeo = new THREE.SphereGeometry(1, 56, 28, 0, Math.PI * 2, 0, Math.PI / 2);
    const crown = new THREE.Color(c.crown), mesh = new THREE.Color(c.mesh || c.crown);
    const cols = [];
    const pos = domeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
        const z = pos.getZ(i), x = pos.getX(i);
        const isMesh = s === 'trucker' && (z < 0.1 || Math.abs(x) > 0.62);
        const col = isMesh ? mesh : crown;
        cols.push(col.r, col.g, col.b);
    }
    domeGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const domeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.02, side: THREE.DoubleSide });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    dome.scale.set(0.93, H, 1.06);
    g.add(dome);

    // l'khyata dyal l'panneaux (6) + l'bande l'te7t
    const seamMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(c.crown).multiplyScalar(0.55), roughness: 0.9 });
    for (let k = 0; k < 6; k++) {
        const a = k * Math.PI / 3 + Math.PI / 2;
        const pts = [];
        for (let j = 0; j <= 16; j++) {
            const ph = (j / 16) * Math.PI / 2;
            pts.push(new THREE.Vector3(0.935 * Math.sin(ph) * Math.cos(a), H * 1.004 * Math.cos(ph), 1.065 * Math.sin(ph) * Math.sin(a)));
        }
        g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.011, 5, false), seamMat));
    }
    const band = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 8, 72), seamMat);
    band.rotation.x = Math.PI / 2; band.scale.set(0.93, 1.06, 1); band.position.y = 0.03;
    g.add(band);
    if (s !== 'trucker') {                                   // les 3iyoun dyal l'aération
        for (let k = 0; k < 6; k++) {
            const a = k * Math.PI / 3 + Math.PI / 2 + Math.PI / 6, ph = 0.5;
            const e = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.008, 6, 16), seamMat);
            const v = new THREE.Vector3(0.94 * Math.sin(ph) * Math.cos(a), H * Math.cos(ph), 1.07 * Math.sin(ph) * Math.sin(a));
            e.position.copy(v); e.lookAt(v.clone().multiplyScalar(2));
            g.add(e);
        }
    }

    // l'bouton l'fou9
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 8), new THREE.MeshStandardMaterial({ color: new THREE.Color(c.crown).multiplyScalar(0.8), roughness: 0.7 }));
    btn.position.set(0, H, 0);
    g.add(btn);

    // l'logo "M" l'9eddam
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    const x = cv.getContext('2d');
    x.fillStyle = c.accent; x.font = 'bold 190px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (p.id === 'dad-smile') {
        x.strokeStyle = c.accent; x.lineWidth = 16; x.beginPath(); x.arc(128, 128, 90, 0, Math.PI * 2); x.stroke();
        x.beginPath(); x.arc(128, 140, 50, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke();
        x.beginPath(); x.arc(98, 105, 12, 0, 7); x.arc(158, 105, 12, 0, 7); x.fill();
    } else {
        const L = c.logo || 'M';
        x.font = 'bold ' + (L.length > 2 ? 120 : L.length > 1 ? 150 : 190) + 'px Georgia, serif';
        x.fillText(L, 128, 140);
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.4), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.6 }));
    const ly = H * 0.42;
    logo.position.set(0, ly, 1.06 * Math.sqrt(1 - Math.pow(ly / H, 2)) + 0.012);
    logo.rotation.x = -Math.asin(ly / H) * 0.85;
    g.add(logo);

    // l'visière
    const shape = new THREE.Shape();
    shape.moveTo(-0.8, 0);
    shape.bezierCurveTo(-0.82, 0.55, -0.45, 0.88, 0, 0.9);
    shape.bezierCurveTo(0.45, 0.88, 0.82, 0.55, 0.8, 0);
    shape.lineTo(-0.8, 0);
    const brimGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false, curveSegments: 24 });
    brimGeo.rotateX(Math.PI / 2);                      // l'visière katmchi l'9eddam (+z)
    brimGeo.translate(0, 0.02, 0.55);
    const bp = brimGeo.attributes.position;
    for (let i = 0; i < bp.count; i++) {               // visière m3wja: ljnab kayhbtou
        const xx = bp.getX(i), zz = bp.getZ(i);
        const bend = flat ? 0.04 : 0.32;
        bp.setY(i, bp.getY(i) - bend * xx * xx - (flat ? 0.05 : 0.14) * Math.max(0, zz - 0.55));
    }
    brimGeo.computeVertexNormals();
    const brim = new THREE.Mesh(brimGeo, new THREE.MeshStandardMaterial({ color: c.brim, roughness: 0.8, side: THREE.DoubleSide }));
    g.add(brim);
    if (c.under) {                                   // loun dyal t7t l'visière
        const ug = brimGeo.clone(); ug.translate(0, -0.012, 0);
        g.add(new THREE.Mesh(ug, new THREE.MeshStandardMaterial({ color: c.under, roughness: 0.85, side: THREE.DoubleSide })));
    }

    if (s === 'fitted' || p.id === 'cp-snap-logo') {
        const st = new THREE.Mesh(new THREE.CircleGeometry(0.07, 24), new THREE.MeshStandardMaterial({ color: '#8d2929', metalness: 0.6, roughness: 0.3 }));
        st.rotation.x = -Math.PI / 2; st.position.set(0.32, 0.03, 1.0);
        g.add(st);
    }
    return g;
}

function lensShape(THREE, kind, k) {
    const sh = new THREE.Shape();
    const S = v => v * k;
    switch (kind) {
        case 'round': sh.absarc(0, 0, S(0.25), 0, Math.PI * 2, false); break;
        case 'oval': sh.absellipse(0, 0, S(0.29), S(0.16), 0, Math.PI * 2, false, 0); break;
        case 'cateye':
            sh.moveTo(S(-0.28), S(0.08)); sh.quadraticCurveTo(S(0), S(0.16), S(0.32), S(0.22));
            sh.quadraticCurveTo(S(0.3), S(-0.2), S(0), S(-0.2)); sh.quadraticCurveTo(S(-0.3), S(-0.18), S(-0.28), S(0.08)); break;
        case 'heart':
            sh.moveTo(0, S(-0.24)); sh.bezierCurveTo(S(-0.4), S(0), S(-0.24), S(0.3), 0, S(0.1));
            sh.bezierCurveTo(S(0.24), S(0.3), S(0.4), S(0), 0, S(-0.24)); break;
        case 'square': {
            const w = S(0.29), h = S(0.21), r = S(0.06);
            sh.moveTo(-w + r, h); sh.lineTo(w - r, h); sh.quadraticCurveTo(w, h, w, h - r); sh.lineTo(w, -h + r);
            sh.quadraticCurveTo(w, -h, w - r, -h); sh.lineTo(-w + r, -h); sh.quadraticCurveTo(-w, -h, -w, -h + r);
            sh.lineTo(-w, h - r); sh.quadraticCurveTo(-w, h, -w + r, h); break;
        }
        case 'shield':
            sh.moveTo(S(-0.78), S(0.16)); sh.quadraticCurveTo(0, S(0.3), S(0.78), S(0.16));
            sh.quadraticCurveTo(S(0.8), S(-0.12), S(0.5), S(-0.24)); sh.quadraticCurveTo(S(0.2), S(-0.3), S(0.08), S(-0.08));
            sh.quadraticCurveTo(0, S(0), S(-0.08), S(-0.08)); sh.quadraticCurveTo(S(-0.2), S(-0.3), S(-0.5), S(-0.24));
            sh.quadraticCurveTo(S(-0.8), S(-0.12), S(-0.78), S(0.16)); break;
        case 'goggle': {
            const w = S(0.78), h = S(0.24), r = S(0.16);
            sh.moveTo(-w + r, h); sh.lineTo(w - r, h); sh.quadraticCurveTo(w, h, w, h - r); sh.lineTo(w, -h + r);
            sh.quadraticCurveTo(w, -h, w - r, -h); sh.lineTo(S(0.12), -h); sh.quadraticCurveTo(0, S(-0.1), S(-0.12), -h);
            sh.lineTo(-w + r, -h); sh.quadraticCurveTo(-w, -h, -w, -h + r); sh.lineTo(-w, h - r); sh.quadraticCurveTo(-w, h, -w + r, h); break;
        }
        default:
            sh.moveTo(S(-0.28), S(0.18)); sh.lineTo(S(0.28), S(0.18)); sh.quadraticCurveTo(S(0.32), S(-0.22), 0, S(-0.2));
            sh.quadraticCurveTo(S(-0.32), S(-0.22), S(-0.28), S(0.18));
    }
    return sh;
}

function gradientLensMaterial(THREE, geo, lens) {
    const cols = lens.map(l => new THREE.Color(l));
    geo.computeBoundingBox();
    const bb = geo.boundingBox, pos = geo.attributes.position, out = [];
    for (let i = 0; i < pos.count; i++) {
        const tt = Math.min(1, Math.max(0, ((pos.getX(i) - bb.min.x) / (bb.max.x - bb.min.x + 1e-6)) * 0.6 + ((bb.max.y - pos.getY(i)) / (bb.max.y - bb.min.y + 1e-6)) * 0.4));
        const f = tt * (cols.length - 1), a = Math.floor(f), b = Math.min(cols.length - 1, a + 1);
        const col = cols[a].clone().lerp(cols[b], f - a);
        out.push(col.r, col.g, col.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(out, 3));
    return new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.82, metalness: 0.5, roughness: 0.12, side: THREE.DoubleSide });
}

export function buildGlasses(THREE, p, c) {
    c = c || { frame: '#151515', lens: ['#2a2a2a', '#000000'] };
    const g = new THREE.Group();
    const frameMat = new THREE.MeshStandardMaterial({ color: c.frame, metalness: p.id === 'rt-round' || p.id === 'rt-y2k' ? 0.8 : 0.15, roughness: 0.35 });
    const single = p.section === 'shields' || p.section === 'sport';
    let halfW;
    if (single) {
        const kind = p.id === 'sh-goggle' ? 'goggle' : 'shield';
        const lensGeo = new THREE.ShapeGeometry(lensShape(THREE, kind, 0.94), 32);
        g.add(new THREE.Mesh(lensGeo, gradientLensMaterial(THREE, lensGeo, c.lens)));
        const outer = lensShape(THREE, kind, 1.0);
        outer.holes.push(lensShape(THREE, kind, 0.94));
        const fr = new THREE.Mesh(new THREE.ExtrudeGeometry(outer, { depth: 0.05, bevelEnabled: false, curveSegments: 32 }), frameMat);
        fr.position.z = -0.025;
        g.add(fr);
        halfW = 0.78;
        // wrap: l'jnab kaymchiw lor chwiya
        g.children.forEach(m => {
            const pp = m.geometry.attributes.position;
            for (let i = 0; i < pp.count; i++) { const xx = pp.getX(i); pp.setZ(i, pp.getZ(i) - 0.28 * xx * xx); }
            m.geometry.computeVertexNormals();
        });
        if (kind === 'goggle') {
            const strap = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.06, 8, 48, Math.PI), new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.9 }));
            strap.rotation.x = Math.PI / 2; strap.rotation.z = Math.PI; strap.position.z = -0.3; strap.scale.set(0.95, 1.1, 1);
            g.add(strap);
        }
    } else {
        const kind = { 'rt-round': 'round', 'rt-y2k': 'oval', 'rt-square': 'square', 'rt-cateye': 'cateye', 'rt-heart': 'heart' }[p.id] || 'wayfarer';
        const thin = kind === 'round' || kind === 'oval';
        const inner = thin ? 0.9 : 0.8;
        [-1, 1].forEach(side => {
            const lg = new THREE.Group();
            const lensGeo = new THREE.ShapeGeometry(lensShape(THREE, kind, inner), 32);
            if (side < 0 && kind === 'cateye') lensGeo.scale(-1, 1, 1);
            lg.add(new THREE.Mesh(lensGeo, gradientLensMaterial(THREE, lensGeo, c.lens)));
            const outer = lensShape(THREE, kind, 1.0);
            outer.holes.push(lensShape(THREE, kind, inner));
            const frGeo = new THREE.ExtrudeGeometry(outer, { depth: 0.045, bevelEnabled: false, curveSegments: 32 });
            if (side < 0 && kind === 'cateye') frGeo.scale(-1, 1, 1);
            const fr = new THREE.Mesh(frGeo, frameMat);
            fr.position.z = -0.022;
            lg.add(fr);
            lg.position.x = side * 0.34;
            lg.rotation.y = -side * 0.1;
            g.add(lg);
        });
        const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, thin ? 0.025 : 0.045, 0.04), frameMat);
        bridge.position.set(0, kind === 'heart' ? 0.02 : 0.06, 0.0);
        g.add(bridge);
        halfW = 0.34 + (kind === 'oval' ? 0.29 : kind === 'cateye' ? 0.32 : 0.29);
    }
    // l'branches (kaymchiw lor 3la wednin)
    [-1, 1].forEach(side => {
        const tmp = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.05, 1.15), frameMat);
        tmp.position.set(side * (halfW - 0.02), 0.08, -0.6);
        tmp.rotation.y = side * 0.06;
        g.add(tmp);
    });
    return g;
}

// ---------------------------------------------------------------------
//  L'modal
// ---------------------------------------------------------------------
function el(html) { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }

export async function openTryOn(p, opts) {
    const t = opts.t || (s => s);
    const isCap = CAP_SECTIONS.includes(p.section);
    const box = el(`
        <div class="tryon" role="dialog" aria-modal="true" aria-label="${t('Essayage 3D')}">
            <div class="tryon-backdrop" data-close></div>
            <div class="tryon-box">
                <div class="tryon-head">
                    <div><span class="tryon-kicker">${t('Essayage 3D')}</span><strong>${opts.name.replace(/</g, '&lt;')}</strong></div>
                    <button class="tryon-close" data-close aria-label="${t('Fermer')}"><span class="material-symbols-outlined">close</span></button>
                </div>
                <div class="tryon-stage">
                    <video playsinline muted autoplay></video>
                    <canvas></canvas>
                    <div class="tryon-status"><span class="tryon-spin"></span><span class="msg">${t('Chargement de la caméra…')}</span></div>
                </div>
                <div class="tryon-foot">
                    <p>${t("Rien n'est enregistré : l'image reste sur ton téléphone.")}</p>
                    <button class="btn btn-dark tryon-shot" type="button" disabled><span class="material-symbols-outlined">photo_camera</span>${t('Photo')}</button>
                </div>
            </div>
        </div>`);
    document.body.appendChild(box);
    requestAnimationFrame(() => box.classList.add('open'));
    const video = box.querySelector('video');
    const canvas = box.querySelector('canvas');
    const status = box.querySelector('.tryon-status');
    const msg = box.querySelector('.msg');
    const shot = box.querySelector('.tryon-shot');
    let stream = null, raf = 0, closed = false, renderer = null;

    const close = () => {
        closed = true;
        cancelAnimationFrame(raf);
        if (stream) stream.getTracks().forEach(tr => tr.stop());
        if (renderer) renderer.dispose();
        box.classList.remove('open');
        setTimeout(() => box.remove(), 250);
        document.removeEventListener('keydown', onKey, true);
    };
    const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    document.addEventListener('keydown', onKey, true);
    box.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
    const fail = text => { status.classList.add('error'); msg.textContent = text; };

    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
    } catch (e) { fail(t('Caméra refusée ou indisponible. Autorise la caméra dans ton navigateur.')); return; }
    if (closed) { stream.getTracks().forEach(tr => tr.stop()); return; }
    video.srcObject = stream;
    await video.play().catch(() => {});
    await new Promise(r => (video.videoWidth ? r() : video.addEventListener('loadedmetadata', r, { once: true })));

    let libs;
    try { libs = await loadLibs(); } catch (e) { fail(t("Impossible de charger l'essayage. Vérifie ta connexion internet.")); return; }
    if (closed) return;
    const { THREE, landmarker } = libs;

    const W = video.videoWidth, H = video.videoHeight;
    box.querySelector('.tryon-stage').style.aspectRatio = W + ' / ' + H;
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.setSize(W, H, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -10000, 10000);
    camera.position.z = 5000;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(0.3, 1, 1); scene.add(sun);

    // l'ras kaykhabbi l'branches / lor dyal l'casquette (ma kaybanch, ghir depth)
    const head = new THREE.Group();
    const occ = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), new THREE.MeshBasicMaterial({ colorWrite: false }));
    occ.renderOrder = -1;
    head.add(occ);
    const product = isCap ? buildCap(THREE, p, opts.colors) : buildGlasses(THREE, p, opts.colors);
    head.add(product);
    head.visible = false;
    scene.add(head);
    if (isCap) { occ.position.set(0, -0.95, -0.95); occ.scale.set(0.84, 1.15, 1.0); product.position.set(0, -0.12, -0.92); }
    else { occ.position.set(0, -0.3, -1.1); occ.scale.set(0.86, 1.25, 1.02); product.position.set(0, -0.06, 0.12); }

    const V = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), M = new THREE.Matrix4();
    const P = (lm, i) => new THREE.Vector3((lm[i].x - 0.5) * W, (0.5 - lm[i].y) * H, -lm[i].z * W);
    let ready = false, lost = 0;

    status.classList.add('hint');
    msg.textContent = t('Mets ton visage face à la caméra');

    const loop = () => {
        if (closed) return;
        raf = requestAnimationFrame(loop);
        if (video.readyState < 2) return;
        let res;
        try { res = landmarker.detectForVideo(video, performance.now()); } catch (e) { return; }
        const lm = res && res.faceLandmarks && res.faceLandmarks[0];
        if (lm) {
            lost = 0;
            const rE = P(lm, 33), lE = P(lm, 263), top = P(lm, 10), chin = P(lm, 152);
            const xAxis = lE.clone().sub(rE);
            const d = xAxis.length();
            xAxis.normalize();
            const yRaw = top.clone().sub(chin);
            const zAxis = new THREE.Vector3().crossVectors(xAxis, yRaw).normalize();
            const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();
            M.makeBasis(xAxis, yAxis, zAxis);
            tmpQ.setFromRotationMatrix(M);
            const anchor = isCap ? top : P(lm, 168);
            if (!ready) { head.quaternion.copy(tmpQ); head.position.copy(anchor); head.scale.setScalar(d); ready = true; }
            else {
                head.quaternion.slerp(tmpQ, 0.55);
                head.position.lerp(anchor, 0.6);
                V.setScalar(d); head.scale.lerp(V, 0.5);
            }
            head.visible = true;
            status.classList.add('hide');
            shot.disabled = false;
        } else if (++lost > 8) {
            head.visible = false;
            status.classList.remove('hide');
        }
        renderer.render(scene, camera);
    };
    loop();

    // tswira: l'video + l'produit (b7al mraya)
    shot.addEventListener('click', () => {
        const out = document.createElement('canvas'); out.width = W; out.height = H;
        const x = out.getContext('2d');
        x.translate(W, 0); x.scale(-1, 1);
        x.drawImage(video, 0, 0, W, H);
        x.drawImage(canvas, 0, 0, W, H);
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(0, H - 54, W, 54);
        x.fillStyle = '#eae7e1'; x.font = '600 22px sans-serif'; x.fillText('LE BIG M · ' + opts.name, 20, H - 20);
        const a = document.createElement('a');
        a.download = 'le-big-m-essayage.png';
        a.href = out.toDataURL('image/png');
        a.click();
    });
}
