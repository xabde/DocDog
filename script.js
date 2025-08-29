// Pour plus tard (EmailJS ou autre)
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Merci pour votre message ! Nous vous répondrons bientôt.");
  this.reset();
});