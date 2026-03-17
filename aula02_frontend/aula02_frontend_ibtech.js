let c = 0;
const s = document.querySelectorAll('.slide');
const t = s.length;

function sh(n) {
    s[c].classList.remove('active');
    c = (n + t) % t;
    s[c].classList.add('active');
    s[c].classList.add('fi');
    setTimeout(() => s[c].classList.remove('fi'), 400);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') sh(c + 1);
    if (e.key === 'ArrowLeft') sh(c - 1);
});

document.addEventListener('click', (e) => {
    e.clientX > window.innerWidth / 2 ? sh(c + 1) : sh(c - 1);
});
