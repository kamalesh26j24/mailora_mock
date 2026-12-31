# Mailora

> A modern, responsive, Android-friendly learning companion and workspace designed to help students, professionals, and everyday communicators master formal email writing with confidence.

---

## 1. App Description

**Mailora** is a full-featured **React, Vite, TypeScript, and Capacitor** web and Android application built specifically to make formal email writing simple, structured, and accessible from any screen size—from compact Android phones to tablets and desktop browsers.

Many learners struggle with writing clear, polite, and effective formal emails: choosing the right subject line, keeping the greeting respectful, organizing the body concisely, avoiding overly blunt or informal tone, and closing with a proper sign-off. **Mailora** solves this by combining **structured learning**, **real-world examples**, **hands-on practice**, **live automated feedback**, and **local progress tracking** inside a clean blue-and-white interface.

### Key Capabilities

- **Home Hub** — Features a welcoming hero banner with direct call-to-action buttons, an overview of what Mailora offers, quick-access navigation cards to every section, and a rotating library of **10 categorized daily formal email writing tips**.
- **Learn Section** — A comprehensive, beginner-to-advanced curriculum including:
  - 6 structured formal email lessons with level filters (**Beginner**, **Intermediate**, **Advanced**), key takeaways, Avoid vs. Better comparisons, and a full lesson reader with completion tracking.
  - A **7-Part Formal Email Structure Guide** with simple explanations, examples, and a complete assembled email preview.
  - **Professional Subject Line Lessons** comparing weak vs. strong subject lines across job applications, meetings, college leave, follow-ups, deadlines, and thank-you notes.
  - **Greetings, Openings, Closings & Signatures** tabbed reference guide.
  - **Polite Language & Professional Communication** guide with side-by-side blunt vs. polite rewrites.
  - **Searchable Phrase Library** with 12 categorized formal phrases and one-tap copy.
  - **Email Etiquette Do's & Don'ts** quick reference.
  - **Common Email Abbreviations** glossary (`CC`, `BCC`, `FYI`, `EOD`, `RE`, `FWD`).
- **Examples Section** — Ready-to-use formal email templates across **Leave Request**, **Apology**, **Enquiry**, **Thank-You**, **Meeting Request**, and **Job Application**. Includes keyword search, category filter tabs, individual full-page reader views, one-tap **Copy**, and **Save** bookmarking.
- **Practice Section** — An interactive formal email composer with:
  - Separate structured input fields for **To**, **Subject**, **Greeting**, **Body**, and **Closing**.
  - Pre-built practice scenarios (**Free Practice**, **Leave Request**, **Interview Follow-Up**, **Delay Apology**) with an **Insert Starter** button.
  - Real-time **Live Preview** of the assembled email plus live word count, character count, and estimated read time.
  - Grouped **Email Review Checklist** evaluating **Structure**, **Clarity**, and **Politeness** with an overall readiness percentage bar.
  - On-demand **Writing Suggestions** engine highlighting casual phrasing, abbreviations, missing polite words, subject length, and body completeness.
  - Full **Draft Management** (Save, Update, Edit, Cancel Edit, Delete) synced with `localStorage`.
  - Interactive **Quick Etiquette Quiz** with instant scoring and explanations.
- **Saved Section** — A personal workspace to store and search **Personal Notes**, edit or delete **Saved Drafts**, and copy or manage **Favorite Email Examples**.
- **Progress Section** — Visual overview tracking completed lessons, drafts written, favorite examples, an interactive lesson tracker, and unlockable **Milestone Badges**.
- **Settings & Personalization** — Choose between **Classic Blue**, **Soft Sky**, and **Midnight Blue** themes, export all local data as a **JSON backup**, or reset device storage with confirmation.
- **Android & PWA Ready** — Includes a web app manifest, vector app icon, safe-area inset support, mobile bottom navigation bar, and a native **Capacitor Android** project packaged as an installable APK (`apk/mailora-debug.apk`).

---

## 2. Technical Flow

Mailora is engineered as a fast, offline-first client-side application wrapped with **Capacitor** for native Android delivery. All user data (saved examples, drafts, personal notes, completed lessons, and theme preferences) is stored locally on the device via `localStorage`—requiring no backend server or account sign-in.

### Architecture Overview

```mermaid
flowchart TD
    A["User (Android APK or Browser)"] --> B["UI Layer (React 19 + TypeScript)"]
    B --> C["Navigation Shell\n(SidebarNav / MobileBottomNav)"]
    C --> D["HomePage\n(Daily Tips & Quick Access)"]
    C --> E["LearnSection\n(Lessons, Guides, Phrases, Etiquette)"]
    C --> F["ExamplesSection\n(Search, Filters, Reader, Copy/Save)"]
    C --> G["PracticeSection\n(Structured Editor, Review, Drafts, Quiz)"]
    C --> H["SavedSection\n(Notes, Drafts, Favorites)"]
    C --> I["ProgressSection\n(Stats, Tracker, Badges)"]
    B --> J["SettingsModal\n(Themes, JSON Export, Reset)"]
    B <--> K["Client Persistence\n(localStorage JSON)"]
    L["Vite Build (tsc -b && vite build)"] --> M["dist/ Web Bundle"]
    M --> N["Capacitor Sync (npx cap sync android)"]
    N --> O["Gradle Assemble (gradlew assembleDebug)"]
    O --> P["apk/mailora-debug.apk"]
```

### Runtime & Data Flow

1. **Initialization (`src/main.tsx` → `src/App.tsx`)**
   - `App.tsx` hydrates persisted state from `localStorage`:
     - `mailora_theme` — active theme (`classic-blue`, `soft-sky`, or `midnight-blue`) applied to `document.documentElement[data-theme]`.
     - `mailora_saved_examples` — array of favorited example template IDs.
     - `mailora_email_drafts` — array of user-created email draft objects.
     - `mailora_completed_lessons` — array of completed lesson IDs.
   - `SavedSection.tsx` independently persists `mailora_personal_notes`.
2. **Navigation & Routing**
   - Controlled state (`activeSection`) switches smoothly between `home`, `learn`, `examples`, `practice`, `saved`, and `progress` via the responsive desktop sidebar (`SidebarNav`) or Android bottom bar (`MobileBottomNav`).
   - Header search routes queries directly to the most relevant section (`examples`, `saved`, `practice`, `progress`, or `learn`).
3. **Interactive Feedback Loop (Practice)**
   - Every keystroke in the structured **To / Subject / Greeting / Body / Closing** fields recalculates:
     - Assembled **Live Preview**
     - Word count, character count, and estimated read time (`src/utils/date.ts`)
     - Grouped **Structure / Clarity / Politeness** checklist scores
     - Actionable **Writing Suggestions** on clicking **Review Email**
4. **Build & Android Packaging Pipeline**
   - `npm run build` runs TypeScript compilation (`tsc -b`) and Vite bundling into `dist/`.
   - `npx cap sync android` copies `dist/` assets into `android/app/src/main/assets/public`.
   - `android/gradlew.bat assembleDebug` compiles the native wrapper with **JDK 21** and the **Android SDK** into `android/app/build/outputs/apk/debug/app-debug.apk` (mirrored to `apk/mailora-debug.apk`).

---

## 3. End Users

Mailora is built for anyone who wants to write clearer, more respectful, and more effective formal emails:

| User Group | How They Use Mailora |
| --- | --- |
| **College & University Students** | Writing leave requests, internship applications, project enquiries, and thank-you emails to professors and mentors using structured templates and student signature examples. |
| **Job Seekers & Fresh Graduates** | Crafting strong application subject lines, polite interview follow-ups, and thank-you notes while checking drafts with the live checklist and etiquette quiz. |
| **Working Professionals** | Improving everyday workplace communication—handling delays, apologizing professionally, requesting meetings, and keeping emails concise and mobile-friendly. |
| **Non-Native English Speakers** | Learning natural, polite phrasing through side-by-side **Too Blunt vs. Polite** rewrites, a searchable phrase library, and ready-to-copy formal templates. |
| **Mobile-First Learners (Android)** | Practicing, saving notes, bookmarking favorite emails, and tracking learning progress offline on Android smartphones via the installable APK. |

---

## Development & Build

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check and build production web bundle
npm run build

# Sync with Android & build debug APK
npx cap sync android
cd android
.\gradlew.bat assembleDebug
```

- **Prebuilt Debug APK:** [`apk/mailora-debug.apk`](./apk/mailora-debug.apk)
- **Android Build Guide:** [`ANDROID_BUILD.md`](./ANDROID_BUILD.md)
- **Release Notes:** [`CHANGELOG.md`](./CHANGELOG.md)
