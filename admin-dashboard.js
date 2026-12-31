const adminNameEl = document.getElementById("admin-name");
const userCountEl = document.getElementById("admin-user-count");
const usersListEl = document.getElementById("admin-users-list");
const signOutBtn = document.getElementById("admin-signout");

const activeAdmin = sessionStorage.getItem("shielda_user") || "Administrator";
adminNameEl.textContent = activeAdmin;

const registeredUsers = JSON.parse(localStorage.getItem("shielda_users") || "[]");
userCountEl.textContent = registeredUsers.length;

if (registeredUsers.length === 0) {
  usersListEl.innerHTML = `<div class="ref-card"><p style="color: var(--muted); margin: 0;">No registered users yet. New sign-ups from <code>register.html</code> will appear here.</p></div>`;
} else {
  usersListEl.innerHTML = registeredUsers
    .map(
      (u) => `
      <div class="ref-card">
        <span class="pill" style="margin-bottom: 0.5rem;">Learner</span>
        <h3 style="margin: 0 0 0.25rem;">${u.fullname}</h3>
        <p style="margin: 0; color: var(--muted); font-size: 0.9rem;">@${u.username} • ${u.email}</p>
      </div>
    `
    )
    .join("");
}

signOutBtn.addEventListener("click", () => {
  sessionStorage.removeItem("shielda_user");
  window.location.href = "admin-login.html";
});

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}
