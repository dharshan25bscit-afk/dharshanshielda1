const TOPIC_PAGES = [
  {
    id: "phishing",
    icon: "🎣",
    category: "Social Engineering",
    title: "Phishing & Fake Messages",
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
      "Never share one-time passcodes (OTPs) or approve unexpected MFA push prompts."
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

const params = new URLSearchParams(window.location.search);
const requestedId = params.get("id") || "phishing";
const currentTopic = TOPIC_PAGES.find((t) => t.id === requestedId) || TOPIC_PAGES[0];

document.title = `${currentTopic.title} — SHIELDA`;
document.getElementById("page-topic-title").textContent = `${currentTopic.icon} ${currentTopic.title}`;
document.getElementById("page-topic-category").textContent = currentTopic.category;
document.getElementById("page-topic-summary").textContent = currentTopic.summary;
document.getElementById("page-topic-example").textContent = currentTopic.example;
document.getElementById("page-topic-flags").innerHTML = currentTopic.flags.map((f) => `<li>${f}</li>`).join("");
document.getElementById("page-topic-prevention").innerHTML = currentTopic.prevention.map((p) => `<li>${p}</li>`).join("");
document.getElementById("page-topic-lawful").innerHTML = currentTopic.lawful.map((l) => `<li>${l}</li>`).join("");

const switcher = document.getElementById("topic-switcher");
const select = document.createElement("select");
select.setAttribute("aria-label", "Switch topic page");
TOPIC_PAGES.forEach((t) => {
  const opt = document.createElement("option");
  opt.value = t.id;
  opt.textContent = `${t.icon} ${t.title}`;
  if (t.id === currentTopic.id) opt.selected = true;
  select.appendChild(opt);
});
select.addEventListener("change", () => {
  window.location.href = `topic.html?id=${encodeURIComponent(select.value)}`;
});
switcher.appendChild(select);

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}
