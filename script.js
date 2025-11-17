document.addEventListener('DOMContentLoaded', () => {
  // Toggle Mode Gelap
  const toggleBtn = document.getElementById('toggle-theme');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      toggleBtn.textContent = document.body.classList.contains('dark-mode')
        ? '☀️ Mode Terang'
        : '🌙 Mode Gelap';
    });
  }

  // Tombol Scroll ke Atas
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.style.display = document.documentElement.scrollTop > 300 ? 'block' : 'none';
    });

    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Tab Interaktif
  const tabButtons = document.querySelectorAll('.tab-horizontal');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.style.display = 'none');
      
      button.classList.add('active');
      const tabId = button.getAttribute('data-tab');
      const targetContent = document.getElementById(tabId);
      if (targetContent) {
        targetContent.style.display = 'block';
      }
    });
  });

  // Carousel Galeri Proyek
  const track = document.querySelector('.carousel-track');
  const items = Array.from(document.querySelectorAll('.carousel-item'));
  const btnLeft = document.querySelector('.carousel-btn.left');
  const btnRight = document.querySelector('.carousel-btn.right');
  const container = document.querySelector('.carousel-container');

  if (track && items.length > 0 && btnLeft && btnRight) {
    let currentIndex = 0;

    function updateCarousel() {
      // Update active class
      items.forEach(item => item.classList.remove('active'));
      items[currentIndex].classList.add('active');

      // Hitung posisi scroll
      const gap = parseFloat(getComputedStyle(track).gap) || 32; // default 2rem = 32px
      const containerWidth = container.offsetWidth;

      let beforeWidth = 0;
      for (let i = 0; i < currentIndex; i++) {
        beforeWidth += items[i].offsetWidth + gap;
      }

      const activeWidth = items[currentIndex].offsetWidth;
      const targetX = beforeWidth + activeWidth / 2 - containerWidth / 2;

      track.style.transform = `translateX(-${Math.max(0, targetX)}px)`;
    }

    btnLeft.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + items.length) % items.length;
      updateCarousel();
    });

    btnRight.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % items.length;
      updateCarousel();
    });

    window.addEventListener('resize', updateCarousel);
    updateCarousel(); // Initialize
  }

  const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function activateNavLink() {
  let currentSectionId = '';
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 100 && rect.bottom >= 100) {
      currentSectionId = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSectionId}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', activateNavLink);
window.addEventListener('load', activateNavLink);

});