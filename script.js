const $$ = (s) => [...document.querySelectorAll(s)];

// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.getElementById('links');
const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

// Scroll reveal
const reveal = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
        e.target.classList.add('in');
        reveal.unobserve(e.target);
    }
}), { threshold: 0.1 });
$$('.reveal').forEach((el) => reveal.observe(el));

// Highlight the current section in the menu
const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
        $$('nav a').forEach((a) => a.classList.toggle('active', a.hash === '#' + e.target.id));
    }
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section').forEach((s) => spy.observe(s));

// Single-choice button groups: skill filter and OSC diagram
function choose(selector, onPick) {
    const buttons = $$(selector);
    buttons.forEach((b) => b.addEventListener('click', () => {
        buttons.forEach((x) => x.setAttribute('aria-pressed', x === b));
        onPick(b);
    }));
}
choose('.filters button', ({ dataset }) => $$('.chips li').forEach((chip) => {
    const all = dataset.f === 'all';
    const match = chip.dataset.src.split(' ').includes(dataset.f);
    chip.classList.toggle('on', !all && match);
    chip.classList.toggle('off', !all && !match);
}));
choose('.arch button', (b) => { document.querySelector('.info').textContent = b.dataset.info; });
