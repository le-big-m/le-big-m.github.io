// =====================================================================
//  LE BIG M – effet dyal bombe dyal sbagha
//  1) mnin kat7el l'page: bombe katdouz 3la l'titre l'kbir w katrech-o
//  2) f l'hero (w rass page Shop): z-zaboun y9der yrech b l'souris / sbe3o
//     w sbagha katsil (coulures) w kattmse7 b chwiya
//  Bach tbeddel les couleurs: SPRAY_COLORS
// =====================================================================
(function () {
    const SPRAY_COLORS = ['#8d2929', '#eae7e1', '#ffffff', '#6e1f1f'];
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const section = document.querySelector('.hero') || document.querySelector('.page-hero');
    if (!section) return;
    const title = section.querySelector('h1');

    // ---------- canvas ----------
    const canvas = document.createElement('canvas');
    canvas.className = 'spray-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    section.prepend(canvas);
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, DPR = 1;
    function resize() {
        DPR = Math.min(window.devicePixelRatio || 1, 2);
        W = section.clientWidth; H = section.clientHeight;
        canvas.width = W * DPR; canvas.height = H * DPR;
        canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    // ---------- spray + coulures ----------
    const drips = [];
    const heat = new Map();           // ch7al t-rech f nefs l'blassa -> coulure
    let colorIndex = 0;
    let color = SPRAY_COLORS[0];

    function spray(x, y, radius, density) {
        // nuage khfif (overspray)
        const g = ctx.createRadialGradient(x, y, 0, x, y, radius * 1.6);
        g.addColorStop(0, hexA(color, 0.28));
        g.addColorStop(1, hexA(color, 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, radius * 1.6, 0, Math.PI * 2); ctx.fill();
        // nu9at
        ctx.fillStyle = color;
        for (let i = 0; i < density; i++) {
            const a = Math.random() * Math.PI * 2;
            const r = radius * Math.pow(Math.random(), 1.7);
            const s = Math.random() * 2.4 + 0.8;
            ctx.globalAlpha = 0.55 + Math.random() * 0.45;
            ctx.fillRect(x + Math.cos(a) * r, y + Math.sin(a) * r, s, s);
        }
        ctx.globalAlpha = 1;
        // ila t-rech bzaf f blassa wa7da -> sbagha katsil
        const key = Math.round(x / 14) + ':' + Math.round(y / 14);
        const h = (heat.get(key) || 0) + 1;
        heat.set(key, h);
        if (h === 5 && drips.length < 60) {
            drips.push({ x: x + (Math.random() - 0.5) * radius, y: y + radius * 0.3, len: 0,
                max: 30 + Math.random() * 70, w: 2 + Math.random() * 2.5, c: color, v: 0.6 + Math.random() * 0.8 });
        }
    }

    function hexA(hex, a) {
        const n = parseInt(hex.slice(1), 16);
        return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
    }

    let lastFade = 0;
    function tick(t) {
        // coulures
        for (let i = drips.length - 1; i >= 0; i--) {
            const d = drips[i];
            if (d.len >= d.max) { drips.splice(i, 1); continue; }
            const step = d.v * (1 - d.len / d.max) + 0.15;
            ctx.strokeStyle = d.c; ctx.lineWidth = d.w; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(d.x, d.y + d.len); ctx.lineTo(d.x, d.y + d.len + step); ctx.stroke();
            d.len += step;
            if (d.len >= d.max) { ctx.fillStyle = d.c; ctx.beginPath(); ctx.arc(d.x, d.y + d.len, d.w * 0.9, 0, Math.PI * 2); ctx.fill(); }
        }
        // sbagha kattmse7 b chwiya (bach ma t3emerch l'hero)
        if (t - lastFade > 90) {
            lastFade = t;
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = 'rgba(0,0,0,0.02)';
            ctx.fillRect(0, 0, W, H);
            ctx.globalCompositeOperation = 'source-over';
            if (heat.size > 4000) heat.clear();
        }
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    // ---------- z-zaboun kayrech ----------
    let lastPoint = null;
    function pointFrom(e) {
        const r = section.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    function onMove(e) {
        if (e.target.closest && e.target.closest('a,button,input,.cabinet')) { lastPoint = null; return; }
        const p = pointFrom(e);
        if (lastPoint) {
            // n3emmer l'ster bin jouj nu9at bach ykoun khat mtwasel
            const dx = p.x - lastPoint.x, dy = p.y - lastPoint.y;
            const dist = Math.hypot(dx, dy);
            const steps = Math.min(40, Math.ceil(dist / 5));
            for (let i = 1; i <= steps; i++) spray(lastPoint.x + dx * i / steps, lastPoint.y + dy * i / steps, 20, 34);
        } else {
            spray(p.x, p.y, 20, 40);
        }
        lastPoint = p;
    }
    section.addEventListener('pointerenter', () => {
        colorIndex = (colorIndex + 1) % SPRAY_COLORS.length;
        color = SPRAY_COLORS[colorIndex];
    });
    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', () => { lastPoint = null; });
    section.addEventListener('pointerdown', e => {
        if (e.target.closest && e.target.closest('a,button,input,.cabinet')) return;
        colorIndex = (colorIndex + 1) % SPRAY_COLORS.length;
        color = SPRAY_COLORS[colorIndex];
        const p = pointFrom(e);
        for (let i = 0; i < 6; i++) spray(p.x, p.y, 22, 40);   // "pchhh"
    });

    // ---------- l'bombe katrech l'titre mnin kat7el l'page ----------
    if (!title || reduceMotion) return;
    const can = document.createElement('img');
    can.src = 'images/bg/spray-can.svg?v=20261228e';
    can.alt = '';
    can.className = 'spray-can';
    can.setAttribute('aria-hidden', 'true');
    section.appendChild(can);
    title.classList.add('spray-reveal');

    function intro() {
        const sr = section.getBoundingClientRect();
        const tr = title.getBoundingClientRect();
        const x0 = tr.left - sr.left - 10, x1 = tr.right - sr.left + 10;
        const y0 = tr.top - sr.top, h = tr.height;
        const lines = Math.max(1, Math.round(h / (parseFloat(getComputedStyle(title).fontSize) * 0.95)));
        const dur = 1700;
        const start = performance.now();
        can.classList.add('show');
        title.classList.add('spraying');
        let prevColor = color;
        function step(now) {
            const k = Math.min(1, (now - start) / dur);
            // l'bombe katmchi men l'isser l l'imin, w katnzel ster b ster
            const lineK = k * lines;
            const line = Math.min(lines - 1, Math.floor(lineK));
            const within = lineK - line;
            const x = x0 + (x1 - x0) * within;
            const y = y0 + h * ((line + 0.55) / lines) + Math.sin(now / 40) * 6;
            can.style.transform = `translate(${x}px, ${y - 110}px) rotate(18deg)`;
            color = line % 2 ? '#eae7e1' : '#8d2929';
            spray(x - 6, y, 26, 40);
            title.style.setProperty('--spray-k', k.toFixed(3));
            if (k < 1) requestAnimationFrame(step);
            else {
                color = prevColor;
                title.classList.remove('spraying');
                title.classList.add('sprayed');
                can.classList.remove('show');
                // l'ghbra dyal sbagha katmchi bach l'hero yb9a n9i
                canvas.style.transition = 'opacity .9s ease'; canvas.style.opacity = '0';
                setTimeout(() => { ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.style.opacity = ''; }, 950);
            }
        }
        requestAnimationFrame(step);
    }
    // nsnna l'font w l'animation dyal l'page
    const go = () => setTimeout(intro, 350);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else window.addEventListener('load', go);
})();
