// Shared nav logic for all pages
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.style.background = window.scrollY > 50 ? 'rgba(5,10,14,0.97)' : 'rgba(5,10,14,0.92)';
});

function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const cta = document.querySelector('.nav-cta');
  if (!links) return;
  const isOpen = links.style.display === 'flex';
  if (isOpen) {
    links.style.display = 'none';
    if (cta) cta.style.display = 'none';
  } else {
    links.style.cssText = 'display:flex;flex-direction:column;position:fixed;top:64px;left:0;right:0;background:rgba(5,10,14,0.98);padding:24px 5%;gap:20px;border-bottom:1px solid #1a2e22;z-index:999;';
    if (cta) cta.style.cssText = 'display:block;position:fixed;top:64px;left:0;right:0;margin:0 5%;padding:14px;text-align:center;background:#00ff88;color:#000;font-weight:700;border-radius:0 0 8px 8px;z-index:999;text-decoration:none;';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      const links = document.querySelector('.nav-links');
      const cta = document.querySelector('.nav-cta');
      if (links) links.style.display = 'none';
      if (cta) cta.style.display = 'none';
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach(el => observer.observe(el));
});
