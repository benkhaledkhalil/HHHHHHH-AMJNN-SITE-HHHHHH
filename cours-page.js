const decouvrirbtn = document.getElementById("decouvrirbtn");
const commencerbtn = document.getElementById("commencerbtn");
const inscription = document.getElementById("inscription");
const contactprof = document.getElementById("contactprof");
const niveaux = document.getElementById("niveaux");
const sinscrireBtn = document.getElementById("sinscrireBtn")
const planhorairbtn = document.getElementById("planhorairbtn")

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

sinscrireBtn .forEach(function (bouton) {
    bouton.addEventListener("click", function (event) {
        event.preventDefault();

        const position = planhorairbtn.getBoundingClientRect().top + window.scrollY - 220;

        window.scrollTo({
            top: position,
            behavior: "smooth"
        });
    });
});

commencerbtn.addEventListener("click", function (event) {
    event.preventDefault();

    const position = contactprof.getBoundingClientRect().top + window.scrollY ;

    window.scrollTo({
        top: position,
        behavior: "smooth"
    });
});
