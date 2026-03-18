// Accordions — Smooth expand/collapse
(function () {
  var triggers = document.querySelectorAll('.accordion-trigger');

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      var content = document.getElementById(this.getAttribute('aria-controls'));

      if (!content) return;

      if (expanded) {
        // Collapse
        this.setAttribute('aria-expanded', 'false');
        content.style.maxHeight = '0';
        content.style.paddingTop = '0';
        content.style.paddingBottom = '0';
      } else {
        // Expand
        this.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 32 + 'px';
        content.style.paddingTop = '0.75rem';
        content.style.paddingBottom = '0.75rem';
      }
    });
  });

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
