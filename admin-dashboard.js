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

const addTopicForm = document.getElementById("add-topic-form");
const topicMsgEl = document.getElementById("topic-msg");

if (addTopicForm) {
  addTopicForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("topic-title").value.trim();
    const category = document.getElementById("topic-category").value.trim();
    const icon = document.getElementById("topic-icon").value.trim() || "🛡️";
    const short = document.getElementById("topic-short").value.trim();
    const summary = document.getElementById("topic-summary").value.trim();
    const example = document.getElementById("topic-example").value.trim();

    if (!title || !category || !short || !summary || !example) return;

    const customTopics = JSON.parse(localStorage.getItem("shielda_custom_topics") || "[]");
    customTopics.push({
      id: `custom-${Date.now()}`,
      icon,
      category,
      title,
      short,
      summary,
      example,
      flags: ["Verify the source independently before acting."],
      prevention: ["Use official channels and enable MFA."],
      lawful: ["Preserve evidence and report to official authorities if affected."]
    });
    localStorage.setItem("shielda_custom_topics", JSON.stringify(customTopics));

    topicMsgEl.textContent = `Topic "${title}" published! It is now visible on the public Learn Topics page.`;
    topicMsgEl.classList.remove("hidden");
    addTopicForm.reset();
    document.getElementById("topic-icon").value = "🛡️";
  });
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
