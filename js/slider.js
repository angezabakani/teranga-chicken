// ===== BANNER SLIDER =====
// Change toutes les 15 secondes
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 15000);
  }

  // Boutons suivant/précédent
  document.querySelector('.slide-arrow.prev')?.addEventListener('click', () => {
    goTo(current - 1);
    startTimer();
  });
  document.querySelector('.slide-arrow.next')?.addEventListener('click', () => {
    goTo(current + 1);
    startTimer();
  });

  // Points de navigation
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); startTimer(); });
  });

  // Init
  goTo(0);
  startTimer();
});
