/* ardiyé — index. two small things, no libraries. */
(() => {
  /* year in the footer */
  document.querySelectorAll('.yr').forEach(y => { y.textContent = new Date().getFullYear(); });

  /* hover preview: list links show the matching thumbnail next to the cursor */
  const peek = document.querySelector('.peek');
  if (!peek || !matchMedia('(pointer: fine)').matches) return;
  const pics = {};
  document.querySelectorAll('.cell').forEach(c => {
    const v = c.querySelector('img, svg');
    if (v) pics[c.getAttribute('href')] = v.outerHTML;
  });
  document.querySelectorAll('.list a, .side nav a').forEach(a => {
    const html = pics[a.getAttribute('href')];
    if (!html) return;
    a.addEventListener('mouseenter', () => { peek.innerHTML = html; peek.classList.add('on'); });
    a.addEventListener('mouseleave', () => peek.classList.remove('on'));
  });
  addEventListener('mousemove', e => { peek.style.left = e.clientX + 'px'; peek.style.top = e.clientY + 'px'; }, { passive: true });
})();
