// Bottom Nav — Active State Management
(function () {
  const path = window.location.pathname;
  const links = document.querySelectorAll('.bottom-nav a[href]');

  links.forEach(function (link) {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    // Match current page
    if (href && !href.startsWith('http') && path.endsWith(href)) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Default to Home if no match (root path)
  if (!document.querySelector('.bottom-nav a.active')) {
    var homeLink = document.querySelector('.bottom-nav a[href="index.html"]');
    if (homeLink) {
      homeLink.classList.add('active');
      homeLink.setAttribute('aria-current', 'page');
    }
  }
})();
