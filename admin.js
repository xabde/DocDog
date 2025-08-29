// Identifiants fixes
const VALID_USER = "houssamadmin";
const VALID_PASS = "adminhoussam";

// Gérer la soumission du formulaire
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  const errorEl = document.getElementById("loginError");
  errorEl.textContent = "";

  if (username === VALID_USER && password === VALID_PASS) {
    // Connexion réussie → sauvegarder et rediriger
    localStorage.setItem("adminLoggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    errorEl.textContent = "Identifiant ou mot de passe incorrect.";
  }
});

// Optionnel : empêcher l'accès direct si non connecté
// (À mettre dans dashboard.html plus tard)