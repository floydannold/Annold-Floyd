document.addEventListener("DOMContentLoaded", () => {
  const greeting = document.getElementById("greeting");
  if (greeting) {
    greeting.textContent = "Welcome to My Personal Journey!";
  }
});

function validateForm() {
  const email = document.getElementById("email").value;
  if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    return false;
  }
  alert("Message sent successfully!");
  return true;
}