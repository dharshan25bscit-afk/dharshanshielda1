const registerForm = document.getElementById("register-form");
const fullnameInput = document.getElementById("reg-fullname");
const usernameInput = document.getElementById("reg-username");
const emailInput = document.getElementById("reg-email");
const passwordInput = document.getElementById("reg-password");
const confirmInput = document.getElementById("reg-confirm");
const errorEl = document.getElementById("register-error");

function showError(message, focusEl) {
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
  if (focusEl) focusEl.focus();
}

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  errorEl.classList.add("hidden");
  errorEl.textContent = "";

  const fullname = fullnameInput.value.trim();
  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirm = confirmInput.value;

  if (!fullname) return showError("Please enter your full name.", fullnameInput);
  if (!username) return showError("Please choose a username.", usernameInput);
  if (!email || !email.includes("@")) return showError("Please enter a valid email address.", emailInput);
  if (password.length < 6) return showError("Password must be at least 6 characters.", passwordInput);
  if (password !== confirm) return showError("Passwords do not match.", confirmInput);

  const users = JSON.parse(localStorage.getItem("shielda_users") || "[]");
  if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return showError("That username is already registered.", usernameInput);
  }

  users.push({ fullname, username, email });
  localStorage.setItem("shielda_users", JSON.stringify(users));
  localStorage.setItem("shielda_remembered_user", username);

  if (typeof dbSaveUser === "function") {
    dbSaveUser({ fullname, username, email })
      .catch(() => {})
      .finally(() => {
        window.location.href = "login.html";
      });
  } else {
    window.location.href = "login.html";
  }
});
