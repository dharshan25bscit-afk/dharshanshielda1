async function loadReport() {
  const viewed = JSON.parse(localStorage.getItem("shielda_viewed_topics") || "[]");
  const habits = JSON.parse(localStorage.getItem("shielda_habits") || "[]");

  document.getElementById("rep-topics").textContent = `${viewed.length}/6`;
  document.getElementById("rep-habits").textContent = `${habits.length}/4`;

  let scores = [];
  if (typeof dbGetQuizScores === "function") {
    try {
      scores = await dbGetQuizScores();
    } catch (_) {}
  }

  document.getElementById("rep-attempts").textContent = scores.length;
  if (scores.length > 0) {
    const best = Math.max(...scores.map((s) => s.percentage));
    document.getElementById("rep-best").textContent = `${best}%`;
  }

  const listEl = document.getElementById("rep-scores-list");
  if (scores.length === 0) {
    listEl.innerHTML = `<p style="color: var(--muted); margin: 0;">No quiz attempts recorded yet. Complete a quiz in Learn &amp; Quiz to see statistics here.</p>`;
  } else {
    listEl.innerHTML = scores
      .slice()
      .reverse()
      .map(
        (s) => `
        <div class="ref-card">
          <strong>${s.username}</strong> — Scored <strong>${s.score}/${s.total} (${s.percentage}%)</strong>
          <span style="color: var(--muted); font-size: 0.88rem; display: block; margin-top: 0.25rem;">
            Topic: ${s.topic} • Level: ${s.level} • ${new Date(s.submittedAt).toLocaleString()}
          </span>
        </div>
      `
      )
      .join("");
  }

  let users = JSON.parse(localStorage.getItem("shielda_users") || "[]");
  if (typeof dbGetAllUsers === "function") {
    try {
      const dbUsers = await dbGetAllUsers();
      if (dbUsers.length > 0) users = dbUsers;
    } catch (_) {}
  }
  document.getElementById("rep-users").textContent = users.length;
}

document.getElementById("print-report").addEventListener("click", () => window.print());

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

loadReport();
