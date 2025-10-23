// Simple form animation (optional enhancement)
document.querySelector(".login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = document.querySelector(".btn");
  btn.textContent = "Logging in...";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Success!";
    btn.style.background = "#00c851";
  }, 1500);
});
