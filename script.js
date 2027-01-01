// Mobile menu
const toggle = document.getElementById('menu-toggle');
const menu = document.getElementById('nav-menu');

function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
});
document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
    }
});

// Highlight that slides between navigation links
const pill = menu.querySelector('.nav-pill');
let hovered = null;

function placePill() {
    const link = hovered || menu.querySelector('a[aria-current]');
    if (!link) {
        pill.style.opacity = '0';
        return;
    }
    // When it was hidden, appear in place instead of sliding in from the left
    const wasHidden = pill.style.opacity !== '1';
    if (wasHidden) pill.style.transition = 'opacity .25s';
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.transform = `translateX(${link.offsetLeft}px)`;
    if (wasHidden) {
        pill.getBoundingClientRect();
        pill.style.transition = '';
    }
    pill.style.opacity = '1';
}

function hover(link) {
    hovered = link;
    placePill();
}

menu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('pointerenter', () => hover(a));
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) hover(a); });
    a.addEventListener('blur', () => hover(null));
});
menu.addEventListener('pointerleave', () => hover(null));
window.addEventListener('resize', placePill);
document.fonts.ready.then(placePill);

// Mark the section currently in view in the navigation
const links = new Map(
    [...menu.querySelectorAll('a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a])
);
const spy = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
        const link = links.get(target.id);
        if (isIntersecting) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
    });
    placePill();
}, { rootMargin: '-45% 0px -55% 0px' });
links.forEach((_, id) => spy.observe(document.getElementById(id)));

document.getElementById('year').textContent = new Date().getFullYear();
