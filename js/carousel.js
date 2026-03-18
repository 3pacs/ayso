// Program Carousel — CSS Scroll-Snap Enhancement
(function () {
  var track = document.querySelector('.carousel-track');
  var dotsContainer = document.querySelector('.carousel-dots');
  if (!track) return;

  var cards = track.querySelectorAll('.carousel-card');
  var cardCount = cards.length;
  var currentIndex = 0;
  var autoplayTimer = null;

  // Create dots
  if (dotsContainer) {
    for (var i = 0; i < cardCount; i++) {
      var dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      dot.dataset.index = i;
      dot.addEventListener('click', function () {
        scrollToCard(parseInt(this.dataset.index, 10));
      });
      dotsContainer.appendChild(dot);
    }
  }

  // Scroll to card
  function scrollToCard(index) {
    if (index < 0 || index >= cardCount) return;
    currentIndex = index;
    cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    updateDots();
  }

  // Update dots on scroll
  function updateDots() {
    if (!dotsContainer) return;
    var dots = dotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  // Detect current card from scroll position
  var scrollTimeout;
  track.addEventListener('scroll', function () {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(function () {
      var trackRect = track.getBoundingClientRect();
      var center = trackRect.left + trackRect.width / 2;
      var closest = 0;
      var closestDist = Infinity;

      cards.forEach(function (card, i) {
        var cardRect = card.getBoundingClientRect();
        var cardCenter = cardRect.left + cardRect.width / 2;
        var dist = Math.abs(center - cardCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closest = i;
        }
      });

      currentIndex = closest;
      updateDots();
    }, 50);
  });

  // Arrow buttons
  var prevBtn = document.querySelector('.carousel-prev');
  var nextBtn = document.querySelector('.carousel-next');

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      scrollToCard(Math.max(0, currentIndex - 1));
      resetAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      scrollToCard(Math.min(cardCount - 1, currentIndex + 1));
      resetAutoplay();
    });
  }

  // Autoplay
  function startAutoplay() {
    autoplayTimer = setInterval(function () {
      var next = (currentIndex + 1) % cardCount;
      scrollToCard(next);
    }, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  // Pause on touch/hover
  track.addEventListener('touchstart', function () { clearInterval(autoplayTimer); }, { passive: true });
  track.addEventListener('touchend', function () { startAutoplay(); }, { passive: true });
  track.addEventListener('mouseenter', function () { clearInterval(autoplayTimer); });
  track.addEventListener('mouseleave', function () { startAutoplay(); });

  startAutoplay();

  // Scroll-triggered animations
  var animElements = document.querySelectorAll('.animate-on-scroll');
  var animObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  animElements.forEach(function (el) {
    animObserver.observe(el);
  });
})();
