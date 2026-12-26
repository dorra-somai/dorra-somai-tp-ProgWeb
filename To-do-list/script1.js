// ===== Sélection des éléments =====
const formulaire = document.querySelector("#formulaire");
const champTache = document.querySelector("#champ-tache");
const erreur = document.querySelector("#erreur");
const listeTaches = document.querySelector("#liste-taches");
const compteur = document.querySelector("#compteur");
const boutonsFiltres = document.querySelectorAll(".filtre");

// ===== Données =====
// Chaque tâche est un objet : { id, texte, terminee }
let taches = [];
let filtreActuel = "toutes";

// ===== localStorage =====
function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

function charger() {
  const texte = localStorage.getItem("taches");
  if (texte !== null) {
    taches = JSON.parse(texte);
  }
}

// ===== Affichage =====
function afficher() {
  listeTaches.innerHTML = "";

  // On garde seulement les tâches correspondant au filtre choisi
  const tachesAffichees = taches.filter(function (tache) {
    if (filtreActuel === "actives") {
      return !tache.terminee;
    }
    if (filtreActuel === "terminees") {
      return tache.terminee;
    }
    return true;
  });

  tachesAffichees.forEach(function (tache) {
    const li = document.createElement("li");
    if (tache.terminee) {
      li.classList.add("terminee");
    }

    // Case à cocher : marquer comme terminée
    const caseCocher = document.createElement("input");
    caseCocher.type = "checkbox";
    caseCocher.checked = tache.terminee;
    caseCocher.setAttribute("aria-label", "Terminer la tâche : " + tache.texte);
    caseCocher.addEventListener("change", function () {
      tache.terminee = caseCocher.checked;
      sauvegarder();
      afficher();
    });

    // Texte de la tâche
    const texte = document.createElement("span");
    texte.textContent = tache.texte;

    // Bouton Modifier
    const boutonModifier = document.createElement("button");
    boutonModifier.type = "button";
    boutonModifier.textContent = "Modifier";
    boutonModifier.addEventListener("click", function () {
      const nouveauTexte = prompt("Modifier la tâche :", tache.texte);
      // prompt renvoie null si on annule
      if (nouveauTexte !== null && nouveauTexte.trim() !== "") {
        tache.texte = nouveauTexte.trim();
        sauvegarder();
        afficher();
      }
    });

    // Bouton Supprimer
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.type = "button";
    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.addEventListener("click", function () {
      taches = taches.filter(function (t) {
        return t.id !== tache.id;
      });
      sauvegarder();
      afficher();
    });

    li.appendChild(caseCocher);
    li.appendChild(texte);
    li.appendChild(boutonModifier);
    li.appendChild(boutonSupprimer);
    listeTaches.appendChild(li);
  });

  // Compteur : tâches non terminées
  const restantes = taches.filter(function (t) {
    return !t.terminee;
  }).length;
  compteur.textContent = restantes + " tâche(s) restante(s)";
}

// ===== Ajouter une tâche (bouton ou touche Entrée) =====
formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const texte = champTache.value.trim();

  if (texte === "") {
    erreur.textContent = "Veuillez écrire une tâche.";
    return;
  }

  erreur.textContent = "";
  taches.push({ id: Date.now(), texte: texte, terminee: false });
  champTache.value = "";
  sauvegarder();
  afficher();
});

// ===== Filtres =====
boutonsFiltres.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    filtreActuel = bouton.dataset.filtre;

    boutonsFiltres.forEach(function (b) {
      b.classList.remove("actif");
    });
    bouton.classList.add("actif");

    afficher();
  });
});

// ===== Démarrage =====
charger();
afficher();
