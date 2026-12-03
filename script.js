// Notre première application JavaScript

console.log("Bienvenue dans la gestion des étudiants !");

let etudiants = [];

function ajouterEtudiant(nom) {
    etudiants.push(nom);
    console.log("Étudiant ajouté : " + nom);
}

ajouterEtudiant("Younoussa");

console.log(etudiants);
