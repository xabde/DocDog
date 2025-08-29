// produits.js

// Récupérer les produits depuis localStorage
function getProducts() {
  return JSON.parse(localStorage.getItem("docdogProducts")) || [];
}

// Afficher les produits
function renderProducts() {
  const products = getProducts();
  const container = document.getElementById("productsList");
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = `<p style="color:#888; text-align:center;">Aucun produit disponible pour le moment.</p>`;
    return;
  }

  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <span class="price">${parseFloat(product.price).toFixed(2)} DA</span>
      <p>${product.description}</p>
      <a href="https://wa.me/+212645064539?text=Bonjour, je souhaite commander le produit : ${encodeURIComponent(product.name)} (Prix: ${product.price} DA)" 
         class="btn-order" target="_blank">
        Commander
      </a>
    `;
    container.appendChild(div);
  });
}

// Charger les produits au démarrage
window.addEventListener("load", () => {
  renderProducts();
});