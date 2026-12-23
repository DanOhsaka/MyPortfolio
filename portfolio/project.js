/**
 * Project case study page.
 * Renders one entry from window.PROJECTS based on ?p=<slug>.
 */

'use strict';

(function () {
    const page = document.getElementById('case-study');
    const projects = window.PROJECTS || [];
    if (!page) return;

    const slug = new URLSearchParams(window.location.search).get('p');
    const index = projects.findIndex((p) => p.slug === slug);

    if (index === -1) {
        renderNotFound();
        return;
    }

    const project = projects[index];
    const next = projects[(index + 1) % projects.length];

    renderProject(project, next);
    setupLightbox(project);
    setupProgressBar();

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function actionLink(href, label, iconClass, variant) {
        const a = el('a', `cs-btn ${variant}`);
        a.href = href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.appendChild(el('span', '', label));
        const icon = el('i', iconClass);
        icon.setAttribute('aria-hidden', 'true');
        a.appendChild(icon);
        return a;
    }

    function renderProject(p, nextProject) {
        const links = p.links || {};

        document.title = `${p.title} | Chukwuebuka Michael Umeh`;

        document.getElementById('cs-eyebrow').textContent = `${p.category} / ${p.year}`;
        document.getElementById('cs-title').textContent = p.title;
        document.getElementById('cs-tagline').textContent = p.tagline;

        const actions = document.getElementById('cs-actions');
        if (links.live) {
            actions.appendChild(actionLink(links.live, links.liveLabel || 'Live site', 'fas fa-arrow-up-right-from-square', 'cs-btn-solid'));
        }
        if (links.github) {
            actions.appendChild(actionLink(links.github, 'Source code', 'fab fa-github', links.live ? 'cs-btn-outline' : 'cs-btn-solid'));
        }
        if (links.linkedin) {
            actions.appendChild(actionLink(links.linkedin, 'LinkedIn', 'fab fa-linkedin-in', 'cs-btn-outline'));
        }

        const image = document.getElementById('cs-image');
        image.src = p.image;
        image.alt = p.imageAlt || `${p.title} preview`;

        const previewLink = document.getElementById('cs-preview-link');
        const preview = links.live
            ? { href: links.live, label: links.liveLabel || 'Visit live site' }
            : links.github
                ? { href: links.github, label: 'View source code' }
                : links.linkedin
                    ? { href: links.linkedin, label: 'View on LinkedIn' }
                    : null;
        if (preview) {
            previewLink.href = preview.href;
            previewLink.textContent = preview.label;
            const icon = el('i', 'fas fa-arrow-up-right-from-square');
            icon.setAttribute('aria-hidden', 'true');
            previewLink.appendChild(icon);
        } else {
            previewLink.remove();
        }

        const stack = document.getElementById('cs-stack');
        p.tech.forEach((name) => stack.appendChild(el('li', '', name)));

        document.getElementById('cs-timeline').textContent = p.timeline || '';
        document.getElementById('cs-about').textContent = p.about;

        const features = document.getElementById('cs-features');
        p.features.forEach((text, i) => {
            const li = el('li');
            li.appendChild(el('span', 'cs-feature-num', String(i + 1).padStart(2, '0')));
            li.appendChild(el('span', 'cs-feature-text', text));
            features.appendChild(li);
        });

        const nextLink = document.getElementById('cs-next');
        nextLink.href = `project.html?p=${encodeURIComponent(nextProject.slug)}`;
        nextLink.setAttribute('aria-label', `Next project: ${nextProject.title}`);
        document.getElementById('cs-next-title').textContent = nextProject.title;
    }

    function renderNotFound() {
        document.title = 'Project not found | Chukwuebuka Michael Umeh';
        const container = page.querySelector('.container');
        container.innerHTML = '';

        const wrap = el('div', 'cs-not-found');
        wrap.appendChild(el('p', 'cs-eyebrow', '404'));
        wrap.appendChild(el('h1', 'cs-title', 'Project not found'));
        wrap.appendChild(el('p', 'cs-tagline', "That project doesn't exist or may have moved."));

        const back = el('a', 'cs-btn cs-btn-solid');
        back.href = 'index.html#projects';
        const icon = el('i', 'fas fa-arrow-left');
        icon.setAttribute('aria-hidden', 'true');
        back.appendChild(icon);
        back.appendChild(el('span', '', 'Back to all projects'));
        wrap.appendChild(back);

        container.appendChild(wrap);
    }

    function setupLightbox(p) {
        const openBtn = document.getElementById('cs-preview-open');
        const lightbox = document.getElementById('cs-lightbox');
        const closeBtn = document.getElementById('cs-lightbox-close');
        const lightboxImage = document.getElementById('cs-lightbox-image');
        if (!openBtn || !lightbox || !closeBtn || !lightboxImage) return;

        lightboxImage.src = p.image;
        lightboxImage.alt = p.imageAlt || `${p.title} preview`;

        function open() {
            lightbox.hidden = false;
            document.body.style.overflow = 'hidden';
            requestAnimationFrame(() => lightbox.classList.add('open'));
            closeBtn.focus();
        }

        function close() {
            lightbox.classList.remove('open');
            document.body.style.overflow = '';
            setTimeout(() => { lightbox.hidden = true; }, 200);
            openBtn.focus();
        }

        openBtn.addEventListener('click', open);
        closeBtn.addEventListener('click', close);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) close();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !lightbox.hidden) close();
        });
    }

    function setupProgressBar() {
        const bar = document.getElementById('cs-progress');
        if (!bar) return;

        let queued = false;
        function update() {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
            bar.style.transform = `scaleX(${progress})`;
            queued = false;
        }

        window.addEventListener('scroll', () => {
            if (!queued) {
                queued = true;
                requestAnimationFrame(update);
            }
        }, { passive: true });
        window.addEventListener('resize', update);
        update();
    }
})();
