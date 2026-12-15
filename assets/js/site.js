// Small progressive enhancements. The site works without JavaScript;
// this adds the mobile menu, click-to-load embeds, the photo lightbox
// and the back-to-top button.

// Mobile menu
document.querySelectorAll('.nav-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const header = btn.closest('.site-header');
    const open = header.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open);
  });
});

// Click-to-load embeds (YouTube, Google Maps): nothing is requested from
// the third party until the visitor clicks.
document.querySelectorAll('.embed[data-embed-src]').forEach((box) => {
  box.querySelector('.embed__button').addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = box.dataset.embedSrc;
    f.title = box.dataset.embedTitle || '';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(f);
  });
});

// Lightbox for galleries
const items = [...document.querySelectorAll('a[data-lightbox]')];
if (items.length) {
  const dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML =
    '<button class="lightbox__close" aria-label="Close">×</button>' +
    '<button class="lightbox__prev" aria-label="Previous">‹</button>' +
    '<img alt=""><button class="lightbox__next" aria-label="Next">›</button>';
  document.body.append(dlg);
  const img = dlg.querySelector('img');
  let i = 0;
  const show = (n) => { i = (n + items.length) % items.length; img.src = items[i].href; };
  items.forEach((a, n) => a.addEventListener('click', (e) => {
    e.preventDefault(); show(n); dlg.showModal();
  }));
  dlg.querySelector('.lightbox__prev').onclick = () => show(i - 1);
  dlg.querySelector('.lightbox__next').onclick = () => show(i + 1);
  dlg.querySelector('.lightbox__close').onclick = () => dlg.close();
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
}

// Back-to-top button
const toTop = document.querySelector('.to-top');
if (toTop) {
  const update = () => toTop.classList.toggle('is-visible', window.scrollY > 400);
  window.addEventListener('scroll', update, { passive: true });
  update();
}
