const adminNameEl = document.getElementById("admin-name");
const userCountEl = document.getElementById("admin-user-count");
const usersListEl = document.getElementById("admin-users-list");
const signOutBtn = document.getElementById("admin-signout");

const activeAdmin = sessionStorage.getItem("shielda_user") || "Administrator";
adminNameEl.textContent = activeAdmin;

async function loadRegisteredUsers() {
  let registeredUsers = JSON.parse(localStorage.getItem("shielda_users") || "[]");
  if (typeof dbGetAllUsers === "function") {
    try {
      const dbUsers = await dbGetAllUsers();
      if (dbUsers.length > 0) registeredUsers = dbUsers;
    } catch (_) {}
  }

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
}

loadRegisteredUsers();

const addTopicForm = document.getElementById("add-topic-form");
const topicMsgEl = document.getElementById("topic-msg");
const customTopicsListEl = document.getElementById("custom-topics-list");
const topicSubmitBtn = document.getElementById("topic-submit-btn");
const topicCancelEditBtn = document.getElementById("topic-cancel-edit");

let editingTopicId = null;

function renderCustomTopics() {
  if (!customTopicsListEl) return;
  const customTopics = JSON.parse(localStorage.getItem("shielda_custom_topics") || "[]");
  if (customTopics.length === 0) {
    customTopicsListEl.innerHTML = `<div class="ref-card"><p style="color: var(--muted); margin: 0;">No custom topics added yet.</p></div>`;
    return;
  }

  customTopicsListEl.innerHTML = "";
  customTopics.forEach((t) => {
    const card = document.createElement("div");
    card.className = "ref-card";
    card.innerHTML = `
      <span class="pill" style="margin-bottom: 0.5rem;">${t.category}</span>
      <h3 style="margin: 0 0 0.35rem;">${t.icon} ${t.title}</h3>
      <p style="margin: 0 0 0.9rem; color: var(--muted); font-size: 0.9rem;">${t.short}</p>
      <div class="hero-actions">
        <button class="btn btn-secondary btn-edit" type="button">Edit</button>
        <button class="btn btn-ghost btn-delete" type="button" style="color: #fecaca; border-color: var(--danger);">Delete</button>
      </div>
    `;

    card.querySelector(".btn-edit").addEventListener("click", () => {
      editingTopicId = t.id;
      document.getElementById("topic-title").value = t.title;
      document.getElementById("topic-category").value = t.category;
      document.getElementById("topic-icon").value = t.icon;
      document.getElementById("topic-short").value = t.short;
      document.getElementById("topic-summary").value = t.summary;
      document.getElementById("topic-example").value = t.example;
      topicSubmitBtn.textContent = "Update Topic";
      topicCancelEditBtn.classList.remove("hidden");
      addTopicForm.scrollIntoView({ behavior: "smooth" });
    });

    card.querySelector(".btn-delete").addEventListener("click", () => {
      const updated = customTopics.filter((item) => item.id !== t.id);
      localStorage.setItem("shielda_custom_topics", JSON.stringify(updated));
      renderCustomTopics();
    });

    customTopicsListEl.appendChild(card);
  });
}

if (topicCancelEditBtn) {
  topicCancelEditBtn.addEventListener("click", () => {
    editingTopicId = null;
    addTopicForm.reset();
    document.getElementById("topic-icon").value = "🛡️";
    topicSubmitBtn.textContent = "Publish Topic";
    topicCancelEditBtn.classList.add("hidden");
  });
}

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

    if (editingTopicId) {
      const idx = customTopics.findIndex((t) => t.id === editingTopicId);
      if (idx !== -1) {
        customTopics[idx] = { ...customTopics[idx], icon, category, title, short, summary, example };
      }
      topicMsgEl.textContent = `Topic "${title}" updated!`;
      editingTopicId = null;
      topicSubmitBtn.textContent = "Publish Topic";
      topicCancelEditBtn.classList.add("hidden");
    } else {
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
      topicMsgEl.textContent = `Topic "${title}" published! It is now visible on the public Learn Topics page.`;
    }

    localStorage.setItem("shielda_custom_topics", JSON.stringify(customTopics));
    topicMsgEl.classList.remove("hidden");
    addTopicForm.reset();
    document.getElementById("topic-icon").value = "🛡️";
    renderCustomTopics();
  });
}

renderCustomTopics();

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
