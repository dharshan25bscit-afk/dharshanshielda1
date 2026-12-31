# SHIELDA — Cyber Safety Awareness & Lawful Action Guide

## Description
**SHIELDA** is an accessible, zero-dependency cyber safety awareness application designed to eliminate confusion during online threats. It provides plain-language, topic-specific explanations with real-world examples, interactive concept testing (beginner & advanced quizzes), a personal readiness dashboard, and a concise quick-reference guide for lawful next steps.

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
