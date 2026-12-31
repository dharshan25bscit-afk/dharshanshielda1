const TOPICS = [
  {
    id: "phishing",
    icon: "🎣",
    category: "Social Engineering",
    title: "Phishing & Fake Messages",
    short: "Deceptive emails, texts, or calls designed to steal logins, OTPs, or money.",
    summary:
      "Phishing attackers pretend to be trusted organizations—such as your bank, delivery service, or workplace—to create urgency and trick you into clicking a malicious link or sharing sensitive codes.",
    example:
      "You receive an SMS saying: 'Your bank account is suspended. Verify within 2 hours at bit.ly/bank-verify-now or lose access.'",
    flags: [
      "Urgent threats ('act within 2 hours', 'account will be closed')",
      "Shortened or misspelled URLs (e.g., paypa1-support.com)",
      "Requests for OTPs, PINs, or passwords—legitimate teams never ask for these"
    ],
    prevention: [
      "Type the official website address directly instead of clicking message links.",
      "Verify unexpected requests by calling the organization's official number.",
      "Enable Multi-Factor Authentication (MFA) on all important accounts."
    ],
    lawful: [
      "Do not reply or click further links; close the message.",
      "Take a screenshot showing the sender address/number and full URL.",
      "Report the phishing message to your email/SMS provider and the impersonated company.",
      "If you entered a password, change it immediately from the official site."
    ]
  },
  {
    id: "passwords",
    icon: "🔐",
    category: "Account Security",
    title: "Passwords & Multi-Factor Auth",
    short: "Protecting your accounts from credential stuffing, brute-force, and unauthorized logins.",
    summary:
      "Reusing the same password across websites means a single data breach exposes all your accounts. Strong, unique passphrases (12+ characters) paired with Multi-Factor Authentication (MFA) or passkeys block over 99% of automated account takeovers.",
    example:
      "Weak: 'Rahul@1998' reused on 5 sites. Strong: 'cedar-velvet-orbit-74!' stored in a password manager, plus an authenticator app or hardware passkey.",
    flags: [
      "Unexpected 'new login' or 'password reset' notifications",
      "Using short passwords, birthdates, names, or the same password on multiple sites",
      "Relying only on SMS codes when authenticator apps or passkeys are available",
      "Sharing one-time passcodes (OTPs) with anyone over phone, chat, or email"
    ],
    prevention: [
      "Use a reputable password manager to generate unique 12–16+ character passwords or random 4-word passphrases.",
      "Enable app-based MFA (e.g., authenticator app) or passkeys on email, banking, and social accounts.",
      "Never share one-time passcodes (OTPs) or approve unexpected MFA push prompts.",
      "Check if your email appeared in a known data breach and rotate any exposed passwords immediately."
    ],
    lawful: [
      "Use the platform's official account recovery page immediately.",
      "Log out of all active sessions and revoke unknown connected third-party apps.",
      "Change passwords on any other site that shared the same password.",
      "Report unauthorized access to the platform and local cybercrime authorities if financial or identity harm occurred."
    ]
  },
  {
    id: "scams",
    icon: "💳",
    category: "Financial Safety",
    title: "Online Scams & Payment Fraud",
    short: "Fake job offers, marketplace scams, QR-code traps, and tech-support fraud.",
    summary:
      "Scammers exploit trust or excitement—offering too-good-to-be-true deals, fake refunds, or remote jobs—to trick victims into sending money or approving payment requests.",
    example:
      "A buyer on a classifieds site sends a QR code claiming 'Scan this to receive your payment,' which actually deducts money from your account.",
    flags: [
      "Requests to scan a QR code or enter a UPI/PIN to 'receive' money",
      "Pressure to pay via gift cards, crypto, or irreversible wire transfers",
      "Unsolicited 'tech support' pop-ups demanding remote access or payment"
    ],
    prevention: [
      "Remember: you never need to enter a PIN or scan a QR code to receive money.",
      "Keep marketplace chats and payments inside the official platform.",
      "Never grant remote screen access to unsolicited callers."
    ],
    lawful: [
      "Contact your bank or payment provider immediately to freeze the transaction or card.",
      "Save all evidence: transaction IDs, chat logs, phone numbers, and profile links.",
      "File a formal complaint with your national cybercrime portal or local police.",
      "Ignore 'recovery agents' online—only your bank or law enforcement can lawfully assist."
    ]
  },
  {
    id: "malware",
    icon: "🦠",
    category: "Device Security",
    title: "Malware & Unsafe Downloads",
    short: "Harmful apps, cracked software, and infected attachments that spy or lock files.",
    summary:
      "Malware—including ransomware and spyware—often hides inside pirated software, fake browser updates, or unexpected email attachments.",
    example:
      "A pop-up claims your browser is outdated and prompts you to download 'Update_Setup.exe', which installs spyware.",
    flags: [
      "Software downloaded from unofficial blogs or 'free crack' sites",
      "Apps asking for excessive permissions (e.g., a flashlight app wanting SMS access)",
      "Sudden device slowdowns, unknown apps, or files becoming encrypted"
    ],
    prevention: [
      "Install apps only from official app stores or verified developer websites.",
      "Keep your operating system and browser updated automatically.",
      "Back up important files regularly to an offline drive or trusted cloud."
    ],
    lawful: [
      "Disconnect the device from Wi-Fi/internet to stop data exfiltration or spread.",
      "Run a full scan using your OS built-in security tool (e.g., Windows Security).",
      "Do not pay ransomware demands; seek help from a certified technician or cybercrime unit.",
      "Change passwords from a separate, clean device."
    ]
  },
  {
    id: "privacy",
    icon: "🕵️",
    category: "Data Protection",
    title: "Privacy & Public Wi-Fi Risks",
    short: "Limiting personal data exposure on social media, apps, and open networks.",
    summary:
      "Oversharing personal details online helps attackers guess security questions or craft convincing impersonation scams. Unsecured public Wi-Fi can also expose unencrypted traffic.",
    example:
      "Posting a photo of your boarding pass or new ID card reveals your full name, booking reference, and birth date.",
    flags: [
      "Public social profiles displaying phone numbers, addresses, or travel plans",
      "Connecting to open 'Free_Airport_WiFi' without verifying the network name",
      "Browser warnings about invalid HTTPS certificates"
    ],
    prevention: [
      "Set social media profiles to private and review app permissions quarterly.",
      "Avoid banking or sensitive logins on public Wi-Fi; use mobile data or a trusted VPN.",
      "Check for 'https://' and no certificate warnings before entering data."
    ],
    lawful: [
      "Remove exposed sensitive posts and tighten privacy settings immediately.",
      "If personal identity documents were leaked, monitor financial statements for unusual activity.",
      "Request data removal from platforms under applicable privacy laws or platform policies."
    ]
  },
  {
    id: "harassment",
    icon: "⚖️",
    category: "Online Conduct",
    title: "Harassment & Impersonation",
    short: "Handling cyberbullying, doxxing, extortion, and fake profiles lawfully.",
    summary:
      "Online harassment, non-consensual sharing of images, or impersonation accounts are serious issues. Responding calmly and preserving evidence is key to effective lawful action.",
    example:
      "Someone creates a fake social media profile using your photos to message your contacts and ask for money.",
    flags: [
      "Duplicate accounts using your name or photos",
      "Repeated threatening messages, blackmail, or sharing of private info (doxxing)",
      "Pressure to pay money to stop someone from posting content"
    ],
    prevention: [
      "Lock down who can tag, message, or view your friend lists.",
      "Enable login alerts and strong MFA on all social accounts.",
      "Never send sensitive photos or information to unverified contacts."
    ],
    lawful: [
      "Do not engage, retaliate, or pay extortion demands.",
      "Capture full-screen screenshots showing URLs, usernames, and timestamps.",
      "Use the platform's 'Report Impersonation / Harassment' tool and block the account.",
      "Report threats, extortion, or severe harassment to local law enforcement."
    ]
  }
];

const QUIZ_QUESTIONS = [
  {
    topicId: "phishing",
    level: "beginner",
    topicLabel: "Phishing & Fake Messages",
    question: "You get an SMS from 'YourBank' saying your account will be closed in 1 hour unless you click a shortened link. What should you do?",
    options: [
      "Click the link quickly so your account isn't closed.",
      "Reply 'STOP' and send your account number to verify.",
      "Ignore the link, open your bank's official app or type its official URL directly.",
      "Forward the link to friends to ask if it's real."
    ],
    correct: 2,
    explanation: "Urgent threats and shortened links are classic phishing signs. Always navigate to your bank via its official app or typed URL."
  },
  {
    topicId: "scams",
    level: "beginner",
    topicLabel: "Online Scams & Payment Fraud",
    question: "A buyer on a marketplace sends you a QR code and says 'Scan this and enter your PIN to receive your payment.' What is happening?",
    options: [
      "A standard instant-payment verification.",
      "A scam—scanning a QR code and entering a PIN authorizes sending money, not receiving it.",
      "A bank security check required for large amounts.",
      "A harmless way to confirm your account."
    ],
    correct: 1,
    explanation: "You never need to enter a PIN or scan a payment QR code to receive funds. Doing so deducts money from your account."
  },
  {
    topicId: "passwords",
    level: "beginner",
    topicLabel: "Passwords & Multi-Factor Auth",
    question: "Which practice provides the strongest protection for your primary email account?",
    options: [
      "Using a 6-character password you can easily remember.",
      "Reusing your favorite strong password across all websites.",
      "A unique 12+ character password combined with an authenticator app or passkey.",
      "Writing your password in a public note."
    ],
    correct: 2,
    explanation: "Unique long passwords prevent credential stuffing, and app-based MFA or passkeys block attackers even if a password leaks."
  },
  {
    topicId: "malware",
    level: "beginner",
    topicLabel: "Malware & Unsafe Downloads",
    question: "A website pop-up says 'Your browser is infected! Download CleanFix.exe now.' What is the safest action?",
    options: [
      "Download and run CleanFix.exe immediately.",
      "Close the browser tab/window without downloading anything and run your built-in OS security scan.",
      "Call the toll-free number shown on the pop-up.",
      "Disable your antivirus so the update can install."
    ],
    correct: 1,
    explanation: "Fake virus pop-ups are scareware designed to trick you into installing malware or calling scammers."
  },
  {
    topicId: "privacy",
    level: "beginner",
    topicLabel: "Privacy & Public Wi-Fi Risks",
    question: "You are at a café using free public Wi-Fi. Which activity should you avoid unless using mobile data or a trusted VPN?",
    options: [
      "Reading public news articles.",
      "Checking the weather forecast.",
      "Logging into your online banking or entering credit card details.",
      "Searching for local bus timings."
    ],
    correct: 2,
    explanation: "Public Wi-Fi networks can be monitored or spoofed. Use mobile data or a trusted VPN for banking and sensitive logins."
  },
  {
    topicId: "harassment",
    level: "advanced",
    topicLabel: "Harassment & Impersonation",
    question: "Someone creates a fake account using your photos and threatens to message your contacts unless you pay them. What is the lawful first step?",
    options: [
      "Pay a small amount so they go away.",
      "Argue with them publicly in the comments.",
      "Do not pay, screenshot the evidence (URLs, profile, messages), report/block on the platform, and contact law enforcement.",
      "Delete your own real account immediately without saving proof."
    ],
    correct: 2,
    explanation: "Paying extortion demands rarely stops attackers. Preserving evidence, reporting to the platform, and contacting law enforcement are the lawful steps."
  },
  {
    topicId: "scams",
    level: "advanced",
    topicLabel: "Online Scams & Payment Fraud",
    question: "If you already lost money to an online scam, what should you do right away?",
    options: [
      "Hire an anonymous 'cyber recovery hacker' from social media.",
      "Contact your bank/payment app immediately, preserve transaction evidence, and file an official cybercrime report.",
      "Wait a few weeks to see if the money returns.",
      "Send more money to 'unlock' the refund."
    ],
    correct: 1,
    explanation: "Fast reporting to your bank and official cybercrime authorities gives the best chance of freezing funds. 'Recovery hackers' are secondary scams."
  },
  {
    topicId: "phishing",
    level: "beginner",
    topicLabel: "Phishing & Fake Messages",
    question: "You accidentally entered your password on a fake login page. What should you do first?",
    options: [
      "Nothing, as long as you closed the tab.",
      "Go to the real website immediately, change your password, and enable MFA.",
      "Uninstall your web browser.",
      "Turn off your monitor."
    ],
    correct: 1,
    explanation: "Attackers test stolen passwords quickly. Changing your password on the official site and enabling MFA secures the account."
  },
  {
    topicId: "malware",
    level: "advanced",
    topicLabel: "Mobile & Device Security",
    question: "A newly installed flashlight app asks for permission to read your SMS messages and contacts. What should you do?",
    options: [
      "Allow all permissions so the app works faster.",
      "Deny the unnecessary permissions and uninstall the app.",
      "Restart your phone and allow it later.",
      "Share your OTPs with the app."
    ],
    correct: 1,
    explanation: "A flashlight app has no legitimate reason to read SMS or contacts. Excessive permissions are a common sign of spyware."
  },
  {
    topicId: "privacy",
    level: "advanced",
    topicLabel: "Identity Theft & Privacy",
    question: "You receive an alert about a loan or credit card application you never made. What is the best lawful next step?",
    options: [
      "Ignore it and hope it was a mistake.",
      "Post your ID card online to prove who you are.",
      "Contact your bank/credit bureau to place a fraud alert or freeze, and file an official cybercrime report.",
      "Pay the first bill to avoid late fees."
    ],
    correct: 2,
    explanation: "Unfamiliar credit or loan alerts can indicate identity theft. Freezing accounts and filing an official report protects you."
  },
  {
    topicId: "scams",
    level: "advanced",
    topicLabel: "Safe Online Banking",
    question: "Someone calls claiming to be from your bank's fraud team and asks for your 6-digit OTP to 'cancel' a transaction. What should you do?",
    options: [
      "Read the OTP aloud so they can cancel it.",
      "Hang up immediately—banks never ask for your OTP—and call your bank's official number.",
      "Send the OTP via SMS instead.",
      "Give them your ATM PIN too."
    ],
    correct: 1,
    explanation: "OTPs authorize transactions; they are never used to cancel them. Legitimate banks never ask for your OTP."
  },
  {
    topicId: "harassment",
    level: "advanced",
    topicLabel: "Social Media Safety",
    question: "A friend's social media account suddenly sends you a strange link saying 'Is this you in this video?' What should you do?",
    options: [
      "Click the link right away to check.",
      "Enter your login details if it asks you to sign in.",
      "Do not click the link; contact your friend through another channel to warn them their account may be hacked.",
      "Forward the link to your group chat."
    ],
    correct: 2,
    explanation: "Hijacked accounts often send 'Is this you?' phishing links to steal more logins. Verify with your friend separately."
  }
];

// DOM Elements
const navButtons = document.querySelectorAll(".nav-btn[data-view]");
const views = document.querySelectorAll(".view");
const jumpButtons = document.querySelectorAll("[data-jump]");

const topicsGrid = document.getElementById("topics-grid");
const topicSearch = document.getElementById("topic-search");
const topicDetail = document.getElementById("topic-detail");
const closeDetailBtn = document.getElementById("close-detail");

const quizLevel = document.getElementById("quiz-level");
const quizFilter = document.getElementById("quiz-filter");
const restartQuizBtn = document.getElementById("restart-quiz");
const retakeQuizBtn = document.getElementById("retake-quiz");
const quizCard = document.getElementById("quiz-card");
const quizSummary = document.getElementById("quiz-summary");
const quizCounter = document.getElementById("quiz-counter");
const quizScoreEl = document.getElementById("quiz-score");
const progressFill = document.getElementById("progress-fill");
const quizTopicTag = document.getElementById("quiz-topic-tag");
const quizQuestionEl = document.getElementById("quiz-question");
const quizOptionsEl = document.getElementById("quiz-options");
const quizFeedbackEl = document.getElementById("quiz-feedback");
const nextQuestionBtn = document.getElementById("next-question");
const summaryTextEl = document.getElementById("summary-text");

let selectedTopicId = null;
let filteredQuiz = [...QUIZ_QUESTIONS];
let currentQuestionIdx = 0;
let score = 0;
let answeredCurrent = false;
let answerHistory = [];

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

// Navigation
function switchView(viewName, scrollToView = false) {
  views.forEach((v) => v.classList.toggle("active", v.id === `view-${viewName}`));
  navButtons.forEach((b) => b.classList.toggle("active", b.dataset.view === viewName));
  if (primaryNav && primaryNav.classList.contains("open")) {
    primaryNav.classList.remove("open");
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }
  }
  const targetView = document.getElementById(`view-${viewName}`);
  if (scrollToView && targetView) {
    targetView.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view, false));
});

jumpButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.jump, true));
});

// Render Topics
function renderTopics(query = "") {
  const q = query.trim().toLowerCase();
  const matches = TOPICS.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.short.toLowerCase().includes(q) ||
      t.flags.some((f) => f.toLowerCase().includes(q))
  );

  topicsGrid.innerHTML = "";

  if (matches.length === 0) {
    topicsGrid.innerHTML = `<p style="color: var(--muted);">No topics matched "${query}". Try another keyword.</p>`;
    return;
  }

  matches.forEach((topic) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `topic-card ${selectedTopicId === topic.id ? "selected" : ""}`;
    card.innerHTML = `
      <div>
        <div class="topic-card-top">
          <span class="topic-icon" aria-hidden="true">${topic.icon}</span>
          <span class="pill">${topic.category}</span>
        </div>
        <h3>${topic.title}</h3>
        <p>${topic.short}</p>
      </div>
      <span class="topic-cta">View explanation &amp; lawful steps →</span>
      <a class="auth-link" href="topic.html?id=${topic.id}" style="font-size: 0.82rem; margin-top: 0.35rem;" onclick="event.stopPropagation()">Open dedicated page ↗</a>
    `;
    card.addEventListener("click", () => openTopicDetail(topic.id));
    topicsGrid.appendChild(card);
  });
}

function openTopicDetail(topicId) {
  const topic = TOPICS.find((t) => t.id === topicId);
  if (!topic) return;

  const viewed = JSON.parse(localStorage.getItem("shielda_viewed_topics") || "[]");
  if (!viewed.includes(topicId)) {
    viewed.push(topicId);
    localStorage.setItem("shielda_viewed_topics", JSON.stringify(viewed));
  }

  selectedTopicId = topicId;
  renderTopics(topicSearch.value);

  document.getElementById("detail-category").textContent = topic.category;
  document.getElementById("detail-title").textContent = `${topic.icon} ${topic.title}`;
  document.getElementById("detail-summary").textContent = topic.summary;
  document.getElementById("detail-example").textContent = topic.example;

  const flagsList = document.getElementById("detail-flags");
  flagsList.innerHTML = topic.flags.map((f) => `<li>${f}</li>`).join("");

  const prevList = document.getElementById("detail-prevention");
  prevList.innerHTML = topic.prevention.map((p) => `<li>${p}</li>`).join("");

  const lawfulList = document.getElementById("detail-lawful");
  lawfulList.innerHTML = topic.lawful.map((l) => `<li>${l}</li>`).join("");

  topicDetail.classList.remove("hidden");
  topicDetail.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

closeDetailBtn.addEventListener("click", () => {
  selectedTopicId = null;
  topicDetail.classList.add("hidden");
  renderTopics(topicSearch.value);
});

topicSearch.addEventListener("input", (e) => renderTopics(e.target.value));

// Quiz Logic
function populateQuizFilter() {
  TOPICS.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t.id;
    opt.textContent = t.title;
    quizFilter.appendChild(opt);
  });
}

function startQuiz() {
  const filterVal = quizFilter.value;
  const levelVal = quizLevel ? quizLevel.value : "all";
  filteredQuiz = QUIZ_QUESTIONS.filter((q) => {
    const topicMatch = filterVal === "all" || q.topicId === filterVal;
    const levelMatch = levelVal === "all" || q.level === levelVal;
    return topicMatch && levelMatch;
  });

  if (filteredQuiz.length === 0) {
    filteredQuiz = [...QUIZ_QUESTIONS];
  }

  currentQuestionIdx = 0;
  score = 0;
  answerHistory = [];
  quizSummary.classList.add("hidden");
  quizCard.classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  answeredCurrent = false;
  const q = filteredQuiz[currentQuestionIdx];
  const total = filteredQuiz.length;

  quizCounter.textContent = `Question ${currentQuestionIdx + 1} of ${total}`;
  quizScoreEl.textContent = `Score: ${score}`;
  progressFill.style.width = `${(currentQuestionIdx / total) * 100}%`;

  quizTopicTag.textContent = `${q.topicLabel} • ${q.level === "advanced" ? "Advanced" : "Beginner"}`;
  quizQuestionEl.textContent = q.question;
  quizFeedbackEl.className = "quiz-feedback hidden";
  quizFeedbackEl.textContent = "";
  nextQuestionBtn.classList.add("hidden");

  quizOptionsEl.innerHTML = "";
  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.addEventListener("click", () => selectOption(idx, btn));
    quizOptionsEl.appendChild(btn);
  });
}

function selectOption(selectedIdx, clickedBtn) {
  if (answeredCurrent) return;
  answeredCurrent = true;

  const q = filteredQuiz[currentQuestionIdx];
  const optionButtons = quizOptionsEl.querySelectorAll(".option-btn");

  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correct) btn.classList.add("correct");
  });

  const isCorrect = selectedIdx === q.correct;
  answerHistory.push({
    question: q.question,
    chosen: q.options[selectedIdx],
    correctAnswer: q.options[q.correct],
    isCorrect,
    explanation: q.explanation
  });

  if (isCorrect) {
    score += 1;
    quizScoreEl.textContent = `Score: ${score}`;
    quizFeedbackEl.className = "quiz-feedback correct";
    quizFeedbackEl.textContent = `Correct! ${q.explanation}`;
  } else {
    clickedBtn.classList.add("wrong");
    quizFeedbackEl.className = "quiz-feedback wrong";
    quizFeedbackEl.textContent = `Not quite. ${q.explanation}`;
  }

  nextQuestionBtn.textContent =
    currentQuestionIdx + 1 < filteredQuiz.length ? "Next Question" : "See Results";
  nextQuestionBtn.classList.remove("hidden");
}

nextQuestionBtn.addEventListener("click", () => {
  currentQuestionIdx += 1;
  if (currentQuestionIdx < filteredQuiz.length) {
    renderQuestion();
  } else {
    showQuizSummary();
  }
});

function showQuizSummary() {
  progressFill.style.width = "100%";
  quizCard.classList.add("hidden");
  quizSummary.classList.remove("hidden");
  const total = filteredQuiz.length;
  const pct = Math.round((score / total) * 100);
  summaryTextEl.textContent = `You scored ${score} out of ${total} (${pct}%). Review your correct and incorrect answers below:`;

  if (typeof dbSaveQuizScore === "function") {
    const activeUser =
      sessionStorage.getItem("shielda_user") ||
      localStorage.getItem("shielda_remembered_user") ||
      "Guest";
    dbSaveQuizScore({
      username: activeUser,
      score,
      total,
      percentage: pct,
      topic: quizFilter.value,
      level: quizLevel ? quizLevel.value : "all"
    }).catch(() => {});
  }

  const reviewEl = document.getElementById("quiz-review");
  if (reviewEl) {
    reviewEl.innerHTML = answerHistory
      .map(
        (item, i) => `
        <div class="quiz-feedback ${item.isCorrect ? "correct" : "wrong"}" style="margin-top: 0;">
          <strong>Q${i + 1}: ${item.isCorrect ? "✅ Correct" : "❌ Incorrect"}</strong> — ${item.question}<br />
          <span style="font-size: 0.88rem;">Your answer: ${item.chosen}</span><br />
          ${!item.isCorrect ? `<span style="font-size: 0.88rem;"><strong>Correct answer:</strong> ${item.correctAnswer}</span><br />` : ""}
          <span style="font-size: 0.85rem; color: var(--muted);">${item.explanation}</span>
        </div>
      `
      )
      .join("");
  }
}

if (quizLevel) quizLevel.addEventListener("change", startQuiz);
quizFilter.addEventListener("change", startQuiz);
restartQuizBtn.addEventListener("click", startQuiz);
retakeQuizBtn.addEventListener("click", startQuiz);

// Daily Cyber Safety Tip
const DAILY_TIPS = [
  {
    title: "Never share an OTP—even with 'support'",
    body: "Banks and legitimate companies will never ask for your one-time passcode over phone, SMS, or chat."
  },
  {
    title: "Type official URLs yourself",
    body: "Instead of clicking links in urgent emails or texts, open a new tab and type the official website address."
  },
  {
    title: "Turn on app-based MFA",
    body: "An authenticator app or passkey blocks most account takeovers even if your password is leaked."
  },
  {
    title: "You never enter a PIN to receive money",
    body: "Scanning a QR code or entering a UPI/banking PIN authorizes sending money, never receiving it."
  },
  {
    title: "Audit app permissions monthly",
    body: "Remove SMS, contacts, or location access from apps that do not need them to function."
  }
];

const dailyTipTitle = document.getElementById("daily-tip-title");
const dailyTipBody = document.getElementById("daily-tip-body");
const nextTipBtn = document.getElementById("next-tip-btn");
let tipIndex = new Date().getDate() % DAILY_TIPS.length;

function renderDailyTip() {
  if (!dailyTipTitle || !dailyTipBody) return;
  const tip = DAILY_TIPS[tipIndex];
  dailyTipTitle.textContent = `💡 ${tip.title}`;
  dailyTipBody.textContent = tip.body;
}

if (nextTipBtn) {
  nextTipBtn.addEventListener("click", () => {
    tipIndex = (tipIndex + 1) % DAILY_TIPS.length;
    renderDailyTip();
  });
}

// Initialize
if (typeof dbSeedQuestions === "function") {
  dbSeedQuestions(QUIZ_QUESTIONS).catch(() => {});
}
const customTopics = JSON.parse(localStorage.getItem("shielda_custom_topics") || "[]");
if (customTopics.length > 0) {
  TOPICS.push(...customTopics);
}
renderDailyTip();
document.getElementById("stat-topics").textContent = TOPICS.length;
document.getElementById("stat-questions").textContent = QUIZ_QUESTIONS.length;
renderTopics();
populateQuizFilter();
startQuiz();
