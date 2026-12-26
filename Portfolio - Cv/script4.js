// ===== 1. Mode sombre / clair (avec localStorage) =====
const boutonTheme = document.querySelector("#btn-theme");

// Applique le thème et change le texte du bouton
function appliquerTheme(sombre) {
  document.body.classList.toggle("sombre", sombre);
  boutonTheme.textContent = sombre ? "Mode clair" : "Mode sombre";
}

// Au chargement : on reprend le choix enregistré
appliquerTheme(localStorage.getItem("theme") === "sombre");

boutonTheme.addEventListener("click", function () {
  const sombre = !document.body.classList.contains("sombre");
  appliquerTheme(sombre);
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
});

// ===== 2. Bouton « retour en haut » =====
const boutonHaut = document.querySelector("#btn-haut");

// Le bouton apparaît quand on descend dans la page
window.addEventListener("scroll", function () {
  boutonHaut.hidden = window.scrollY < 300;
});

boutonHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 3. Compétences affichées depuis un tableau d'objets =====
const competences = [
  { nom: "HTML / CSS", niveau: 80 },
  { nom: "JavaScript", niveau: 60 },
  { nom: "Python", niveau: 70 },
  { nom: "SQL", niveau: 75 }
];

const listeCompetences = document.querySelector("#liste-competences");

competences.forEach(function (competence) {
  const li = document.createElement("li");
  li.textContent = competence.nom + " : " + competence.niveau + " %";

  const barre = document.createElement("progress");
  barre.max = 100;
  barre.value = competence.niveau;

  li.appendChild(barre);
  listeCompetences.appendChild(li);
});

// ===== 4. Formulaire de contact avec validation =====
const formulaire = document.querySelector("#formulaire");
const champNom = document.querySelector("#nom");
const champEmail = document.querySelector("#email");
const champMessage = document.querySelector("#message");
const erreurNom = document.querySelector("#erreur-nom");
const erreurEmail = document.querySelector("#erreur-email");
const erreurMessage = document.querySelector("#erreur-message");
const succes = document.querySelector("#succes");

// Motif simple pour une adresse e-mail : texte@texte.texte
const motifEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

formulaire.addEventListener("submit", function (event) {
  event.preventDefault(); // évite le rechargement de la page

  let valide = true;

  if (champNom.value.trim() === "") {
    erreurNom.textContent = "Veuillez saisir votre nom.";
    valide = false;
  } else {
    erreurNom.textContent = "";
  }

  if (!motifEmail.test(champEmail.value.trim())) {
    erreurEmail.textContent = "Veuillez saisir une adresse e-mail valide.";
    valide = false;
  } else {
    erreurEmail.textContent = "";
  }

  if (champMessage.value.trim().length < 10) {
    erreurMessage.textContent = "Le message doit contenir au moins 10 caractères.";
    valide = false;
  } else {
    erreurMessage.textContent = "";
  }

  if (valide) {
    succes.textContent = "Merci " + champNom.value.trim() + ", votre message est prêt à être envoyé.";
    formulaire.reset();
  } else {
    succes.textContent = "";
  }
});

