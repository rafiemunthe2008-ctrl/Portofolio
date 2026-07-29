// assets/script.js — gallery modal, year update, and contact form placeholder handling
document.addEventListener('DOMContentLoaded', function () {
  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Gallery modal
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalClose = document.getElementById('modalClose');
  const galleryImgs = document.querySelectorAll('.gallery-item img');

  function openModal(src, alt) {
    modalImg.src = src;
    modalImg.alt = alt || 'Preview';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
    document.body.style.overflow = '';
  }

  galleryImgs.forEach(img => {
    img.addEventListener('click', () => {
      const full = img.dataset.full || img.src;
      openModal(full, img.alt);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keyup', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Contact form (demo) — no server integration by default
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Simple client-side validation
      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const message = form.elements['message'].value.trim();
      if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
      }

      // Demo behaviour: show success then reset
      alert('Message not actually sent from this demo.\nPlease email: you@example.com to contact directly.');
      form.reset();
    });
  }
});
