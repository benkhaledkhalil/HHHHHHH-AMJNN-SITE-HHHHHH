/// La page formation ///

const offresbtn = document.getElementById("offresbtn");
const langues = document.getElementById("contanerLangue");

offresbtn.addEventListener("click", function(event) {
    event.preventDefault();

    const position = langues.offsetTop - 130;

    window.scrollTo({
        top: position,
        behavior: "smooth"
    });
});

/// La page formation ///

