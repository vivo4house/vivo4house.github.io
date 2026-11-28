// --------------------------------------------------------------------
// Fenêtre recette (<dialog>) : ouverture, fermeture, lien direct (#slug),
// ingrédients à cocher (natif) et suivi de l'étape en cours.
// Les états (cases, étape) restent en place tant que la page est ouverte.
// --------------------------------------------------------------------
(function () {
    function recette(id) {
        const el = id && document.getElementById(id);
        return el && el.matches("dialog.recette") ? el : null;
    }

    function ouvrir(dialog) {
        if (!dialog || dialog.open) return;
        dialog.showModal();
        history.replaceState(null, "", "#" + dialog.id);
    }

    // Ouverture depuis une carte
    document.addEventListener("click", function (ev) {
        const lien = ev.target.closest("a.ouvrir-recette");
        if (!lien) return;
        ev.preventDefault();
        ouvrir(recette(lien.getAttribute("href").slice(1)));
    });

    document.querySelectorAll("dialog.recette").forEach(function (dialog) {
        // Bouton ✕
        dialog.querySelector(".fermer").addEventListener("click", function () { dialog.close(); });
        // Clic sur le fond assombri (en dehors du contenu)
        dialog.addEventListener("click", function (ev) {
            if (ev.target === dialog) dialog.close();
        });
        // Fermeture (✕, fond ou touche Échap) : on retire #slug de l'adresse
        dialog.addEventListener("close", function () {
            if (location.hash === "#" + dialog.id) {
                history.replaceState(null, "", location.pathname + location.search);
            }
        });
    });

    // Étape en cours : toucher une étape la surligne et marque les précédentes comme faites ;
    // toucher à nouveau l'étape en cours la marque comme faite.
    function marquer(li) {
        const etapes = Array.from(li.closest(".etapes").querySelectorAll("li"));
        const i = etapes.indexOf(li);
        const dejaCourante = li.classList.contains("courante");
        etapes.forEach(function (e, j) {
            e.classList.toggle("faite", j < i || (dejaCourante && j === i));
            e.classList.toggle("courante", !dejaCourante && j === i);
        });
    }
    document.addEventListener("click", function (ev) {
        const li = ev.target.closest("dialog.recette .etapes li");
        if (li) marquer(li);
    });
    document.addEventListener("keydown", function (ev) {
        const li = ev.target.closest && ev.target.closest("dialog.recette .etapes li");
        if (li && (ev.key === "Enter" || ev.key === " ")) {
            ev.preventDefault();
            marquer(li);
        }
    });

    // Lien direct : index.html#fraisier ouvre la recette
    function depuisAdresse() {
        ouvrir(recette(decodeURIComponent(location.hash.slice(1))));
    }
    window.addEventListener("hashchange", depuisAdresse);
    depuisAdresse();
})();
