const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Navigation turns solid once the hero has scrolled past
const nav = $('[data-nav]');
new IntersectionObserver(([e]) => nav.classList.toggle('is-solid', !e.isIntersecting), { rootMargin: '-80px 0px 0px' }).observe($('[data-hero]'));

// Dialogs: mobile menu and booking
const open = id => document.getElementById(id)?.showModal();
$$('[data-open]').forEach(b => b.addEventListener('click', () => open(b.dataset.open)));
$$('[data-book]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $('#menu')?.close(); open('termin'); }));
$$('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
});

// Demo form: checks the fields, sends nothing
const form = $('#termin form');
form?.addEventListener('submit', e => {
  e.preventDefault();
  form.hidden = true;
  const done = $('[data-done]');
  done.hidden = false;
  done.focus();
});
$('#termin')?.addEventListener('close', () => { form.reset(); form.hidden = false; $('[data-done]').hidden = true; });
