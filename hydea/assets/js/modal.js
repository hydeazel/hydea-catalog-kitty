/* ============================================================
   HYDEA — modal.js
   ============================================================ */

window.HydeaModal = {
  open(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('is-open');
  },
  close(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('is-open');
  },
  bind(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', e => {
      if (e.target === el) el.classList.remove('is-open');
    });
    const closeBtn = el.querySelector('.hermes-modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => el.classList.remove('is-open'));
  },
};

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.hermes-modal.is-open').forEach(m => m.classList.remove('is-open'));
  }
});
