// Page panier : liste, total, retrait d'une formation.
// ⚠ À ADAPTER à ton main.js / data.js :
//  - CLE_PANIER : clé localStorage utilisée quand on ajoute une formation au panier
//  - le catalogue (variable de data.js) et ses champs : id, titre, prix
(function () {
  "use strict"; 

  var CLE_PANIER = "formadev-panier"; // liste d'identifiants de formations
  // Nom du tableau dans data.js : on essaie les noms courants, adapte si besoin.
  var CATALOGUE =
    typeof formations !== "undefined" ? formations :
    typeof FORMATIONS !== "undefined" ? FORMATIONS :
    typeof catalogue !== "undefined" ? catalogue :
    typeof COURSES !== "undefined" ? COURSES : [];

  var euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  function lire() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE_PANIER) || "[]");
      return Array.isArray(d) ? d : [];
    } catch (e) { return []; }
  }
  function ecrire(items) {
    try { localStorage.setItem(CLE_PANIER, JSON.stringify(items)); } catch (e) { /* stockage indisponible */ }
  }

  // Accepte un panier d'identifiants ["git-github"] ou d'objets [{id: "git-github"}].
  function idDe(entree) { return entree && typeof entree === "object" ? entree.id : entree; }
  function formationDe(entree) {
    var id = idDe(entree);
    var f = CATALOGUE.find(function (x) { return x.id === id; });
    return f || (typeof entree === "object" ? entree : { id: id, titre: String(id), prix: 0 });
  }

  var elListe = document.getElementById("panier-liste");
  var elPanier = document.getElementById("panier");
  var elVide = document.getElementById("panier-vide");
  var elTotal = document.getElementById("panier-total");
  var elResume = document.getElementById("panier-resume");
  var elMsg = document.getElementById("panier-msg");

  function majCompteur(n) {
    document.querySelectorAll("[data-cart-count]").forEach(function (el) { el.textContent = n; });
  }

  function afficher() {
    var items = lire();
    var total = 0;
    elListe.textContent = "";

    items.forEach(function (entree, index) {
      var f = formationDe(entree);
      var prix = Number(f.prix) || 0;
      total += prix;

      var li = document.createElement("li");
      li.className = "cart__item";

      var info = document.createElement("div");
      var titre = document.createElement("h2");
      titre.textContent = f.titre || f.id;
      info.appendChild(titre);
      if (f.duree) {
        var duree = document.createElement("p");
        duree.textContent = f.duree;
        info.appendChild(duree);
      }

      var droite = document.createElement("div");
      var p = document.createElement("p");
      p.className = "cart__price";
      p.textContent = euro.format(prix);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--plain btn--sm";
      btn.textContent = "Retirer";
      btn.setAttribute("aria-label", "Retirer " + (f.titre || f.id) + " du panier");
      btn.addEventListener("click", function () { retirer(index); });
      droite.appendChild(p);
      droite.appendChild(btn);

      li.appendChild(info);
      li.appendChild(droite);
      elListe.appendChild(li);
    });

    var vide = items.length === 0;
    elPanier.hidden = vide;
    elVide.hidden = !vide;
    elTotal.textContent = euro.format(total);
    elResume.textContent = vide ? "" : items.length + (items.length > 1 ? " formations" : " formation") + " dans votre panier.";
    majCompteur(items.length);
  }

  function retirer(index) {
    var items = lire();
    items.splice(index, 1);
    ecrire(items);
    elMsg.textContent = "Formation retirée du panier.";
    afficher();
  }

  document.getElementById("panier-vider").addEventListener("click", function () {
    ecrire([]);
    elMsg.textContent = "";
    afficher();
  });
  document.getElementById("panier-valider").addEventListener("click", function () {
    elMsg.textContent = "Commande simulée : ce site est fictif, aucun paiement n'est effectué.";
  });

  afficher();
})();