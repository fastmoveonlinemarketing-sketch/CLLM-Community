// Active nav state (based on current page)
(function () {
  const page = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('[data-nav]').forEach(a => {
    if (a.getAttribute('data-nav') === page) a.classList.add('active');
  });
  if (['templates.html', 'guides.html', 'academy.html'].includes(page)) {
    const t = document.querySelector('[data-res]');
    if (t) t.classList.add('active');
  }
})();

// Mobile menu: open the Ressourcen mega panel inline on small screens via trigger
(function () {
  const trig = document.querySelector('.nav-trigger[data-res]');
  if (trig) {
    trig.addEventListener('click', function (e) {
      // On touch/small screens the hover panel may not open; navigate to templates as fallback
      if (window.matchMedia('(hover: none)').matches) { window.location.href = 'templates.html'; }
    });
  }
})();

// Mobile menu toggle
const burger = document.getElementById('burger');
const menu = document.getElementById('mobileMenu');
if (burger && menu) {
  burger.addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
}

// Filter chips: single active per label group
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', function () {
    let group = [];
    let p = this.previousElementSibling;
    while (p && !p.classList.contains('filter-label')) { if (p.classList.contains('chip')) group.unshift(p); p = p.previousElementSibling; }
    group.push(this);
    let n = this.nextElementSibling;
    while (n && !n.classList.contains('filter-label') && !n.classList.contains('sep')) { if (n.classList.contains('chip')) group.push(n); n = n.nextElementSibling; }
    group.forEach(c => c.classList.remove('active'));
    this.classList.add('active');
  });
});
