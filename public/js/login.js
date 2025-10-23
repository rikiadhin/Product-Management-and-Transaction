document.addEventListener("DOMContentLoaded", () => {
  // Toggle icon show password
  const passwordInput = document.getElementById("password");
  const toggleButton = document.getElementById("togglePassword");
  const toggleIcon = toggleButton.querySelector("i");

  toggleButton.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleIcon.classList.toggle("fa-eye");
    toggleIcon.classList.toggle("fa-eye-slash");
  });

  // Loading state login
  const form = document.getElementById("loginForm");
  const button = document.getElementById("loginButton");
  const icon = button.querySelector("i");
  const text = button.querySelector("span");

  if (!form || !button) return;

  // Reset tombol ke state awal
  const reset = () => {
    button.disabled = false;
    button.classList.remove("opacity-75", "cursor-not-allowed");
    icon.classList.remove("fa-spinner", "fa-spin");
    icon.classList.add("fa-right-to-bracket");
    text.textContent = "Login";
  };

  reset();

  form.addEventListener("submit", () => {
    button.disabled = true;
    button.classList.add("opacity-75", "cursor-not-allowed");
    icon.classList.remove("fa-right-to-bracket");
    icon.classList.add("fa-spinner", "fa-spin");
    text.textContent = "Memproses...";
  });
});
