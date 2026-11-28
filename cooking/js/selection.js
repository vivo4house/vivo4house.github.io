// --------------------------------------------------------------------
// Filtrage des cartes : recherche texte + filtre par type, combinés.
// Une carte est affichée si son type correspond au bouton actif
// ET si son texte (type, durée, nom) contient la recherche.
// --------------------------------------------------------------------
(function () {
    const champ = document.getElementById("filter");
    const boutons = document.querySelectorAll(".filtre-type");
    const cartes = document.querySelectorAll("#liste_videos article");
    const aucun = document.getElementById("aucun-resultat");
    let typeActif = "";

    // "Crème brûlée" -> "CREME BRULEE", "Bœuf" -> "BOEUF" : recherche insensible
    // aux accents, aux majuscules et aux espaces multiples.
    function normaliser(texte) {
        return texte
            .replace(/œ/g, "oe").replace(/Œ/g, "OE")
            .replace(/æ/g, "ae").replace(/Æ/g, "AE")
            .normalize("NFD").replace(/[̀-ͯ]/g, "")
            .replace(/\s+/g, " ")
            .toUpperCase();
    }

    // Texte de chaque carte normalisé une seule fois au chargement.
    const textes = new Map();
    cartes.forEach(function (carte) {
        textes.set(carte, normaliser(carte.textContent));
    });

    function appliquerFiltres() {
        const recherche = normaliser(champ.value.trim());
        let visibles = 0;
        cartes.forEach(function (carte) {
            const okType = !typeActif || carte.dataset.type === typeActif;
            const okTexte = textes.get(carte).indexOf(recherche) > -1;
            const visible = okType && okTexte;
            carte.style.display = visible ? "" : "none";
            if (visible) visibles++;
        });
        aucun.hidden = visibles > 0;
    }

    boutons.forEach(function (bouton) {
        bouton.addEventListener("click", function () {
            typeActif = bouton.dataset.type;
            boutons.forEach(function (b) {
                const actif = b === bouton;
                b.classList.toggle("actif", actif);
                b.setAttribute("aria-pressed", actif);
            });
            appliquerFiltres();
        });
    });

    champ.addEventListener("input", appliquerFiltres);
})();
