// --- Protection par mot de passe ---
(function () {
    const SITE_PASSWORD = "al mosta9bal";
    const gate = document.getElementById("password-gate");
    const form = document.getElementById("password-form");
    const input = document.getElementById("password-input");
    const error = document.getElementById("password-error");

    if (!gate || !form) return;

    // Si déjà validé pendant cette session de navigation, on n'affiche pas la barrière
    if (sessionStorage.getItem("lessor_access_granted") === "true") {
        gate.classList.add("hidden");
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (input.value === SITE_PASSWORD) {
            sessionStorage.setItem("lessor_access_granted", "true");
            gate.classList.add("hidden");
            error.classList.remove("show");
        } else {
            error.classList.add("show");
            input.value = "";
            input.focus();
        }
    });
})();

commencerbtn.addEventListener("click", function() {
    const position = langues.offsetTop - 320;

    window.scrollTo({
        top: position,
        behavior: "smooth"
    });
});

decouvrirbtn.addEventListener("click", function() {
    const position = langues.offsetTop - 320;

    window.scrollTo({
        top: position,
        behavior: "smooth"
    });
});

inscription.addEventListener("click", function() {
    const position = langues.offsetTop - 320;

    window.scrollTo({
        top: position,
        behavior: "smooth"
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // Respecter les personnes qui désactivent les animations
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cible = 'h1, h2, h3, p, li, valeurs .carre';  // ce qui s'anime
    const exclu = 'header, nav, footer, .no-anim';           // ce qui ne s'anime pas

    // On garde les éléments ciblés, sauf ceux dans le menu/header
    // et ceux déjà contenus dans un autre élément animé (ex : le texte d'une carte)
    const elements = [...document.querySelectorAll(cible)].filter((el) =>
        !el.closest(exclu) && !el.parentElement.closest(cible)
    );

    const observer = new IntersectionObserver((entries) => {
        let i = 0;
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const el = entry.target;
            const delai = i * 0.12;   // apparition en cascade si plusieurs arrivent ensemble
            i++;

            el.style.transitionDelay = delai + 's';
            el.style.opacity = '1';
            el.style.transform = 'none';
            observer.unobserve(el);   // l'animation ne joue qu'une fois

            // Nettoyage : on rend le contrôle au CSS (hover, etc.)
            setTimeout(() => {
                ['opacity', 'transform', 'transition', 'transition-delay']
                    .forEach((p) => el.style.removeProperty(p));
            }, (0.8 + delai) * 1000 + 100);
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    elements.forEach((el) => {
        // Images des blocs : arrivent du côté où elles se trouvent
        // Tout le reste : monte depuis le bas
        let depart = 'translateY(50px)';
        if (el.tagName === 'IMG' && el.closest('.bloc')) {
            depart = el.closest('.inverse') ? 'translateX(60px)' : 'translateX(-60px)';
        }

        el.style.opacity = '0';
        el.style.transform = depart;
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

        observer.observe(el);
    });
});

