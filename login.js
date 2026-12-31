const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePwBtn = document.getElementById("toggle-password");
const rememberMe = document.getElementById("remember-me");
const errorEl = document.getElementById("login-error");

// Pre-fill remembered username if present
const savedUser = localStorage.getItem("shielda_remembered_user");
if (savedUser) {
  usernameInput.value = savedUser;
  rememberMe.checked = true;
}

togglePwBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePwBtn.textContent = isHidden ? "Hide" : "Show";
  togglePwBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  errorEl.classList.add("hidden");
  errorEl.textContent = "";

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username) {
    errorEl.textContent = "Please enter your username.";
    errorEl.classList.remove("hidden");
    usernameInput.focus();
    return;
  }

  if (password.length < 4) {
    errorEl.textContent = "Password must be at least 4 characters.";
    errorEl.classList.remove("hidden");
    passwordInput.focus();
    return;
  }

  if (rememberMe.checked) {
    localStorage.setItem("shielda_remembered_user", username);
  } else {
    localStorage.removeItem("shielda_remembered_user");
  }

  sessionStorage.setItem("shielda_user", username);
  window.location.href = "index.html";
});
