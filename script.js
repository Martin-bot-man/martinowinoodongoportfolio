const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !open);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));

const revealTargets = document.querySelectorAll('.proof-card,.role-grid article,.timeline-item,.build-feature,.build-note,.skills-grid>div,.education-grid>div');
revealTargets.forEach(target => target.classList.add('reveal'));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
revealTargets.forEach(target => observer.observe(target));

const copyButton = document.querySelector('.copy-email');
const toast = document.querySelector('.toast');
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    toast.textContent = 'Email copied';
  } catch {
    toast.textContent = copyButton.dataset.email;
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});
