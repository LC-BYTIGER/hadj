document.addEventListener('click', function (event) {
    const navbar = document.querySelector('.navbar');
    const navbarCollapse = document.getElementById('navbarNav');
    
    // Vérifie si le menu est actuellement ouvert (classe "show")
    const isMenuOpen = navbarCollapse.classList.contains('show');
    
    // Vérifie si le clic a eu lieu en dehors de la navbar OU sur un lien du menu
    const isClickOutside = !navbar.contains(event.target);
    const isClickOnLink = event.target.classList.contains('nav-link');

    if (isMenuOpen && (isClickOutside || isClickOnLink)) {
      // Utilise l'outil officiel de Bootstrap pour fermer le menu proprement avec l'animation
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
      bsCollapse.hide();
    }
  });