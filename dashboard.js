const HABITS = [
  {
    id: "mfa",
    title: "Enable Multi-Factor Authentication",
    desc: "Turn on app-based MFA or passkeys on your primary email and banking accounts."
  },
  {
    id: "passwords",
    title: "Use Unique Passwords",
    desc: "Replace reused passwords with unique 12+ character passwords."
  },
  {
    id: "privacy",
    title: "Review Social Privacy Settings",
    desc: "Limit who can see your phone number, email, and posts on social media."
  },
  {
    id: "backups",
    title: "Back Up Important Files",
    desc: "Keep an offline or trusted cloud backup of critical documents."
  }
];

const usernameEl = document.getElementById("dash-username");
const habitsDoneEl = document.getElementById("dash-habits-done");
const habitListEl = document.getElementById("habit-list");
const signOutBtn = document.getElementById("sign-out-btn");

const activeUser =
  sessionStorage.getItem("shielda_user") ||
  localStorage.getItem("shielda_remembered_user") ||
  "Guest";

usernameEl.textContent = activeUser;

let completedHabits = JSON.parse(localStorage.getItem("shielda_habits") || "[]");

function renderHabits() {
  habitListEl.innerHTML = "";
  habitsDoneEl.textContent = `${completedHabits.length}/${HABITS.length}`;

  HABITS.forEach((h) => {
    const isDone = completedHabits.includes(h.id);
    const card = document.createElement("div");
    card.className = "ref-card";
    card.innerHTML = `
      <label class="checkbox-label" style="align-items: flex-start; gap: 0.65rem;">
        <input type="checkbox" ${isDone ? "checked" : ""} data-habit="${h.id}" style="margin-top: 0.25rem;" />
        <div>
          <strong style="display: block; color: var(--text); margin-bottom: 0.25rem;">${h.title}</strong>
          <span style="font-size: 0.9rem; color: var(--muted);">${h.desc}</span>
        </div>
      </label>
    `;
    const checkbox = card.querySelector("input");
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        if (!completedHabits.includes(h.id)) completedHabits.push(h.id);
      } else {
        completedHabits = completedHabits.filter((id) => id !== h.id);
      }
      localStorage.setItem("shielda_habits", JSON.stringify(completedHabits));
      habitsDoneEl.textContent = `${completedHabits.length}/${HABITS.length}`;
    });
    habitListEl.appendChild(card);
  });
}

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

signOutBtn.addEventListener("click", () => {
  sessionStorage.removeItem("shielda_user");
  window.location.href = "login.html";
});

async function loadUserProgress() {
  const topicsEl = document.getElementById("dash-topics-viewed");
  const bestScoreEl = document.getElementById("dash-best-score");

  const viewed = JSON.parse(localStorage.getItem("shielda_viewed_topics") || "[]");
  if (topicsEl) {
    topicsEl.textContent = `${viewed.length}/6`;
  }

  if (bestScoreEl && typeof dbGetQuizScores === "function") {
    try {
      const scores = await dbGetQuizScores();
      if (scores.length > 0) {
        const best = Math.max(...scores.map((s) => s.percentage));
        bestScoreEl.textContent = `${best}%`;
      }
    } catch (_) {}
  }
}

renderHabits();
loadUserProgress();
