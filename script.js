document.addEventListener('DOMContentLoaded', () => {
  // 1. Back to top + navbar shrink
  const topBtn = document.getElementById('topBtn');
  const navbar = document.querySelector('.navbar-custom');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    
    //tombol atas
    if (topBtn) {
      if (y > 300) {
        topBtn.classList.add('visible');
      } else {
        topBtn.classList.remove('visible');
      }
    }
    
    // navbar efek
    if (navbar) {
      if (y > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  // tombol kembali ke atas
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
