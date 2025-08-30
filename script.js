// Dropdown changes background
document.getElementById("colorDropdown").addEventListener("change", function() {
  document.body.style.background = this.value || "#fffafc";
});

// Modal
const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.addEventListener("click", () => {
  modal.style.display = "block";
});
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});
window.addEventListener("click", (e) => {
  if (e.target == modal) modal.style.display = "none";
});

// Form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    document.getElementById("formMessage").innerText = "❌ Please fill out all fields.";
    document.getElementById("formMessage").style.color = "red";
  } else {
    document.getElementById("formMessage").innerText = "✅ Thank you, " + name + "! Your form has been submitted.";
    document.getElementById("formMessage").style.color = "green";
    this.reset();
  }
});
