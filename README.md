# Mailora

**Mailora** is a responsive, Android-friendly web and mobile app built with **React**, **Vite**, **TypeScript**, and **Capacitor** to help learners master formal email writing.

## Features

- **Home** — Welcome hero, app overview, quick-access navigation cards, and 10 categorized daily writing tips.
- **Learn** — Beginner-to-advanced lessons, 7-part formal email structure guide, subject line comparisons, greetings/openings/closings/signatures guide, polite tone rewrites, searchable phrase library, etiquette Do's & Don'ts, and common email abbreviations.
- **Examples** — Ready-to-use formal email templates (Leave Request, Apology, Enquiry, Thank-You, Meeting Request, Job Application) with search, category filters, individual reader pages, copy, and save.
- **Practice** — Structured editor with separate To, Subject, Greeting, Body, and Closing inputs, starter templates, live preview, word/character/read-time counters, Structure/Clarity/Politeness checklist, writing suggestions, draft saving/editing/deleting, and an interactive etiquette quiz.
- **Saved** — Store and search personal notes, manage saved drafts, and review favorite email examples (all persisted in `localStorage`).
- **Progress** — Track completed lessons, drafts, favorites, and milestone badges.
- **Settings** — Choose between **Classic Blue**, **Soft Sky**, and **Midnight Blue** themes, export local data as JSON, or reset device storage.

## Development

```bash
npm install
npm run dev
npm run build
```

## Android Build

See [ANDROID_BUILD.md](./ANDROID_BUILD.md) for local Gradle instructions, or download the automatically built `app-debug.apk` from the **GitHub Actions** workflow (`Build Mailora Android APK`).
