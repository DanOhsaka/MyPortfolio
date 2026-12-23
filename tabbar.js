/**
 * Bouncing-ball tab bar
 * A ball hops between tabs, changes to the tab's color on impact, and sends a
 * ripple across the page that lights up the hero icon field as it passes.
 */

'use strict';

(function () {
    const menu = document.getElementById('nav-menu');
    if (!menu) return;
    const links = Array.from(menu.querySelectorAll('.nav-link'));
    if (!links.length) return;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const FALLBACK_COLOR = '#818cf8';
    const RIPPLE_SPEED = 1.5; // px per ms, shared by the page ripple and the icon wave
    const IMPACT_AT = 0.7;    // fraction of the hop where the ball hits the tab

    const colorOf = (link) => (link && link.dataset.color) || FALLBACK_COLOR;
    links.forEach((link) => link.style.setProperty('--c', colorOf(link)));

    // Effects layer lives in its own <li> so the <ul> stays valid
    const fx = document.createElement('li');
    fx.className = 'tab-fx';
    fx.setAttribute('aria-hidden', 'true');
    const ball = document.createElement('span');
    ball.className = 'tab-ball';
    fx.append(ball);
    menu.appendChild(fx);

    const rippleLayer = document.createElement('div');
    rippleLayer.className = 'tab-ripple-layer';
    rippleLayer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(rippleLayer);

    const ACCENT_KEY = 'tabAccentRed';
    let accent = FALLBACK_COLOR;
    let current = null;
    let introDone = false;
    let hop = null;
    let impactTimer = 0;
    let revertTimer = 0;
    let lockedTarget = null;
    let lockTimer = 0;

    const at = (x, y, sx = 1, sy = sx) =>
        `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${sx}, ${sy})`;

    function geometry(link) {
        const m = menu.getBoundingClientRect();
        const r = link.getBoundingClientRect();
        const icon = link.querySelector('i') || link;
        const ir = icon.getBoundingClientRect();
        const x = r.left + r.width / 2 - m.left;
        const y = r.top + r.height / 2 - m.top;
        return {
            x,
            y,
            restY: Math.min(m.height - 4, ir.bottom - m.top + 12),
            vx: r.left + r.width / 2,
            vy: r.top + r.height / 2
        };
    }

    function ballPosition() {
        const m = menu.getBoundingClientRect();
        const b = ball.getBoundingClientRect();
        return { x: b.left + b.width / 2 - m.left, y: b.top + b.height / 2 - m.top };
    }

    function readStoredAccent() {
        try { return localStorage.getItem(ACCENT_KEY); } catch (_) { return null; }
    }

    function setAccent(color, persist) {
        accent = color;
        root.style.setProperty('--tab-accent', color);
        if (persist) {
            try { localStorage.setItem(ACCENT_KEY, color); } catch (_) { /* ignore */ }
        }
        window.dispatchEvent(new CustomEvent('tabaccent', { detail: { color } }));
    }

    function place(link) {
        if (!link) return;
        const g = geometry(link);
        ball.style.transform = at(g.x, g.restY);
        ball.style.color = accent;
    }

    function markActive(link) {
        links.forEach((l) => {
            const on = l === link;
            l.classList.toggle('active', on);
            if (on) l.setAttribute('aria-current', 'true');
            else l.removeAttribute('aria-current');
        });
    }

    // Only a click (recolor) changes the accent; scroll-driven glides keep the chosen color
    function light(link, opts) {
        links.forEach((l) => l.classList.toggle('is-lit', l === link));
        if (opts.recolor) setAccent(colorOf(link), true);
        const g = geometry(link);
        if (opts.sparks !== false) sparks(g, accent);
        if (!opts.ripple) return;
        ripple(g.vx, g.vy, accent);
        window.dispatchEvent(new CustomEvent('tabripple', {
            detail: { x: g.vx, y: g.vy, color: accent }
        }));
    }

    function sparks(g, color) {
        if (reduceMotion) return;
        for (let i = 0; i < 4; i++) {
            const s = document.createElement('span');
            s.className = 'tab-spark';
            s.style.color = color;
            fx.appendChild(s);
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.8;
            const dist = 22 + Math.random() * 18;
            const dx = Math.cos(angle) * dist;
            const dy = Math.sin(angle) * dist;
            s.animate([
                { transform: at(g.x, g.y, 1), opacity: 1 },
                { transform: at(g.x + dx, g.y + dy, 0.4), opacity: 0 }
            ], { duration: 500 + Math.random() * 250, easing: 'cubic-bezier(.15,.7,.3,1)' })
                .onfinish = () => s.remove();
        }
    }

    function ripple(vx, vy, color) {
        if (reduceMotion) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const r = Math.hypot(Math.max(vx, w - vx), Math.max(vy, h - vy));
        const el = document.createElement('span');
        el.className = 'tab-ripple';
        el.style.cssText = `left:${vx}px;top:${vy}px;width:${r * 2}px;height:${r * 2}px;`;
        el.style.setProperty('--c', color);
        rippleLayer.appendChild(el);
        el.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { transform: 'translate(-50%, -50%) scale(0.85)', opacity: 0.8, offset: 0.85 },
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 0 }
        ], { duration: r / RIPPLE_SPEED, easing: 'linear' }).onfinish = () => el.remove();
    }

    // Quadratic arc from a resting/visual position to the target tab, then settle under it
    function bounceTo(link, from, opts) {
        clearTimeout(impactTimer);
        clearTimeout(revertTimer);
        ball.classList.remove('is-line');
        if (hop) {
            from = ballPosition();
            hop.cancel();
        }

        const b = geometry(link);
        const startColor = getComputedStyle(ball).color;
        const endColor = opts.recolor ? colorOf(link) : accent;

        if (reduceMotion) {
            light(link, opts);
            place(link);
            return;
        }

        const a = from || { x: b.x, y: -56 };
        const dist = Math.abs(b.x - a.x);
        const duration = 520 + Math.min(260, dist * 0.45);
        const peakY = Math.min(a.y, b.y) - 30 - Math.min(22, dist * 0.055);
        const ctrl = { x: (a.x + b.x) / 2, y: 2 * peakY - (a.y + b.y) / 2 };

        const frames = [
            { transform: at(a.x, a.y), color: startColor, offset: 0 },
            { transform: at(a.x, a.y + 1, 1.25, 0.75), offset: 0.07 }
        ];
        const steps = 36;
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            const u = 1 - e;
            const x = u * u * a.x + 2 * u * e * ctrl.x + e * e * b.x;
            const y = u * u * a.y + 2 * u * e * ctrl.y + e * e * b.y;
            const stretch = 1 + Math.sin(t * Math.PI) * 0.22;
            frames.push({ transform: at(x, y, 1 / stretch, stretch), offset: 0.07 + (IMPACT_AT - 0.07) * t });
        }
        frames[frames.length - 1].color = endColor;
        frames.push(
            { transform: at(b.x, b.y, 1.4, 0.62), offset: IMPACT_AT + 0.04 },
            { transform: at(b.x, b.y - 8, 0.92, 1.08), offset: 0.84 },
            { transform: at(b.x, b.restY, 1.1, 0.9), offset: 0.94 },
            { transform: at(b.x, b.restY), color: endColor, offset: 1 }
        );

        ball.style.opacity = '1';
        hop = ball.animate(frames, { duration, easing: 'linear' });
        hop.onfinish = () => {
            ball.style.transform = at(b.x, b.restY);
            ball.style.color = endColor;
            hop = null;
        };
        impactTimer = setTimeout(() => light(link, opts), duration * IMPACT_AT);
        return duration * IMPACT_AT;
    }

    function glideTo(link, from) {
        clearTimeout(impactTimer);
        clearTimeout(revertTimer);
        if (hop) {
            from = ballPosition();
            hop.cancel();
        }

        const b = geometry(link);
        light(link, { recolor: false, ripple: false, sparks: false });

        if (reduceMotion || !from) {
            place(link);
            return 0;
        }

        ball.classList.add('is-line');
        ball.style.opacity = '1';
        ball.style.color = accent;
        hop = ball.animate([
            { transform: at(from.x, from.y) },
            { transform: at(b.x, b.restY) }
        ], { duration: 340, easing: 'cubic-bezier(.22,1,.36,1)' });
        hop.onfinish = () => {
            ball.style.transform = at(b.x, b.restY);
            ball.style.color = accent;
            hop = null;
        };
        revertTimer = setTimeout(() => {
            ball.classList.remove('is-line');
        }, 2000);
        return 0;
    }

    function setActive(link, opts = {}) {
        if (!link || !links.includes(link)) return 0;
        const chosen = !!opts.force;
        if (lockedTarget && !chosen && link !== lockedTarget) return 0;
        if (link === current && !chosen) return 0;

        const prev = current;
        current = link;
        markActive(link);
        if (!introDone) {
            if (chosen) setAccent(colorOf(link), true);
            return 0;
        }

        const from = prev ? { x: geometry(prev).x, y: geometry(prev).restY } : null;
        if (!chosen) return glideTo(link, from);
        return bounceTo(link, from, { recolor: true, ripple: true }) || 0;
    }

    function lockUntilScrollSettles(link) {
        lockedTarget = link;
        clearTimeout(lockTimer);
        const release = () => {
            clearTimeout(lockTimer);
            lockTimer = setTimeout(() => { lockedTarget = null; }, 120);
        };
        if ('onscrollend' in window) {
            window.addEventListener('scrollend', release, { once: true });
        }
        lockTimer = setTimeout(() => { lockedTarget = null; }, 1600);
    }

    links.forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href') || '';
            const samePageHash = href.startsWith('#');
            lockUntilScrollSettles(link);
            const wait = setActive(link, { force: true });

            if (!samePageHash && wait > 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
                e.preventDefault();
                try { sessionStorage.setItem('tabNavigated', '1'); } catch (_) { /* ignore */ }
                setTimeout(() => { window.location.href = href; }, wait + 260);
            }
        });
    });

    function initialLink() {
        const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
        const byPage = links.find((l) => {
            const href = (l.getAttribute('href') || '').toLowerCase();
            return href === page;
        });
        if (byPage) return byPage;
        return links.find((l) => l.classList.contains('active')) || links[0];
    }

    function intro() {
        if (introDone) return;
        introDone = true;
        const target = current || initialLink();
        current = target;
        markActive(target);

        let justNavigated = false;
        try {
            justNavigated = sessionStorage.getItem('tabNavigated') === '1';
            sessionStorage.removeItem('tabNavigated');
        } catch (_) { /* ignore */ }

        if (justNavigated) {
            place(target);
            ball.style.opacity = '1';
            light(target, { recolor: false, ripple: false, sparks: false });
            return;
        }
        bounceTo(target, null, { recolor: false, ripple: true });
    }

    current = initialLink();
    markActive(current);
    setAccent(readStoredAccent() || colorOf(current), false);
    place(current);
    ball.style.opacity = '0';

    const startIntro = () => setTimeout(intro, document.getElementById('loader') ? 750 : 250);
    if (document.readyState === 'complete') startIntro();
    else window.addEventListener('load', startIntro, { once: true });

    let resizeRaf = 0;
    window.addEventListener('resize', () => {
        cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => {
            if (!hop && current && introDone) place(current);
        });
    });

    window.tabBar = { setActive };
})();

// ===== Hero icon field: lights up as the ripple passes =====
(function () {
    const field = document.getElementById('icon-field');
    if (!field) return;
    const hero = field.closest('.hero') || field.parentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const RIPPLE_SPEED = 1.5;
    const WARM_RADIUS = 300;
    const NEAR_RADIUS = 120;
    const CELL = 76;

    const ICONS = [
        'r:calendar', 'r:envelope', 's:cart-shopping', 's:lock', 's:location-dot', 's:briefcase', 's:gift', 's:rocket',
        's:headphones', 's:wallet', 's:book-open', 'r:image', 'r:folder', 'r:star', 's:gear', 's:magnifying-glass',
        's:wand-magic-sparkles', 'r:comment', 's:phone', 's:shield-halved', 'r:flag', 's:key', 's:tv', 's:print',
        's:umbrella', 's:mug-hot', 's:plane', 's:car', 's:bus', 's:bicycle', 's:globe', 'r:sun', 'r:moon', 's:cloud',
        's:bolt', 's:fire', 's:droplet', 's:leaf', 's:tree', 's:anchor', 's:trophy', 's:crown', 'r:gem',
        's:puzzle-piece', 's:gamepad', 's:dice', 's:music', 's:microphone', 's:video', 's:film', 's:radio',
        's:laptop', 's:mobile-screen', 'r:clock', 's:plug', 's:wifi', 's:microchip', 's:database', 's:server',
        's:terminal', 's:code', 's:bug', 's:code-branch', 's:box', 's:truck', 's:store', 'r:credit-card',
        's:receipt', 's:tag', 's:percent', 's:chart-simple', 's:chart-line', 's:heart-pulse', 's:bullseye',
        's:award', 'r:bookmark', 's:robot', 's:pizza-slice', 'r:compass', 'r:bell', 'r:heart', 'r:lightbulb',
        'r:paper-plane', 'r:user'
    ];

    let cells = [];
    let fieldRect = null;

    function build() {
        const w = field.clientWidth;
        const h = field.clientHeight;
        const cell = parseFloat(getComputedStyle(field).gridAutoRows) || CELL;
        const cols = Math.max(4, Math.ceil(w / cell));
        const rows = Math.max(4, Math.ceil(h / cell));
        const total = cols * rows;
        field.style.setProperty('--cols', cols);

        const frag = document.createDocumentFragment();
        for (let i = 0; i < total; i++) {
            const [kind, name] = ICONS[(i * 7 + Math.floor(i / cols) * 3) % ICONS.length].split(':');
            const icon = document.createElement('i');
            icon.className = `fa-${kind === 'r' ? 'regular' : 'solid'} fa-${name}`;
            frag.appendChild(icon);
        }
        field.replaceChildren(frag);

        cells = Array.from(field.children).map((el) => ({
            el,
            x: el.offsetLeft + el.offsetWidth / 2,
            y: el.offsetTop + el.offsetHeight / 2
        }));
    }

    function wave({ x, y }) {
        const rect = field.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        cells.forEach((c) => {
            const d = Math.hypot(rect.left + c.x - x, rect.top + c.y - y);
            const delay = reduceMotion ? 0 : d / RIPPLE_SPEED;
            const warmth = Math.max(0, 1 - d / WARM_RADIUS);

            c.el.classList.remove('is-wave');
            c.el.style.setProperty('--d', `${delay.toFixed(0)}ms`);
            c.el.style.setProperty('--warm', warmth.toFixed(2));
            c.el.classList.toggle('is-warm', warmth > 0);
        });

        if (reduceMotion) return;
        void field.offsetWidth;
        cells.forEach((c) => c.el.classList.add('is-wave'));
    }

    let moveRaf = 0;
    let pointer = null;
    function updateNear() {
        moveRaf = 0;
        if (!pointer || !fieldRect) return;
        const px = pointer.x - fieldRect.left;
        const py = pointer.y - fieldRect.top;
        cells.forEach((c) => {
            c.el.classList.toggle('is-near', Math.hypot(c.x - px, c.y - py) < NEAR_RADIUS);
        });
    }

    hero.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        pointer = { x: e.clientX, y: e.clientY };
        fieldRect = field.getBoundingClientRect();
        if (!moveRaf) moveRaf = requestAnimationFrame(updateNear);
    });
    hero.addEventListener('pointerleave', () => {
        pointer = null;
        cells.forEach((c) => c.el.classList.remove('is-near'));
    });

    window.addEventListener('tabripple', (e) => wave(e.detail));

    build();
    let resizeTimer = 0;
    new ResizeObserver(() => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(build, 150);
    }).observe(field);
})();
