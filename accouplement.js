// Récupérer les chiens disponibles depuis localStorage
function getBreedingDogs() {
  return JSON.parse(localStorage.getItem("docdogBreeding")) || [];
}

// Afficher les chiens disponibles
function renderDogs() {
  const dogs = getBreedingDogs();
  const container = document.getElementById("dogsList");
  container.innerHTML = "";

  if (dogs.length === 0) {
    container.innerHTML = `<p style="color:#888; text-align:center;">Aucun chien disponible pour l'instant.</p>`;
    return;
  }

  dogs.forEach(dog => {
    const div = document.createElement("div");
    div.className = "dog-card";
    div.innerHTML = `
      <img src="${dog.image}" alt="${dog.name}" />
      <h3>${dog.name}</h3>
      <p>${dog.description}</p>
      <a href="https://wa.me/+212645064539?text=Bonjour, je souhaite accoupler mon chien avec ${encodeURIComponent(dog.name)}" 
         class="btn btn-primary" target="_blank">
        Demander accouplement
      </a>
    `;
    container.appendChild(div);
  });
}

// Ouvrir le formulaire
function openRequestForm() {
  document.getElementById("requestFormContainer").style.display = "block";
}

// Gestion du formulaire
document.getElementById("requestForm").onsubmit = async function(e) {
  e.preventDefault();

  const name = document.getElementById("dogName").value;
  const phone = document.getElementById("phoneNumber").value;
  const file = document.getElementById("dogImage").files[0];
  const message = document.getElementById("message").value;

  let image = "";
  if (file) {
    image = await readImage(file);
  }

  const request = {
    name,
    phone,
    image,
    message,
    date: new Date().toISOString()
  };

  // Sauvegarder dans localStorage
  const requests = JSON.parse(localStorage.getItem("docdogRequests")) || [];
  requests.push(request);
  localStorage.setItem("docdogRequests", JSON.stringify(requests));

  alert("Votre demande a été envoyée avec succès !");
  this.reset();
  document.getElementById("requestFormContainer").style.display = "none";
};

// Lire une image en base64
function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject("Erreur lecture image");
    reader.readAsDataURL(file);
  });
}

// Charger les chiens au démarrage
window.addEventListener("load", () => {
  renderDogs();
});