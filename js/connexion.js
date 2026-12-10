// Page connexion : validation du formulaire.
(function () {
  "use strict";

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function erreurDuChamp(champ) {
    var v = champ.value.trim();
    if (champ.required && !v) return "Ce champ est obligatoire.";
    if (champ.type === "email" && !EMAIL.test(v)) {
      return "Saisissez une adresse e-mail valide (ex. prenom@domaine.fr).";
    }
    var min = Number(champ.dataset.min);
    if (min && v.length < min) return "Saisissez au moins " + min + " caractères.";
    return "";
  }

  function afficher(champ) {
    var msg = erreurDuChamp(champ);
    var zone = document.getElementById(champ.id + "-err");
    if (zone) zone.textContent = msg;
    champ.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  [document.getElementById("connexion")].filter(Boolean).forEach(function (form) {
    var champs = Array.prototype.slice.call(form.querySelectorAll("input, textarea"));
    var statut = form.querySelector(".form-msg");

    // Revalide un champ dès qu'on le quitte, puis à chaque frappe s'il est en erreur.
    champs.forEach(function (c) {
      c.addEventListener("blur", function () { afficher(c); });
      c.addEventListener("input", function () {
        if (c.getAttribute("aria-invalid") === "true") afficher(c);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var invalides = champs.filter(function (c) { return !afficher(c); });
      if (invalides.length) {
        statut.textContent = "Le formulaire contient " + invalides.length +
          (invalides.length > 1 ? " erreurs." : " erreur.");
        invalides[0].focus();
        return;
      }
      statut.textContent = statut.dataset.success || "Formulaire envoyé.";
      form.reset();
      champs.forEach(function (c) { c.removeAttribute("aria-invalid"); });
    });
  });
})();