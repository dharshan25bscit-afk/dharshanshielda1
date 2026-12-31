# SHIELDA — Cyber Safety Awareness & Lawful Action Guide

## Description
Lack of accessible awareness about cyber safety often leads to confusion or poor decisions during online threats. **SHIELDA** is an accessible, zero-dependency cyber safety awareness application that offers clear educational content to help users understand cyber issues and take possible lawful next steps.

Through topic-specific explanations with real-world examples, interactive beginner and advanced quizzes, a personal readiness dashboard, and a concise quick-reference guide, users can:
- Understand core cyber safety concepts (Phishing, Passwords & MFA, Online Scams, Malware, Privacy, Harassment, Mobile Security, and Safe Banking).
- Test their knowledge with instant feedback and answer reviews.
- Access immediate, lawful action playbooks and evidence-preservation checklists when an incident occurs.
- Track personal safety habits, quiz scores, and learning progress—both on the web and as an Android APK.

---

## End-User Flow

```mermaid
flowchart TD
    A["Open SHIELDA (Web or Android APK)"] --> B["Read Intro & Daily Safety Tip"]
    B --> C{"Choose Activity"}
    C -->|"Learn"| D["Explore Topics & Awareness Guides"]
    D --> E["View Examples, Red Flags & Lawful Steps"]
    C -->|"Test"| F["Take Beginner / Advanced Quiz"]
    F --> G["Review Score & Correct/Incorrect Answers"]
    C -->|"Act"| H["Open Quick Reference & Reporting Guide"]
    C -->|"Track"| I["Sign In / Register & Open Dashboard"]
    I --> J["Track Habits & View Final Learning Report"]
```

---

## Technical Flow

```mermaid
flowchart LR
    UI["Static Web UI (HTML / CSS / JS)"] -->|"State & Progress"| LS["localStorage (Habits, Viewed Topics, Custom Content)"]
    UI -->|"Users, Questions & Scores"| IDB["IndexedDB (shielda_db)"]
    UI -->|"Push to main"| GHA["GitHub Actions (build-apk.yml)"]
    GHA -->|"Temurin JDK 21 + Capacitor"| APK["Build SHIELDA-debug.apk"]
    APK -->|"action-gh-release"| REL["GitHub Releases (Downloadable APK)"]
```

---

## Running Locally
Open `index.html` directly in any modern web browser, or download `SHIELDA-debug.apk` from the **Releases** section of this repository.
