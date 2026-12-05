// ===== Menu mobile =====
const toggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('nav');

toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle?.setAttribute('aria-expanded', 'false');
    })
);

// ===== Barra de progresso do scroll =====
const bar = document.querySelector('.progress');
const updateProgress = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
};
addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// ===== Reveal ao rolar =====
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== Spotlight que segue o mouse nos cards =====
document.querySelectorAll('.spot').forEach(card => {
    card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
});

// ===== Rede de partículas (hero) =====
(() => {
    const canvas = document.getElementById('net');
    if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    const colors = ['167,139,250', '99,102,241', '56,189,248'];
    let w, h, dpr, pts = [], running = true;
    const mouse = { x: -999, y: -999 };

    const resize = () => {
        dpr = Math.min(devicePixelRatio || 1, 2);
        w = canvas.clientWidth; h = canvas.clientHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.min(90, Math.floor(w * h / 15000));
        pts = Array.from({ length: n }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
            r: Math.random() * 1.6 + .6,
            c: colors[Math.floor(Math.random() * colors.length)]
        }));
    };

    const LINK = 130;
    const frame = () => {
        if (running) {
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < pts.length; i++) {
                const p = pts[i];
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, 6.283);
                ctx.fillStyle = `rgba(${p.c},.9)`;
                ctx.fill();
                for (let j = i + 1; j < pts.length; j++) {
                    const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
                    if (d < LINK) {
                        ctx.strokeStyle = `rgba(${p.c},${(1 - d / LINK) * .35})`;
                        ctx.lineWidth = .7;
                        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
                    }
                }
                const mx = p.x - mouse.x, my = p.y - mouse.y, md = Math.hypot(mx, my);
                if (md < 160) {
                    ctx.strokeStyle = `rgba(56,189,248,${(1 - md / 160) * .6})`;
                    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
                }
            }
        }
        requestAnimationFrame(frame);
    };

    const hero = canvas.parentElement;
    hero.addEventListener('pointermove', e => {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
    new IntersectionObserver(([e]) => { running = e.isIntersecting; }).observe(hero);
    addEventListener('resize', resize);
    resize();
    frame();
})();

// ===== Formulário -> WhatsApp =====
document.querySelector('#leadForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg =
        `Olá! Meu nome é ${d.get('nome')}.\n` +
        `Meu WhatsApp é ${d.get('telefone')}.\n` +
        `Interesse: ${d.get('interesse')}.`;
    window.open('https://wa.me/5511999999999?text=' + encodeURIComponent(msg), '_blank', 'noopener');
});