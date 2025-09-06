//  Animation de la photo
window.addEventListener("load", () => {
  document.getElementById("ma-photo").classList.add("active");
});

//  Validation du formulaire
// Sélection du formulaire
const form = document.querySelector(".contact-form");

// Création d’un espace pour afficher les messages
const messageBox = document.createElement("p");
form.prepend(messageBox);

form.addEventListener("submit", function(e) {
    e.preventDefault(); // Empêche le rechargement de la page

    // Récupérer les valeurs des champs
    const prenom = form.prenom.value.trim();
    const nom = form.nom.value.trim();
    const sujet = form.sujet.value.trim();
    const message = form.message.value.trim();

    if (!prenom || !nom || !sujet || !message) {
        messageBox.textContent = " Veuillez remplir tous les champs.";
        messageBox.className = "error";
    } else {
        messageBox.textContent = "✅ Message envoyé avec succès !";
        messageBox.className = "success";
        form.reset(); // Réinitialiser le formulaire
    }
});
