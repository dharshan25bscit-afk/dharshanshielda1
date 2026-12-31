const adminForm = document.getElementById("admin-login-form");
const adminUser = document.getElementById("admin-username");
const adminPw = document.getElementById("admin-password");
const adminCode = document.getElementById("admin-code");
const toggleBtn = document.getElementById("toggle-admin-pw");
const errorEl = document.getElementById("admin-error");

toggleBtn.addEventListener("click", () => {
  const isHidden = adminPw.type === "password";
  adminPw.type = isHidden ? "text" : "password";
  toggleBtn.textContent = isHidden ? "Hide" : "Show";
  toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});

adminForm.addEventListener("submit", (e) => {
  e.preventDefault();
  errorEl.classList.add("hidden");
  errorEl.textContent = "";

  const username = adminUser.value.trim();
  const password = adminPw.value;
  const code = adminCode.value.trim();

  if (!username) {
    errorEl.textContent = "Please enter your admin username.";
    errorEl.classList.remove("hidden");
    adminUser.focus();
    return;
  }

  if (password.length < 6) {
    errorEl.textContent = "Admin password must be at least 6 characters.";
    errorEl.classList.remove("hidden");
    adminPw.focus();
    return;
  }

  if (code && !/^\d{6}$/.test(code)) {
    errorEl.textContent = "Security passcode must be 6 digits.";
    errorEl.classList.remove("hidden");
    adminCode.focus();
    return;
  }

  sessionStorage.setItem("shielda_user", `${username} (Admin)`);
  window.location.href = "admin-dashboard.html";
});
