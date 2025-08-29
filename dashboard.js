// Vérifier si l'utilisateur est connecté
if (!localStorage.getItem("adminLoggedIn")) {
  window.location.href = "admin.html";
}

// Déconnexion
function logout() {
  localStorage.removeItem("adminLoggedIn");
  window.location.href = "admin.html";
}

// === Lire une image en base64 ===
function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject("Erreur lors de la lecture de l'image");
    reader.readAsDataURL(file);
  });
}

// === Ouvrir/Fermer les modals ===
function openModal(id) {
  document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

document.querySelectorAll(".close").forEach(btn => {
  btn.onclick = () => closeModal(btn.closest(".modal").id);
});

window.onclick = (e) => {
  if (e.target.classList.contains("modal")) {
    e.target.style.display = "none";
  }
};

// === GESTION DES RACES ===
if (!localStorage.getItem("docdogRaces")) {
  localStorage.setItem("docdogRaces", JSON.stringify([]));
}

function getRaces() {
  return JSON.parse(localStorage.getItem("docdogRaces")) || [];
}

function saveRaces(races) {
  localStorage.setItem("docdogRaces", JSON.stringify(races));
}

// Afficher les races selon le type
function renderRaces(type = "chiens") {
  const races = getRaces();
  const container = document.getElementById("raceList");
  container.innerHTML = "";

  const filtered = races.filter(r => r.type === type);

  if (filtered.length === 0) {
    container.innerHTML = `<p style="color:#888; text-align:center;">Aucun ${type} ajouté.</p>`;
    return;
  }

  filtered.forEach(race => {
    const div = document.createElement("div");
    div.className = "item-card";
    div.innerHTML = `
      <img src="${race.image}" alt="${race.name}" />
      <div class="item-card-content">
        <h4>${race.name}</h4>
        <p>${race.description}</p>
        <div class="item-actions">
          <button onclick="editRace(${race.id})">Modifier</button>
          <button onclick="deleteRace(${race.id})" class="delete">Supprimer</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

// Ajouter un animal
document.getElementById("addRaceBtn").onclick = () => {
  document.getElementById("raceForm").reset();
  document.getElementById("raceId").value = "";
  document.getElementById("raceImagePreview").style.display = "none";
  document.getElementById("modalTitle").textContent = "Ajouter un animal";
  openModal("raceModal");
};

// Soumettre le formulaire d'animal
document.getElementById("raceForm").onsubmit = async function(e) {
  e.preventDefault();

  const id = document.getElementById("raceId").value || Date.now();
  const type = document.getElementById("raceType").value;
  const name = document.getElementById("raceName").value;
  const file = document.getElementById("raceImage").files[0];
  const desc = document.getElementById("raceDesc").value;

  let image = "";
  if (file) {
    image = await readImage(file);
  } else if (id) {
    // Garder l'image existante si modification
    const races = getRaces();
    image = races.find(r => r.id == id)?.image;
  }

  const races = getRaces();
  const index = races.findIndex(r => r.id == id);

  const race = { id, type, name, image, description: desc };

  if (index > -1) {
    races[index] = race;
  } else {
    races.push(race);
  }

  saveRaces(races);
  closeModal("raceModal");
  renderRaces(document.querySelector(".tab-btn.active").dataset.type);
};

// Supprimer un animal
function deleteRace(id) {
  if (confirm("Supprimer cet animal ?")) {
    const races = getRaces().filter(r => r.id != id);
    saveRaces(races);
    renderRaces(document.querySelector(".tab-btn.active").dataset.type);
  }
}

// Modifier un animal
function editRace(id) {
  const races = getRaces();
  const race = races.find(r => r.id == id);
  if (!race) return;

  document.getElementById("raceId").value = race.id;
  document.getElementById("raceType").value = race.type;
  document.getElementById("raceName").value = race.name;
  document.getElementById("raceDesc").value = race.description;

  const imgPreview = document.getElementById("raceImagePreview");
  imgPreview.src = race.image;
  imgPreview.style.display = "block";

  document.getElementById("modalTitle").textContent = "Modifier l'animal";
  openModal("raceModal");
}

// Gérer les onglets Chiens/Chats
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderRaces(btn.dataset.type);
  });
});

// Charger les chiens par défaut
window.addEventListener("load", () => {
  renderRaces("chiens");
});


// === GESTION DES PRODUITS ===
if (!localStorage.getItem("docdogProducts")) {
  localStorage.setItem("docdogProducts", JSON.stringify([]));
}

function getProducts() {
  return JSON.parse(localStorage.getItem("docdogProducts")) || [];
}

function saveProducts(products) {
  localStorage.setItem("docdogProducts", JSON.stringify(products));
}

function renderProducts() {
  const products = getProducts();
  const container = document.getElementById("productList");
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = `<p style="color:#888; text-align:center;">Aucun produit ajouté.</p>`;
    return;
  }

  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "item-card";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="item-card-content">
        <h4>${product.name}</h4>
        <p><strong>${parseFloat(product.price).toFixed(2)} DA</strong></p>
        <p>${product.description}</p>
        <div class="item-actions">
          <button onclick="editProduct(${product.id})">Modifier</button>
          <button onclick="deleteProduct(${product.id})" class="delete">Supprimer</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

document.getElementById("addProductBtn").onclick = () => {
  document.getElementById("productForm").reset();
  document.getElementById("productId").value = "";
  document.getElementById("productImagePreview").style.display = "none";
  document.getElementById("productModalTitle").textContent = "Ajouter un produit";
  openModal("productModal");
};

document.getElementById("productForm").onsubmit = async function(e) {
  e.preventDefault();

  const id = document.getElementById("productId").value || Date.now();
  const name = document.getElementById("productName").value;
  const price = parseFloat(document.getElementById("productPrice").value).toFixed(2);
  const file = document.getElementById("productImage").files[0];
  const desc = document.getElementById("productDesc").value;

  let image = "";
  if (file) {
    image = await readImage(file);
  } else if (id) {
    const products = getProducts();
    image = products.find(p => p.id == id)?.image;
  }

  const products = getProducts();
  const index = products.findIndex(p => p.id == id);

  const product = { id, name, price, image, description: desc };

  if (index > -1) {
    products[index] = product;
  } else {
    products.push(product);
  }

  saveProducts(products);
  closeModal("productModal");
  renderProducts();
};

function deleteProduct(id) {
  if (confirm("Supprimer ce produit ?")) {
    const products = getProducts().filter(p => p.id != id);
    saveProducts(products);
    renderProducts();
  }
}

function editProduct(id) {
  const products = getProducts();
  const product = products.find(p => p.id == id);
  if (!product) return;

  document.getElementById("productId").value = product.id;
  document.getElementById("productName").value = product.name;
  document.getElementById("productPrice").value = product.price;
  document.getElementById("productDesc").value = product.description;

  const imgPreview = document.getElementById("productImagePreview");
  imgPreview.src = product.image;
  imgPreview.style.display = "block";

  document.getElementById("productModalTitle").textContent = "Modifier le produit";
  openModal("productModal");
}


// === ACCOUPLEMENT ===
if (!localStorage.getItem("docdogBreeding")) {
  localStorage.setItem("docdogBreeding", JSON.stringify([]));
}

function getBreeding() {
  return JSON.parse(localStorage.getItem("docdogBreeding")) || [];
}

function saveBreeding(dogs) {
  localStorage.setItem("docdogBreeding", JSON.stringify(dogs));
}

function renderBreeding() {
  const dogs = getBreeding();
  const container = document.getElementById("breedingList");
  container.innerHTML = "";

  if (dogs.length === 0) {
    container.innerHTML = `<p style="color:#888; text-align:center;">Aucun chien disponible pour accouplement.</p>`;
    return;
  }

  dogs.forEach(dog => {
    const div = document.createElement("div");
    div.className = "item-card";
    div.innerHTML = `
      <img src="${dog.image}" alt="${dog.name}" />
      <div class="item-card-content">
        <h4>${dog.name}</h4>
        <p>${dog.description}</p>
        <div class="item-actions">
          <button onclick="editBreeding(${dog.id})">Modifier</button>
          <button onclick="deleteBreeding(${dog.id})" class="delete">Supprimer</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

document.getElementById("addBreedingBtn").onclick = () => {
  document.getElementById("breedingForm").reset();
  document.getElementById("breedingId").value = "";
  document.getElementById("breedingImagePreview").style.display = "none";
  document.getElementById("breedingModalTitle").textContent = "Ajouter un chien pour accouplement";
  openModal("breedingModal");
};

document.getElementById("breedingForm").onsubmit = async function(e) {
  e.preventDefault();

  const id = document.getElementById("breedingId").value || Date.now();
  const name = document.getElementById("breedingName").value;
  const file = document.getElementById("breedingImage").files[0];
  const desc = document.getElementById("breedingDesc").value;

  let image = "";
  if (file) {
    image = await readImage(file);
  } else if (id) {
    const dogs = getBreeding();
    image = dogs.find(d => d.id == id)?.image;
  }

  const dogs = getBreeding();
  const index = dogs.findIndex(d => d.id == id);
  const dog = { id, name, image, description: desc };

  if (index > -1) {
    dogs[index] = dog;
  } else {
    dogs.push(dog);
  }

  saveBreeding(dogs);
  closeModal("breedingModal");
  renderBreeding();
};

function deleteBreeding(id) {
  if (confirm("Supprimer ce chien ?")) {
    const dogs = getBreeding().filter(d => d.id != id);
    saveBreeding(dogs);
    renderBreeding();
  }
}

function editBreeding(id) {
  const dogs = getBreeding();
  const dog = dogs.find(d => d.id == id);
  if (!dog) return;

  document.getElementById("breedingId").value = dog.id;
  document.getElementById("breedingName").value = dog.name;
  document.getElementById("breedingDesc").value = dog.description;

  const imgPreview = document.getElementById("breedingImagePreview");
  imgPreview.src = dog.image;
  imgPreview.style.display = "block";

  document.getElementById("breedingModalTitle").textContent = "Modifier le chien";
  openModal("breedingModal");
}


// === DEMANDES DES CLIENTS ===
function renderRequests() {
  const requests = JSON.parse(localStorage.getItem("docdogRequests")) || [];
  const container = document.getElementById("requestsList");
  container.innerHTML = "";

  if (requests.length === 0) {
    container.innerHTML = `<p style="color:#888; text-align:center;">Aucune demande reçue.</p>`;
    return;
  }

  requests.forEach(req => {
    const div = document.createElement("div");
    div.style.padding = "1rem";
    div.style.background = "#f9f9fc";
    div.style.margin = "0.5rem 0";
    div.style.borderRadius = "8px";
    div.style.border = "1px solid #eee";
    div.innerHTML = `
      <strong>${req.name}</strong><br>
      <small>Téléphone : ${req.phone}</small><br>
      <small>${new Date(req.date).toLocaleString()}</small><br>
      <p style="margin:0.5rem 0; white-space: pre-wrap;">${req.message}</p>
    `;
    container.appendChild(div);
  });
}
// Appelé au chargement
window.addEventListener("load", () => {
  renderRaces("chiens");
  renderProducts();
  renderBreeding();
  renderRequests();
});