// races.js

// Récupérer les animaux depuis localStorage
function getAnimals() {
  return JSON.parse(localStorage.getItem("docdogRaces")) || [];
}

// Afficher les animaux selon le type
function renderAnimals(type = "chiens") {
  const animals = getAnimals();
  const container = document.getElementById("animals-container");
  container.innerHTML = "";

  const filtered = animals.filter(animal => animal.type === type);

  if (filtered.length === 0) {
    container.innerHTML = `<p>Aucun ${type} disponible pour le moment.</p>`;
    return;
  }

  filtered.forEach(animal => {
    const div = document.createElement("div");
    div.className = "animal-card";
    div.innerHTML = `
      <img src="${animal.image}" alt="${animal.name}" />
      <h3>${animal.name}</h3>
      <p>${animal.description}</p>
      <a href="https://wa.me/+212645064539?text=Bonjour, je souhaite réserver le chien ${encodeURIComponent(animal.name)}" 
         class="btn-reserve" target="_blank">
        Réserver
      </a>
    `;
    container.appendChild(div);
  });
}

// Gestion des onglets
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderAnimals(btn.dataset.type);
  });
});

// Charger les chiens par défaut
window.addEventListener("load", () => {
  renderAnimals("chiens");
});