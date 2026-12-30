// =====================================================================
//  LE BIG M – hero background "thermal" (caméra thermique)
//  Metaballs (somme de gaussiennes) → niveaux en bandes → palette inferno.
//  WebGL (shader sghir, bla library), w canvas 2D ila ma kaynch WebGL.
//  Kaywaqef mnin l'hero ma kaybanch / l'onglet mkhbbi, w kayrsem tswira
//  wa7da ila prefers-reduced-motion.
//  Bach t7iydo: 7iyed <script src="thermal.js"> mn index.html
//  w bloc "THERMAL HERO" f luxe.css.
// =====================================================================
(() => {
    const host = document.querySelector('.intro');
    if (!host) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'thermal-bg';
    canvas.setAttribute('aria-hidden', 'true');
    host.prepend(canvas);

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const BANDS = 10;   // ch7al mn niveau (les bandes li kaybano)
    const FPS = 30;

    // ta7t l'ktba (kicker, titre, paragraphe, bouton outline) l's5ana katnqas,
    // bach l'ktba dima t9ra. Les zones: rectangles dyal les lignes (Range).
    const MAXR = 10, COOL = 0.16, FEATHER = 0.09;
    const rects = new Float32Array(MAXR * 4).fill(-9);   // x0,y0,x1,y1 (0..1); -9 = khawi
    let pushRects = () => {};
    function collectRects() {
        const H = host.getBoundingClientRect();
        if (!H.width || !H.height) return;
        const out = [];
        const add = r => { if (r.width && r.height) out.push(r); };
        host.querySelectorAll('.intro .kicker, .intro h1, .intro-text p').forEach(el => {
            const rg = document.createRange(); rg.selectNodeContents(el);
            [...rg.getClientRects()].forEach(add);
        });
        host.querySelectorAll('.intro .btn-outline').forEach(el => add(el.getBoundingClientRect()));
        rects.fill(-9);
        out.slice(0, MAXR).forEach((r, i) => {
            rects.set([(r.left - H.left) / H.width, (r.top - H.top) / H.height,
                       (r.right - H.left) / H.width, (r.bottom - H.top) / H.height], i * 4);
        });
        pushRects();
    }

    // palette inferno: k7el-violet → violet → magenta → a7mer → orange → sfer → bid
    const STOPS = [
        [0.00, 0x0d, 0x05, 0x14], [0.12, 0x1b, 0x0c, 0x41], [0.24, 0x4a, 0x0c, 0x6b],
        [0.36, 0x78, 0x1c, 0x6d], [0.48, 0xa5, 0x2c, 0x60], [0.60, 0xcf, 0x44, 0x46],
        [0.71, 0xed, 0x69, 0x25], [0.81, 0xfb, 0x9b, 0x06], [0.89, 0xf7, 0xd1, 0x3d],
        [0.95, 0xfc, 0xff, 0xa4], [1.00, 0xff, 0xff, 0xff]
    ];
    const ramp = t => {
        for (let i = 1; i < STOPS.length; i++) if (t <= STOPS[i][0]) {
            const a = STOPS[i - 1], b = STOPS[i], k = (t - a[0]) / (b[0] - a[0]);
            return [0, 1, 2].map(c => a[c + 1] + (b[c + 1] - a[c + 1]) * k);
        }
        return [255, 255, 255];
    };
    // kol bande b loun wa7ed
    const LUT = Array.from({ length: BANDS }, (_, i) => ramp(i / (BANDS - 1)));

    // les blobs: x,y (0..1), r (b 3lou dyal l'hero), mouvement Lissajous b chwiya
    const BLOBS = [
        { x: .74, y: .50, r: .42, w: 1.0, ax: .12, ay: .20, sx: .00011, sy: .00017, p: 0.0 },
        { x: .92, y: .22, r: .30, w: .9,  ax: .06, ay: .16, sx: .00015, sy: .00010, p: 1.7 },
        { x: .58, y: .88, r: .32, w: .8,  ax: .16, ay: .10, sx: .00009, sy: .00014, p: 3.1 },
        { x: .30, y: .12, r: .26, w: .55, ax: .14, ay: .10, sx: .00013, sy: .00008, p: 4.4 },
        { x: .10, y: .92, r: .30, w: .55, ax: .08, ay: .08, sx: .00008, sy: .00012, p: 2.2 },
        { x: .98, y: .86, r: .28, w: .85, ax: .05, ay: .10, sx: .00012, sy: .00016, p: 5.3 },
        { x: .46, y: .45, r: .22, w: .45, ax: .20, ay: .22, sx: .00007, sy: .00011, p: 0.9 }
    ];
    const N = BLOBS.length;
    let aspect = 1;
    const pos = new Float32Array(N * 4);   // x, y, r, w l'kol blob
    function updateBlobs(now) {
        const narrow = aspect < 1.2;         // tilifon: l'hero twil, les blobs kbar
        BLOBS.forEach((b, i) => {
            pos[i * 4]     = (b.x + b.ax * Math.sin(now * b.sx + b.p)) * aspect;
            pos[i * 4 + 1] = b.y + b.ay * Math.cos(now * b.sy + b.p * 1.3);
            pos[i * 4 + 2] = b.r * (narrow ? 1.3 : 1) * (1 + 0.1 * Math.sin(now * 0.0004 + b.p));
            pos[i * 4 + 3] = b.w;
        });
    }

    // ------------------------------------------------------------ WebGL
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'low-power' });
    let draw, resize;

    if (gl) {
        const vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
        const fs = `precision mediump float;
uniform vec2 res; uniform float asp; uniform vec4 b[${N}]; uniform vec3 lut[${BANDS}]; uniform vec4 rc[${MAXR}]; uniform float fe;
vec3 pick(float i){ vec3 c=lut[0];
  for(int k=1;k<${BANDS};k++){ if(float(k)<=i) c=lut[k]; } return c; }
void main(){
  vec2 uv=gl_FragCoord.xy/res; uv.y=1.-uv.y; vec2 p=vec2(uv.x*asp,uv.y);
  float f=0.;
  for(int i=0;i<${N};i++){ vec2 d=p-b[i].xy; f+=b[i].w*exp(-dot(d,d)/(b[i].z*b[i].z)); }
  // ta7t l'ktba: l's5ana katnqas (bach t9ra)
  float m=1.;
  for(int i=0;i<${MAXR};i++){ vec4 r=rc[i]; vec2 q=max(vec2(r.x*asp-p.x,r.y-p.y),vec2(p.x-r.z*asp,p.y-r.w)); float dd=length(max(q,0.)); m=min(m,mix(${COOL.toFixed(2)},1.,smoothstep(0.,fe,dd))); }
  f*=m;
  float v=clamp(1.-exp(-f*1.35),0.,.9999)*${BANDS}.;
  float lv=floor(v); float e=smoothstep(.9,1.,fract(v));   // bord n9i bin les bandes
  vec3 c=mix(pick(lv),pick(min(lv+1.,${BANDS - 1}.)),e);
  gl_FragColor=vec4(c,1.);
}`;
        const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
        const prog = gl.createProgram();
        gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
        gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(prog);
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            gl.useProgram(prog);
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(prog, 'a');
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            const uRes = gl.getUniformLocation(prog, 'res'), uAsp = gl.getUniformLocation(prog, 'asp');
            const uB = gl.getUniformLocation(prog, 'b'), uL = gl.getUniformLocation(prog, 'lut');
            gl.uniform3fv(uL, new Float32Array(LUT.flat().map(x => x / 255)));
            resize = () => {
                const s = Math.min(1.5, devicePixelRatio || 1) * 0.6;   // 9yas sghir: khfif 3la tilifon
                const w = host.clientWidth, h = host.clientHeight;
                canvas.width = Math.max(8, Math.round(w * s));
                canvas.height = Math.max(8, Math.round(h * s));
                aspect = w / Math.max(1, h);
                gl.viewport(0, 0, canvas.width, canvas.height);
                gl.uniform2f(uRes, canvas.width, canvas.height);
                gl.uniform1f(uAsp, aspect);
            };
            const uR = gl.getUniformLocation(prog, 'rc'), uF = gl.getUniformLocation(prog, 'fe');
            pushRects = () => { gl.uniform4fv(uR, rects); gl.uniform1f(uF, FEATHER); };
            draw = now => {
                updateBlobs(now);
                gl.uniform4fv(uB, pos);
                gl.drawArrays(gl.TRIANGLES, 0, 3);
            };
        }
    }

    // ------------------------------------------------------------ canvas 2D (ila ma kaynch WebGL)
    // nefs l'mask dyal l'shader (ta7t l'ktba bared)
    const coolAt = (px, py) => {
        let m = 1;
        for (let i = 0; i < MAXR; i++) {
            const qx = Math.max(rects[i * 4] * aspect - px, px - rects[i * 4 + 2] * aspect, 0);
            const qy = Math.max(rects[i * 4 + 1] - py, py - rects[i * 4 + 3], 0);
            const dd = Math.hypot(qx, qy), k = Math.min(1, dd / FEATHER), s = k * k * (3 - 2 * k);
            m = Math.min(m, COOL + (1 - COOL) * s);
        }
        return m;
    };
    if (!draw) {
        const ctx = canvas.getContext('2d');
        const STEP = 5;
        let cols = 0, rows = 0, img = null;
        resize = () => {
            const w = host.clientWidth, h = host.clientHeight;
            cols = Math.max(8, Math.ceil(w / STEP)); rows = Math.max(8, Math.ceil(h / STEP));
            aspect = w / Math.max(1, h);
            canvas.width = cols; canvas.height = rows;
            img = ctx.createImageData(cols, rows);
        };
        draw = now => {
            updateBlobs(now);
            const d = img.data; let o = 0;
            for (let y = 0; y < rows; y++) {
                const fy = (y + .5) / rows;
                for (let x = 0; x < cols; x++) {
                    const fx = (x + .5) / cols * aspect;
                    let f = 0;
                    for (let i = 0; i < N; i++) {
                        const dx = fx - pos[i * 4], dy = fy - pos[i * 4 + 1], r = pos[i * 4 + 2];
                        f += pos[i * 4 + 3] * Math.exp(-(dx * dx + dy * dy) / (r * r));
                    }
                    f *= coolAt(fx, fy);
                    const c = LUT[Math.min(BANDS - 1, Math.floor((1 - Math.exp(-f * 1.35)) * BANDS))];
                    d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; o += 4;
                }
            }
            ctx.putImageData(img, 0, 0);
        };
    }

    let t = 20000;   // l'tswira l'ouwla
    const refresh = () => { resize(); collectRects(); draw(t); };
    refresh();
    if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(host);
    else addEventListener('resize', refresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);   // les lignes kaytbddlo mnin l'police katcharja
    addEventListener('load', refresh);
    if (reduce) return;   // prefers-reduced-motion: tswira wa7da, bla mouvement

    let visible = true, running = false, prev = 0;
    function loop(ts) {
        if (!visible || document.hidden) { running = false; return; }
        requestAnimationFrame(loop);
        if (prev && ts - prev < 1000 / FPS) return;
        t += prev ? Math.min(100, ts - prev) : 16;
        prev = ts;
        draw(t);
    }
    function start() { if (!running && visible && !document.hidden) { running = true; prev = 0; requestAnimationFrame(loop); } }
    if ('IntersectionObserver' in window)
        new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) start(); }).observe(host);
    document.addEventListener('visibilitychange', start);
    start();
})();
